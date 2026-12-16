import type { ReactNode } from "react";
import { useBodyClass, useEscapeKey } from "@/shared/lib/document";
import { useCart } from "../model/CartContext";

interface CartPanelProps {
  title: string;
  ariaLabel: string;
  closeLabel?: string;
  children: ReactNode;
}

/** Выезжающая справа панель корзины (оверлей, Esc, блокировка прокрутки). */
export function CartPanel({ title, ariaLabel, closeLabel = "Закрыть корзину", children }: CartPanelProps) {
  const { isOpen, close } = useCart();
  useEscapeKey(close, isOpen);
  useBodyClass("cart-open", isOpen);

  return (
    <div className={`cart-overlay${isOpen ? " is-open" : ""}`} onClick={(e) => e.target === e.currentTarget && close()}>
      <aside className="cart-panel" role="dialog" aria-modal="true" aria-label={ariaLabel}>
        <div className="cart-panel-head">
          <h2>{title}</h2>
          <button type="button" className="cart-close" onClick={close} aria-label={closeLabel}>
            &times;
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}
