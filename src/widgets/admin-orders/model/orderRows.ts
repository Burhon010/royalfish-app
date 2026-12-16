import type { SiteOrder } from "@/entities/retail-order";
import type { WholesaleOrder, WholesaleOrderStatus } from "@/entities/wholesale-order";

/** Строка общего списка: заказ с сайта или заказ ресторана из кабинета. */
export type OrderRow = ({ portal: false } & SiteOrder) | ({ portal: true; orderType: "wholesale" } & WholesaleOrder);

export type StatusGroup = "new" | "processing" | "delivering" | "completed" | "cancelled";

export const PORTAL_STATUS: Record<WholesaleOrderStatus, string> = {
  awaiting: "Новый заказ",
  confirmed: "Подтверждён",
  rejected: "Отклонён",
  processing: "В обработке",
  ready: "Готов к выдаче / доставке",
  completed: "Выполнен",
  cancelled: "Отменён",
};

/** В выпадающем списке: «Новый», «Подтверждён», «Отменён» (+ текущий, если он другой). */
export function portalSelectStatuses(current: WholesaleOrderStatus): WholesaleOrderStatus[] {
  const list: WholesaleOrderStatus[] = ["awaiting", "confirmed", "cancelled"];
  return list.includes(current) ? list : [current, ...list];
}

/** Цвет списка: зелёный — подтверждён, красный — отменён, жёлтый — ждёт. */
export function portalClass(status: WholesaleOrderStatus) {
  if (status === "confirmed" || status === "completed") return "completed";
  if (status === "cancelled" || status === "rejected") return "new";
  return "processing";
}

export function statusGroup(o: OrderRow): StatusGroup {
  if (!o.portal) return o.status;
  if (o.status === "awaiting") return "new";
  if (o.status === "confirmed" || o.status === "completed") return "completed";
  if (o.status === "rejected" || o.status === "cancelled") return "cancelled";
  return "processing";
}

export function mergeOrders(site: SiteOrder[], portal: WholesaleOrder[]): OrderRow[] {
  const rows: OrderRow[] = [
    ...site.map((o) => ({ ...o, portal: false as const })),
    ...portal.map((o) => ({ ...o, portal: true as const, orderType: "wholesale" as const })),
  ];
  return rows.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
