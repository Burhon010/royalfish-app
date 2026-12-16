import type { Id } from "@/shared/types/common";

/** Товар публичного оптового каталога (GET /api/wholesale/products). */
export interface WholesaleProduct {
  id: Id;
  name: string;
  category: string;
  weight: string;
  description: string | null;
  wholesalePrice: number | null;
  priceOnRequest: boolean;
  /** Штук в одном блоке (минимальная партия). */
  wholesaleMinQty: number;
  isNew: boolean;
  inStock: boolean;
  image: string | null;
}

export const unitsPerBlock = (p: WholesaleProduct) => Math.max(1, Number(p.wholesaleMinQty) || 1);

export const isOrderable = (p: WholesaleProduct) => !p.priceOnRequest && Number(p.wholesalePrice) > 0;
