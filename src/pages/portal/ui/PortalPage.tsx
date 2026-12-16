import { useEffect, useMemo, useState } from "react";
import { PortalCart } from "./PortalCart";
import { PortalCatalog } from "./PortalCatalog";
import { PortalHeader } from "./PortalHeader";
import { PortalOrders } from "./PortalOrders";
import { AddBlocksToCart } from "./AddBlocksToCart";
import { ManagePriceRow } from "./ManagePriceRow";
import { RestaurantPriceEditor } from "./RestaurantPriceEditor";
import { freshNotices, markSeen } from "../model/seenOrders";
import { OrderNotices } from "./OrderNotices";
import { ACCOUNT_STATUS, type PartnerProfile } from "@/entities/partner";
import { PortalProductCard } from "./PortalProductCard";
import { usePartnerCart } from "../model/usePartnerCart";
import type { RestaurantPrice } from "@/entities/restaurant";
import { useDocumentTitle, useRobots } from "@/shared/lib/document";
import { useToast } from "@/shared/lib/toast";
import { formatDate } from "@/shared/lib/format";
import { Toast } from "@/shared/ui/toast";
import { usePortalData } from "../model/usePortalData";

type Tab = "catalog" | "orders" | "account";

function AccountInfo({ me }: { me: PartnerProfile }) {
  return (
    <div className="p-modal-static">
      <div className="p-info">
        <span>
          <b>Ресторан:</b> {me.name}
        </span>
        <span>
          <b>Телефон:</b> {me.phone}
        </span>
        <span>
          <b>Адрес:</b> {me.address}
        </span>
        <span>
          <b>Статус:</b> {ACCOUNT_STATUS[me.status]}
        </span>
        {me.priceGroup && (
          <span>
            <b>Группа цен:</b> {me.priceGroup}
          </span>
        )}
        <span>
          <b>Дата регистрации:</b> {formatDate(me.createdAt)}
        </span>
      </div>
    </div>
  );
}

function StatusBanner({ me }: { me: PartnerProfile }) {
  if (me.status === "pending")
    return (
      <div className="portal-banner">
        Ваша заявка ожидает одобрения. Как только администратор Royal Fish её проверит, откроется каталог с вашими ценами и оформление заказов. Мы
        свяжемся с вами по телефону {me.phone}.
      </div>
    );
  if (me.status === "rejected")
    return <div className="portal-banner is-bad">Заявка отклонена. Если это ошибка, свяжитесь с Royal Fish по телефону.</div>;
  return <div className="portal-banner is-bad">Аккаунт заблокирован. Для разблокировки свяжитесь с Royal Fish.</div>;
}

