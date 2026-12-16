import { http } from "@/shared/api";
import type { Product } from "../model/product";

/** Сервер (pg NUMERIC) отдаёт цены строками — приводим к числам. */
type RawProduct = Omit<Product, "price" | "finalPrice"> & { price: number | string; finalPrice: number | string };

export const fetchProducts = async (): Promise<Product[]> => {
  const raw = await http.get<RawProduct[]>("/api/products");
  return raw.map((p) => ({ ...p, price: Number(p.price), finalPrice: Number(p.finalPrice) }));
};
