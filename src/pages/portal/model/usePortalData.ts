import { useCallback, useEffect, useRef, useState } from "react";
import { fetchAdminProducts, quickUpdateProduct, type AdminProduct, type ProductFieldChanges } from "@/entities/admin-product";
import { fetchCategories, type Category } from "@/entities/category";
import { fetchMe, logoutPartner, type PartnerProfile } from "@/entities/partner";
import { fetchPartnerCatalog } from "../api/catalogApi";
import { type PartnerProduct } from "./partner-product";
import { fetchRestaurantPrices, type RestaurantPrice } from "@/entities/restaurant";
import { fetchPartnerOrders, type WholesaleOrder } from "@/entities/wholesale-order";
import { isUnauthorized } from "@/shared/api";
import { paths } from "@/shared/routes";

export type PortalState =
  | { kind: "loading" }
  | { kind: "error" }
  | { kind: "not-approved"; profile: PartnerProfile }
  | { kind: "customer"; profile: PartnerProfile }
  | { kind: "admin"; profile: PartnerProfile };

const POLL_MS = 30_000;
const REFRESH_ON_FOCUS_MS = 15_000;

/**
 * Загрузка кабинета: профиль → (режим администратора | ожидание одобрения | каталог).
 * Открытая вкладка сама подхватывает новые товары и статусы заказов.
 */
export function usePortalData(isCartOpen: boolean) {
  const [state, setState] = useState<PortalState>({ kind: "loading" });
  const [catalog, setCatalog] = useState<PartnerProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<WholesaleOrder[]>([]);
  const [prices, setPrices] = useState<RestaurantPrice[]>([]);
  const [adminProducts, setAdminProducts] = useState<Map<number, AdminProduct>>(new Map());
  const lastCatalogLoad = useRef(0);
  const cartOpenRef = useRef(isCartOpen);
  cartOpenRef.current = isCartOpen;

  const loadOrders = useCallback(() => fetchPartnerOrders().then(setOrders), []);

  const loadCatalog = useCallback(async () => {
    const [list, cats] = await Promise.all([fetchPartnerCatalog(), fetchCategories()]);
    setCatalog(list);
    setCategories(cats);
    lastCatalogLoad.current = Date.now();
  }, []);

  const loadManage = useCallback(async (restaurantId: number) => {
    const [p, products, cats] = await Promise.all([fetchRestaurantPrices(restaurantId), fetchAdminProducts(), fetchCategories()]);
    setPrices(p);
    setAdminProducts(new Map(products.map((x) => [x.id, x])));
    setCategories(cats);
  }, []);

  // старт
  useEffect(() => {
    (async () => {
      try {
        const me = await fetchMe();
        // забытая сессия «зайти как ресторан» не должна открывать управление магазином:
        // режим администратора работает только при переходе из админки (?admin=<id>)
        if (me.impersonated && new URLSearchParams(window.location.search).get("admin") !== String(me.id)) {
          await logoutPartner();
          window.location.replace(paths.partnerLogin);
          return;
        }
        if (me.impersonated) {
          await loadManage(me.id);
          setState({ kind: "admin", profile: me });
        } else if (me.status !== "approved") {
          setState({ kind: "not-approved", profile: me });
        } else {
          await Promise.all([loadCatalog(), loadOrders()]);
          setState({ kind: "customer", profile: me });
        }
      } catch (err) {
        if (!isUnauthorized(err)) setState({ kind: "error" });
      }
    })();
  }, [loadCatalog, loadManage, loadOrders]);

  // автообновление для одобренного ресторана
  const isCustomer = state.kind === "customer";
  useEffect(() => {
    if (!isCustomer) return;
    const refresh = (force: boolean) => {
      if (document.visibilityState !== "visible") return;
      loadOrders().catch(() => {});
      if (cartOpenRef.current) return; // не перерисовываем каталог под открытой корзиной
      if (force || Date.now() - lastCatalogLoad.current >= REFRESH_ON_FOCUS_MS) loadCatalog().catch(() => {});
    };
    const timer = window.setInterval(() => refresh(true), POLL_MS);
    const onVisible = () => {
      if (Date.now() - lastCatalogLoad.current >= REFRESH_ON_FOCUS_MS) refresh(false);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [isCustomer, loadCatalog, loadOrders]);

  /** Режим администратора: быстрые переключатели товара. */
  const toggleProduct = useCallback(
    async (product: AdminProduct, changes: ProductFieldChanges): Promise<string | null> => {
      let error: string | null = null;
      try {
        await quickUpdateProduct(product, changes);
      } catch (err) {
        if (!isUnauthorized(err)) error = err instanceof Error ? err.message : "Не удалось сохранить изменения.";
      }
      if (state.kind === "admin") await loadManage(state.profile.id).catch(() => {});
      return error;
    },
    [state, loadManage],
  );

  const reloadManage = useCallback(() => {
    if (state.kind === "admin") return loadManage(state.profile.id);
    return Promise.resolve();
  }, [state, loadManage]);

  return { state, catalog, categories, orders, prices, adminProducts, loadOrders, toggleProduct, reloadManage };
}
