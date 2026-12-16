import { adminApi } from "@/shared/api";
import type { AdminProduct, ProductFieldChanges } from "../model/admin-product";

const num = (v: unknown) => (v === null || v === undefined || v === "" ? null : Number(v));

function normalize(p: AdminProduct): AdminProduct {
  return {
    ...p,
    price: Number(p.price),
    finalPrice: Number(p.finalPrice),
    discountPercent: Number(p.discountPercent),
    wholesalePrice: num(p.wholesalePrice),
    wholesaleMinQty: Number(p.wholesaleMinQty) || 1,
  };
}

export const fetchAdminProducts = async () => (await adminApi.get<AdminProduct[]>("/api/admin/products")).map(normalize);

/** Создание / полное обновление товара (multipart: поля + необязательное фото). */
export const createProduct = async (form: FormData) => normalize(await adminApi.post<AdminProduct>("/api/admin/products", form));
export const updateProduct = async (id: number, form: FormData) =>
  normalize(await adminApi.put<AdminProduct>(`/api/admin/products/${id}`, form));
export const deleteProduct = (id: number) => adminApi.del(`/api/admin/products/${id}`);
export const deleteProductImage = (id: number) => adminApi.del(`/api/admin/products/${id}/image`);

/**
 * PUT /api/admin/products/:id — полная замена полей, поэтому для быстрых
 * переключателей пересылаем все поля товара, меняя только нужные.
 */
export function buildProductForm(prod: AdminProduct, changes: ProductFieldChanges = {}): FormData {
  const v = { ...prod, ...changes };
  const fd = new FormData();
  fd.append("name", v.name);
  fd.append("category", v.category);
  fd.append("weight", v.weight);
  fd.append("description", v.description || "");
  fd.append("price", String(v.price));
  fd.append("discountPercent", String(v.discountPercent));
  fd.append("isNew", String(v.isNew));
  fd.append("inStock", String(v.inStock));
  if (v.wholesalePrice !== null && v.wholesalePrice !== undefined) fd.append("wholesalePrice", String(v.wholesalePrice));
  fd.append("wholesaleMinQty", String(v.wholesaleMinQty || 1));
  fd.append("availableRetail", String(v.availableRetail));
  fd.append("availableWholesale", String(v.availableWholesale));
  return fd;
}

export const quickUpdateProduct = (prod: AdminProduct, changes: ProductFieldChanges) =>
  updateProduct(prod.id, buildProductForm(prod, changes));
