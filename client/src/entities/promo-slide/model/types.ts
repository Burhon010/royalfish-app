import type { Id } from "@/shared/types/common";

/** Рекламный слайд на главной (ответ GET /api/promo-slides). */
export interface PromoSlide {
  id: Id;
  image: string;
  title: string | null;
  sortOrder: number;
}

/** Слайд в админке (включая выключенные). */
export interface AdminPromoSlide extends PromoSlide {
  isActive: boolean;
}
