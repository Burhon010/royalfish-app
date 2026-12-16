import { useEffect, useMemo } from "react";
import { useCart } from "@/entities/cart";
import { unitsPerBlock, type WholesaleProduct } from "@/entities/wholesale-product";

export interface RequestLine {
  product: WholesaleProduct;
  /** штук */
  quantity: number;
  blocks: number;
  perBlock: number;
}

/** Строки оптовой заявки; позиции, пропавшие из каталога, чистятся после загрузки. */
export function useRequestSummary(orderableById: Map<number, WholesaleProduct>, loaded: boolean) {
  const cart = useCart();

  useEffect(() => {
    if (loaded) cart.prune(new Set(orderableById.keys()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, orderableById.size]);

  return useMemo(() => {
    const lines: RequestLine[] = [];
    for (const it of cart.items) {
      const product = orderableById.get(it.productId);
      if (!product) continue;
      const perBlock = unitsPerBlock(product);
      lines.push({ product, quantity: it.quantity, perBlock, blocks: Math.ceil(it.quantity / perBlock) });
    }
    // на кнопке корзины считаем блоки — так цифра не зависит от размера партии
    const blocks = lines.reduce((s, l) => s + l.blocks, 0);
    const total = lines.reduce((s, l) => s + (l.product.wholesalePrice ?? 0) * l.quantity, 0);
    return { lines, blocks, total };
  }, [cart.items, orderableById]);
}
