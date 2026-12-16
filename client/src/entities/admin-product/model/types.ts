import type { Id } from "@/shared/types/common";

/** Товар в панели управления (GET /api/admin/products). */
export interface AdminProduct {
  id: Id;
  name: string;
  category: string;
  weight: string;
  description: string | null;
  price: number;
  discountPercent: number;
  finalPrice: number;
  isNew: boolean;
  inStock: boolean;
  image: string | null;
  wholesalePrice: number | null;
  wholesaleMinQty: number;
  availableRetail: boolean;
  availableWholesale: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProductFieldChanges = Partial<
  Pick<AdminProduct, "isNew" | "inStock" | "wholesalePrice" | "wholesaleMinQty" | "availableRetail" | "availableWholesale">
>;
