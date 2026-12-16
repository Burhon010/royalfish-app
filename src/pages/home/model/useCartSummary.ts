import { useEffect, useMemo } from "react";
import { useCart } from "@/entities/cart";
import { useProducts } from "./useProducts";
import { type Product } from "./product";

export interface CartLineData {
  product: Product;
  quantity: number;
}

/**
 * Корзина живёт в localStorage дольше каталога — товар мог пропасть
 * (сняли с продажи). Считаем только реальные позиции и чистим корзину
 * сразу после загрузки актуального каталога.
 */
export function useCartSummary() {
  const cart = useCart();
  const { status, byId } = useProducts();

  useEffect(() => {
    if (status === "success") cart.prune(new Set(byId.keys()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, byId]);

  return useMemo(() => {
    const lines: CartLineData[] = [];
    for (const it of cart.items) {
      const product = byId.get(it.productId);
      if (product) lines.push({ product, quantity: it.quantity });
    }
    const count = lines.reduce((s, l) => s + l.quantity, 0);
    const total = lines.reduce((s, l) => s + l.product.finalPrice * l.quantity, 0);
    return { lines, count, total };
  }, [cart.items, byId]);
}