export function PortalPage() {
  useDocumentTitle("Личный кабинет ресторана — Royal Fish");
  useRobots("noindex, nofollow");
  const [cartOpen, setCartOpen] = useState(false);
  const data = usePortalData(cartOpen);
  const { state } = data;
  const profile = state.kind === "loading" || state.kind === "error" ? null : state.profile;
  const isAdmin = state.kind === "admin";

  const [tab, setTab] = useState<Tab>("catalog");
  const [seenVersion, setSeenVersion] = useState(0);
  const [editing, setEditing] = useState<RestaurantPrice | null>(null);
  const { toast, show } = useToast();

  const cart = usePartnerCart(state.kind === "customer" ? state.profile.id : null);

  // убираем из корзины товары, которых больше нет в каталоге
  const { keepOnly } = cart;
  useEffect(() => {
    if (state.kind === "customer") keepOnly(new Set(data.catalog.map((p) => p.id)));
  }, [state.kind, data.catalog, keepOnly]);

  const lines = useMemo(() => {
    const byId = new Map(data.catalog.map((p) => [p.id, p]));
    return cart.items.flatMap((it) => {
      const product = byId.get(it.productId);
      return product && !product.priceOnRequest ? [{ product, blocks: it.blocks }] : [];
    });
  }, [cart.items, data.catalog]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const notices = useMemo(() => (state.kind === "customer" ? freshNotices(data.orders) : []), [data.orders, state.kind, seenVersion]);

  const categoryName = (slug: string) => data.categories.find((c) => c.slug === slug)?.name ?? slug;

  let title = "Личный кабинет";
  let sub = "Загружаем…";
  if (state.kind === "error") sub = "Не удалось загрузить кабинет. Обновите страницу.";
  if (state.kind === "not-approved") {
    title = `Добро пожаловать, ${state.profile.name}`;
    sub = "Аккаунт создан.";
  }
  if (state.kind === "customer") {
    title = `Добро пожаловать, ${state.profile.name}`;
    sub = "Ваши оптовые цены — заказ блоками.";
  }
  if (state.kind === "admin") {
    title = `Управление: ${state.profile.name}`;
    sub = "Вы владелец Royal Fish: публикуйте товары для этого ресторана и меняйте его цены. Ресторан увидит изменения сразу.";
  }

  const switchTab = (t: Tab) => {
    setTab(t);
    // список заказов всегда свежий: подтверждения и очистка истории владельцем
    if (t === "orders" && state.kind === "customer") data.loadOrders().catch(() => {});
  };

  return (
    <>
      <PortalHeader profile={profile} />
      <main className="portal-main">
        <h1 className="portal-welcome">{title}</h1>
        <p className="portal-welcome-sub">{sub}</p>

        {state.kind === "not-approved" && <StatusBanner me={state.profile} />}
        <OrderNotices
          notices={notices}
          onDismiss={(o) => {
            markSeen(o);
            setSeenVersion((v) => v + 1);
          }}
        />

        {(state.kind === "customer" || state.kind === "admin") && (
          <div>
            <div className="portal-tabs" role="tablist">
              <button type="button" className={`portal-tab${tab === "catalog" ? " is-active" : ""}`} role="tab" onClick={() => switchTab("catalog")}>
                {isAdmin ? "Товары и цены" : "Каталог"}
              </button>
              {/* заказы ресторанов администратор видит в разделе «Опт. заказы» */}
              {!isAdmin && (
                <button type="button" className={`portal-tab${tab === "orders" ? " is-active" : ""}`} role="tab" onClick={() => switchTab("orders")}>
                  Мои заказы
                  {notices.length > 0 && (
                    <>
                      {" "}
                      <span className="p-tab-count">{notices.length}</span>
                    </>
                  )}
                </button>
              )}
              <button type="button" className={`portal-tab${tab === "account" ? " is-active" : ""}`} role="tab" onClick={() => switchTab("account")}>
                Аккаунт
              </button>
            </div>

            {tab === "catalog" &&
              (isAdmin ? (
                <PortalCatalog
                  manage
                  categories={data.categories}
                  items={data.prices.map((m) => ({ ...m, id: m.productId }))}
                  renderItem={(m) => (
                    <ManagePriceRow
                      key={m.productId}
                      price={m}
                      product={data.adminProducts.get(m.productId) ?? null}
                      categoryName={categoryName(m.category)}
                      onEdit={() => setEditing(m)}
                      onToggle={async (prod, changes) => {
                        const y = window.scrollY;
                        const err = await data.toggleProduct(prod, changes);
                        show(err ?? "Изменения сохранены", !!err);
                        window.scrollTo(0, y);
                      }}
                    />
                  )}
                />
              ) : (
                <PortalCatalog
                  categories={data.categories}
                  items={data.catalog}
                  renderItem={(p) => <PortalProductCard key={p.id} product={p} actions={<AddBlocksToCart product={p} onAdd={cart.add} />} />}
                />
              ))}

            {tab === "orders" && !isAdmin && <PortalOrders orders={data.orders} onSeen={() => setSeenVersion((v) => v + 1)} />}
            {tab === "account" && profile && <AccountInfo me={profile} />}
          </div>
        )}
      </main>

      {state.kind === "customer" && (
        <PortalCart
          profile={state.profile}
          lines={lines}
          cart={cart}
          open={cartOpen}
          onOpenChange={setCartOpen}
          onOrdered={() => data.loadOrders().catch(() => {})}
        />
      )}

      {isAdmin && (
        <RestaurantPriceEditor
          restaurantId={state.profile.id}
          price={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            show("Сохранено для этого ресторана");
            const y = window.scrollY;
            await data.reloadManage().catch(() => {});
            window.scrollTo(0, y);
          }}
        />
      )}

      <Toast toast={toast} />
    </>
  );
}
