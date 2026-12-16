import { useCallback, useEffect, useState } from "react";
import { AdminLayout, AdminToast } from "@/widgets/admin-layout";
import { mergeOrders, statusGroup, type OrderRow, type StatusGroup } from "../model/orderRows";
import { OrderRowView } from "./OrderRowView";
import { PortalOrderModal } from "./PortalOrderModal";
import { SiteOrderModal } from "./SiteOrderModal";
import { clearOrders, fetchSiteOrders, updateSiteOrderStatus } from "../api/retailOrderApi";
import { type RetailOrderStatus } from "../model/site-order";
import { fetchAdminWholesaleOrders, updateAdminWholesaleOrder } from "@/entities/wholesale-order";
import { isUnauthorized } from "@/shared/api";
import { useNotify } from "@/shared/lib/toast";

type TypeTab = "all" | "retail" | "wholesale";
const TYPE_TABS: { key: TypeTab; label: string }[] = [
  { key: "all", label: "Все заказы" },
  { key: "retail", label: "Розница" },
  { key: "wholesale", label: "Опт / Рестораны" },
];
const FILTERS: { key: StatusGroup | "all"; label: string }[] = [
  { key: "all", label: "Все статусы" },
  { key: "new", label: "Новые" },
  { key: "processing", label: "В обработке" },
  { key: "delivering", label: "Доставляются" },
  { key: "completed", label: "Завершённые" },
  { key: "cancelled", label: "Отклонённые" },
];

function OrdersContent() {
  const notify = useNotify();
  const [orders, setOrders] = useState<OrderRow[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [type, setType] = useState<TypeTab>("all");
  const [filter, setFilter] = useState<StatusGroup | "all">("all");
  const [siteOrder, setSiteOrder] = useState<OrderRow | null>(null);
  const [portalOrderId, setPortalOrderId] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      // заказы ресторанов-партнёров (оптовый кабинет) — в том же списке
      const [site, portal] = await Promise.all([fetchSiteOrders(), fetchAdminWholesaleOrders()]);
      setOrders(mergeOrders(site, portal));
      setLoadError(false);
    } catch (err) {
      if (!isUnauthorized(err)) setLoadError(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const patchLocal = (o: OrderRow, status: string) =>
    setOrders((list) => (list ?? []).map((x) => (x.portal === o.portal && x.id === o.id ? ({ ...x, status } as OrderRow) : x)));

  const changeStatus = async (o: OrderRow, status: string) => {
    try {
      if (o.portal) await updateAdminWholesaleOrder(o.id, { status });
      else await updateSiteOrderStatus(o.id, status as RetailOrderStatus);
      patchLocal(o, status);
      notify("Статус заказа обновлён");
      return true;
    } catch (err) {
      notify(err instanceof Error ? err.message : "Не удалось изменить статус.", true);
      return false;
    }
  };

  const clear = async (mode: "keep" | "reset") => {
    const message =
      mode === "reset"
        ? "Удалить ВСЕ заказы и начать нумерацию заново с №1?\n\nЭто действие нельзя отменить."
        : "Удалить ВСЕ заказы? Нумерация продолжится дальше (следующий заказ получит следующий номер).\n\nЭто действие нельзя отменить.";
    if (!window.confirm(message)) return;
    try {
      const data = await clearOrders(mode);
      notify(`История очищена (удалено заказов: ${data.deleted})`);
      load();
    } catch (err) {
      notify(err instanceof Error ? err.message : "Не удалось очистить историю.", true);
    }
  };

  const all = orders ?? [];
  const counts: Record<TypeTab, number> = { all: 0, retail: 0, wholesale: 0 };
  for (const o of all) {
    if (statusGroup(o) !== "new") continue;
    counts.all++;
    counts[o.orderType === "wholesale" ? "wholesale" : "retail"]++;
  }
  const byType = all.filter((o) => type === "all" || o.orderType === type);
  const visible = byType.filter((o) => filter === "all" || statusGroup(o) === filter);

  let status: string | null = null;
  if (loadError) status = "Не удалось загрузить заказы. Обновите страницу.";
  else if (orders === null) status = "Загружаем заказы…";
  else if (!all.length) status = "Заказов пока нет. Как только клиент оформит заказ на сайте, он появится здесь.";
  else if (!byType.length) status = type === "wholesale" ? "Оптовых заказов пока нет." : "Розничных заказов пока нет.";
  else if (!visible.length) status = "В этом статусе заказов нет.";

  return (
    <>
      <div className="tab-row" role="tablist" aria-label="Тип заказа">
        {TYPE_TABS.map((t) => (
          <button key={t.key} className={`tab-pill${type === t.key ? " is-active" : ""}`} role="tab" aria-selected={type === t.key} onClick={() => setType(t.key)}>
            {t.label}
            {counts[t.key] > 0 && (
              <>
                {" "}
                <span className="tab-count">{counts[t.key]}</span>
              </>
            )}
          </button>
        ))}
      </div>

      <div className="admin-toolbar">
        <div className="filter-row">
          {FILTERS.map((f) => (
            <button key={f.key} className={`filter-pill${filter === f.key ? " is-active" : ""}`} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="orders-danger">
        <button type="button" className="btn-outline btn-danger" onClick={() => clear("keep")}>
          Очистить историю
        </button>
        <button type="button" className="btn-outline btn-danger" onClick={() => clear("reset")}>
          Очистить и начать с №1
        </button>
      </div>

      <AdminToast />

      <div className="order-list">
        {status ? (
          <p className="list-status">{status}</p>
        ) : (
          visible.map((o) => (
            <OrderRowView
              key={`${o.portal ? "p" : "s"}${o.id}`}
              order={o}
              onStatus={(s) => changeStatus(o, s)}
              onOpen={() => (o.portal ? setPortalOrderId(o.id) : setSiteOrder(o))}
            />
          ))
        )}
      </div>

      <SiteOrderModal
        orderId={siteOrder?.id ?? null}
        title={siteOrder ? `Заказ №${siteOrder.number || siteOrder.id}${siteOrder.orderType === "wholesale" ? " · оптовый" : ""}` : ""}
        onClose={() => setSiteOrder(null)}
        onStatus={(id, s) => {
          const o = all.find((x) => !x.portal && x.id === id);
          return o ? changeStatus(o, s) : Promise.resolve(false);
        }}
      />
      <PortalOrderModal orderId={portalOrderId} onClose={() => setPortalOrderId(null)} onChanged={load} />
    </>
  );
}

export function AdminOrdersPage() {
  return (
    <AdminLayout title="Заказы">
      <OrdersContent />
    </AdminLayout>
  );
}

