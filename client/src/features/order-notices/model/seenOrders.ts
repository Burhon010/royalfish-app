import type { WholesaleOrder } from "@/entities/wholesale-order";

/* Какие статусы заказов ресторан уже видел — чтобы показывать уведомления
   только о новых подтверждениях/отменах. */
const SEEN_KEY = "rf_seen_orders";
type SeenMap = Record<string, string>;

/** null — первый заход; undefined — localStorage недоступен. */
export function readSeen(): SeenMap | null | undefined {
  try {
    const raw = window.localStorage.getItem(SEEN_KEY);
    return raw === null ? null : JSON.parse(raw) || {};
  } catch {
    return undefined;
  }
}

export function writeSeen(map: SeenMap) {
  try {
    window.localStorage.setItem(SEEN_KEY, JSON.stringify(map));
  } catch {
    /* без localStorage */
  }
}

// ключ включает дату создания: после «очистить и начать с №1» номера повторяются
export const seenKey = (o: WholesaleOrder) => `${o.id}@${o.createdAt}`;

export function markSeen(o: WholesaleOrder) {
  const m = readSeen() || {};
  m[seenKey(o)] = o.status;
  writeSeen(m);
}

/** Новые (не увиденные) подтверждения и отмены. */
export function freshNotices(orders: WholesaleOrder[]): WholesaleOrder[] {
  let seen = readSeen();
  if (seen === undefined) return [];
  if (seen === null) {
    // первый заход: уже существующие статусы считаем увиденными
    seen = {};
    for (const o of orders) seen[seenKey(o)] = o.status;
    writeSeen(seen);
    return [];
  }
  // забываем заказы, которых больше нет (владелец очистил историю)
  const alive = new Set(orders.map(seenKey));
  let pruned = false;
  for (const k of Object.keys(seen)) {
    if (!alive.has(k)) {
      delete seen[k];
      pruned = true;
    }
  }
  if (pruned) writeSeen(seen);
  return orders.filter((o) => (o.status === "confirmed" || o.status === "cancelled") && seen![seenKey(o)] !== o.status);
}
