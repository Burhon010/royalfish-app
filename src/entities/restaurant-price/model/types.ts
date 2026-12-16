import type { Id } from "@/shared/types/common";

/** Строка таблицы цен ресторана для администратора. */
export interface RestaurantPrice {
  productId: Id;
  name: string;
  category: string;
  weight: string;
  image: string | null;
  hidden: boolean;
  unitsPerBlock: number;
  defaultUnitsPerBlock: number;
  ownMinQty: number | null;
  basePrice: number;
  groupPrice: number | null;
  ownPrice: number | null;
  discountPercent: number;
  priceBeforeDiscount: number;
  finalPrice: number;
}

/** Цена блока по умолчанию: цена группы или базовая. */
export const defaultBlockPrice = (p: RestaurantPrice) => (p.groupPrice !== null ? p.groupPrice : p.basePrice);
export const defaultUnits = (p: RestaurantPrice) => p.defaultUnitsPerBlock || p.unitsPerBlock;
