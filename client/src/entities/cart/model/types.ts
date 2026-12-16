import type { Id } from "@/shared/types/common";

export interface CartItem {
  productId: Id;
  quantity: number;
}
