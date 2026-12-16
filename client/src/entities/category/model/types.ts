/** Категория товаров (ответ GET /api/categories). */
export interface Category {
  slug: string;
  name: string;
}

export const ALL_CATEGORIES = "all";
