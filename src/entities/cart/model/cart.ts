import type { Id } from "@/shared/api";

export interface CartItem {
  productId: Id;
  quantity: number;
}
