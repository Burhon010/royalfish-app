import type { Id } from "@/shared/types/common";

export type RetailOrderStatus = "new" | "processing" | "delivering" | "completed";

export const RETAIL_STATUS: Record<RetailOrderStatus, string> = {
  new: "Новый",
  processing: "В обработке",
  delivering: "Доставляется",
  completed: "Завершён",
};
export const RETAIL_STATUS_ORDER: RetailOrderStatus[] = ["new", "processing", "delivering", "completed"];

/** Заказ с сайта (розница или публичная оптовая заявка). */
export interface SiteOrder {
  id: Id;
  number: string | null;
  orderType: "retail" | "wholesale";
  companyName: string | null;
  customerName: string;
  customerPhone: string;
  customerAddress: string | null;
  comment: string | null;
  totalAmount: number;
  status: RetailOrderStatus;
  itemsCount: number;
  createdAt: string;
}

export interface SiteOrderDetail extends SiteOrder {
  items: { productId: Id; productName: string; unitPrice: number; quantity: number; subtotal: number }[];
}
