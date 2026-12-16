import { isCutImage, productImageUrl, productThumbUrl } from "@/shared/lib/images";
import type { Product } from "../model/product";

export const getCardImage = (p: Product) => productImageUrl(p.image);
export const getThumbImage = (p: Product) => productThumbUrl(p.image);
export const hasCutImage = (p: Product) => isCutImage(p.image);

export function isPriceOnRequest(p: Product): boolean {
  return Number(p.finalPrice) <= 0;
}
