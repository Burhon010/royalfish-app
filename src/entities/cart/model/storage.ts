import type { CartItem } from "./types";

export function loadCart(key: string): CartItem[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (it): it is CartItem =>
        !!it && Number.isInteger(it.productId) && Number.isInteger(it.quantity) && it.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function saveCart(key: string, items: CartItem[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    /* localStorage недоступен — просто не сохраняем между визитами */
  }
}
