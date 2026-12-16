import type { CartItem } from "@/entities/cart/@x/order";

interface BasePayload {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  comment: string;
  items: CartItem[];
  /** honeypot — у настоящих посетителей всегда пустое */
  website: string;
}

/** Розничный заказ с главной. */
export type RetailOrderPayload = BasePayload;

/** Оптовая заявка со страницы «Для ресторанов». */
export interface WholesaleOrderPayload extends BasePayload {
  orderType: "wholesale";
  companyName: string;
}

export type CreateOrderPayload = RetailOrderPayload | WholesaleOrderPayload;

export interface Order {
  id: number;
}
