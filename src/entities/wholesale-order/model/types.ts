import type { Id } from "@/shared/types/common";

export type WholesaleOrderStatus = "awaiting" | "confirmed" | "rejected" | "processing" | "ready" | "completed" | "cancelled";

export const ORDER_STATUS: Record<WholesaleOrderStatus, string> = {
  awaiting: "Ожидает подтверждения",
  confirmed: "Подтверждён",
  rejected: "Отклонён",
  processing: "В обработке",
  ready: "Готов к выдаче / доставке",
  completed: "Выполнен",
  cancelled: "Отменён",
};

export interface WholesaleOrderItem {
  id: Id;
  productId: Id;
  productName: string;
  unitsPerBlock: number;
  pricePerBlock: number;
  orderedBlocks: number;
  orderedUnits: number;
  orderedSubtotal: number;
  confirmedBlocks: number | null;
  confirmedUnits: number | null;
  confirmedSubtotal: number | null;
}

export interface WholesaleOrderTotals {
  orderedBlocks: number;
  orderedUnits: number;
  orderedTotal: number;
  hasConfirmed: boolean;
  confirmedBlocks: number;
  confirmedUnits: number;
  confirmedTotal: number;
}

/** Оптовый заказ ресторана из кабинета (партнёрский и админский API). */
export interface WholesaleOrder {
  id: Id;
  number: string;
  restaurantId: Id;
  restaurantName: string;
  restaurantPhone: string;
  restaurantAddress: string;
  status: WholesaleOrderStatus;
  customerComment: string | null;
  adminComment: string | null;
  createdAt: string;
  updatedAt: string;
  items: WholesaleOrderItem[];
  totals: WholesaleOrderTotals;
}

export const unitPrice = (pricePerBlock: number, unitsPerBlock: number) =>
  unitsPerBlock > 0 ? Math.round((pricePerBlock / unitsPerBlock) * 100) / 100 : pricePerBlock;
