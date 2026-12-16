import { CartLine, useCart } from "@/entities/cart";
import { getThumbImage } from "@/entities/product";
import { MIN_ORDER_TOTAL } from "@/shared/config/constants";
import { formatMoney, formatPrice } from "@/shared/lib/utils";
import { Button } from "@/shared/ui";
import type { CartLineData } from "../model/useCartSummary";

interface CartItemsViewProps {
  lines: CartLineData[];
  total: number;
  onCheckout: () => void;
}

export function CartItemsView({ lines, total, onCheckout }: CartItemsViewProps) {
  const { setQuantity, remove } = useCart();

  if (!lines.length) {
    return (
      <div className="cart-view">
        <p className="cart-empty">Корзина пуста. Добавьте товары из каталога.</p>
      </div>
    );
  }

  const short = MIN_ORDER_TOTAL - total;

  return (
    <div className="cart-view">
      <div className="cart-items">
        {lines.map(({ product: p, quantity }) => (
          <CartLine
            key={p.id}
            name={p.name}
            image={getThumbImage(p)}
            price={p.finalPrice}
            quantity={quantity}
            onChangeQuantity={(q) => setQuantity(p.id, q)}
            onRemove={() => remove(p.id)}
          />
        ))}
      </div>
      <div className="cart-summary">
        <div className="cart-total-row">
          <span>Итого</span>
          <span>{formatMoney(total)}</span>
        </div>
        {short > 0 && (
          <p className="cart-min-note">
            Минимальная сумма заказа — {MIN_ORDER_TOTAL} сомони. Добавьте товаров ещё на {formatPrice(short)} сомони.
          </p>
        )}
        <Button className="cart-checkout-btn" disabled={short > 0} onClick={onCheckout}>
          Оформить заказ
        </Button>
      </div>
    </div>
  );
}
