import type { Id } from "@/shared/types/common";

/** Товар розничного каталога (ответ GET /api/products). */
export interface Product {
  id: Id;
  name: string;
  /** slug категории */
  category: string;
  weight: string;
  description: string | null;
  price: number;
  discountPercent: number;
  finalPrice: number;
  isNew: boolean;
  inStock: boolean;
  image: string | null;
}
