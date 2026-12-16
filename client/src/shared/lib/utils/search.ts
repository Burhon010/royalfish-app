/** Нормализация для поиска: регистр и «ё» → «е». */
export function normalizeSearch(s: string | null | undefined): string {
  return String(s ?? "").toLowerCase().replace(/ё/g, "е");
}
