import { optimizeCloudinaryUrl } from "./cloudinary";

/** Для фото из /products/katalog/ есть вырезанная (без фона) webp-версия. */
export function isCutImage(image: string | null | undefined): boolean {
  return typeof image === "string" && image.startsWith("/products/katalog/");
}

/** Картинка для карточки товара (вырезанная версия или уменьшенная Cloudinary). */
export function productImageUrl(image: string | null | undefined, width = 700): string | null {
  if (!image) return null;
  if (isCutImage(image)) return image.replace("/products/katalog/", "/products/katalog-cut/").replace(/\.jpg$/, ".webp");
  return optimizeCloudinaryUrl(image, width);
}

/** Маленькая превьюшка (корзина, таблицы). */
export function productThumbUrl(image: string | null | undefined, width = 150): string | null {
  return image ? optimizeCloudinaryUrl(image, width) : null;
}
