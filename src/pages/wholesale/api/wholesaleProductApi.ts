import { http } from "@/shared/api";
import type { WholesaleProduct } from "../model/wholesale-product";

export async function fetchWholesaleProducts(): Promise<WholesaleProduct[]> {
  const raw = await http.get<WholesaleProduct[]>("/api/wholesale/products");
  return raw.map((p) => ({
    ...p,
    wholesalePrice: p.wholesalePrice === null ? null : Number(p.wholesalePrice),
    wholesaleMinQty: Number(p.wholesaleMinQty),
  }));
}
