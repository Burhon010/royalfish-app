import { Icon } from "@/shared/ui/icon";
import { useCart } from "../model/CartContext";

/** Плавающая кнопка корзины со счётчиком. */
export function CartFab({ count, label = "Открыть корзину" }: { count: number; label?: string }) {
  const { open } = useCart();
  return (
    <button type="button" className="cart-fab" aria-label={label} onClick={open}>
      <Icon name="cart" className="cart-fab-icon" />
      <span className="cart-fab-count" hidden={count === 0}>
        {count}
      </span>
    </button>
  );
}
