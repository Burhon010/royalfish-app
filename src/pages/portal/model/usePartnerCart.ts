import { useCallback } from "react";
import { useLocalStorageState } from "@/shared/lib/storage";
import type { PartnerCartItem } from "./partner-product";

const MAX_BLOCKS = 999;

function validate(raw: unknown): PartnerCartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((it) => it && Number.isInteger(it.productId) && Number.isInteger(it.blocks) && it.blocks > 0);
}

/** Корзина ресторана в блоках; у каждого ресторана своя (ключ с его id). */
export function usePartnerCart(restaurantId: number | null) {
  const [items, setItems] = useLocalStorageState<PartnerCartItem[]>(`rf_partner_cart_${restaurantId ?? "x"}`, [], validate);

  const add = useCallback(
    (productId: number, blocks: number) =>
      setItems((prev) => {
        const it = prev.find((c) => c.productId === productId);
        if (!it) return [...prev, { productId, blocks: Math.min(blocks, MAX_BLOCKS) }];
        return prev.map((c) => (c.productId === productId ? { ...c, blocks: Math.min(c.blocks + blocks, MAX_BLOCKS) } : c));
      }),
    [setItems],
  );

  const setBlocks = useCallback(
    (productId: number, blocks: number) =>
      setItems((prev) =>
        blocks <= 0
          ? prev.filter((c) => c.productId !== productId)
          : prev.map((c) => (c.productId === productId ? { ...c, blocks: Math.min(blocks, MAX_BLOCKS) } : c)),
      ),
    [setItems],
  );

  const keepOnly = useCallback(
    (ids: Set<number>) => setItems((prev) => (prev.every((c) => ids.has(c.productId)) ? prev : prev.filter((c) => ids.has(c.productId)))),
    [setItems],
  );

  const clear = useCallback(() => setItems([]), [setItems]);

  return { items, add, setBlocks, keepOnly, clear };
}

export type PartnerCart = ReturnType<typeof usePartnerCart>;
