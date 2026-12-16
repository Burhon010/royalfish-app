import type { Id } from "@/shared/types/common";

/** Товар каталога ресторана с его итоговыми ценами (GET /api/partners/catalog). */
export interface PartnerProduct {
  id: Id;
  name: string;
  category: string;
  weight: string;
  description: string | null;
  image: string | null;
  unitsPerBlock: number;
  pricePerBlock: number | null;
  discountPercent: number;
  oldPricePerBlock: number | null;
  priceOnRequest: boolean;
  isNew: boolean;
  inStock: boolean;
}

/** Позиция корзины ресторана — в блоках. */
export interface PartnerCartItem {
  productId: Id;
  blocks: number;
}
