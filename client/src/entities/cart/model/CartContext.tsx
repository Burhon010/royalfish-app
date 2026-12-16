import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { loadCart, saveCart } from "./storage";
import type { CartItem } from "./types";

interface CartContextValue {
  items: CartItem[];
  add: (productId: number, quantity: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
  /** Убрать позиции, которых больше нет в каталоге. */
  prune: (validIds: Set<number>) => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

interface CartProviderProps {
  /** Ключ localStorage: у розницы и опта корзины раздельные. */
  storageKey: string;
  /** Максимум одной позиции. */
  maxQuantity: number;
  children: ReactNode;
}

export function CartProvider({ storageKey, maxQuantity: MAX_ITEM_QTY, children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(() => loadCart(storageKey));
  const [isOpen, setOpen] = useState(false);

  useEffect(() => saveCart(storageKey, items), [storageKey, items]);

  const add = useCallback((productId: number, quantity: number) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.productId === productId);
      if (!existing) return [...prev, { productId, quantity: Math.min(quantity, MAX_ITEM_QTY) }];
      return prev.map((it) =>
        it.productId === productId ? { ...it, quantity: Math.min(it.quantity + quantity, MAX_ITEM_QTY) } : it,
      );
    });
  }, [MAX_ITEM_QTY]);

  const setQuantity = useCallback((productId: number, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((it) => it.productId !== productId)
        : prev.map((it) => (it.productId === productId ? { ...it, quantity: Math.min(quantity, MAX_ITEM_QTY) } : it)),
    );
  }, [MAX_ITEM_QTY]);

  const remove = useCallback((productId: number) => {
    setItems((prev) => prev.filter((it) => it.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const prune = useCallback((validIds: Set<number>) => {
    setItems((prev) => {
      const next = prev.filter((it) => validIds.has(it.productId));
      return next.length === prev.length ? prev : next;
    });
  }, []);

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ items, add, setQuantity, remove, clear, prune, isOpen, open, close }),
    [items, add, setQuantity, remove, clear, prune, isOpen, open, close],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart должен использоваться внутри <CartProvider>");
  return ctx;
}
