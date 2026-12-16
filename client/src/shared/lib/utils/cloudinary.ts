/**
 * Оптимизация изображений из Cloudinary через URL-transformations:
 * f_auto — автоформат (WebP/AVIF), q_auto — автокачество, w_N — ширина.
 * Не-Cloudinary ссылки возвращаются как есть.
 */
export function optimizeCloudinaryUrl(url: string, width: number): string {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
}
