import { QtyStepper } from "@/shared/ui/qty-stepper";
import { formatMoney } from "@/shared/lib/format";

interface CartLineProps {
  name: string;
  image: string | null;
  /** Строка цены под названием (по умолчанию «N сомони»). */
  priceLabel?: string;
  price: number;
  /** Число в степпере (для опта — блоки). */
  quantity: number;
  removeLabel?: string;
  onChangeQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartLine({ name, image, priceLabel, price, quantity, removeLabel = "Убрать из корзины", onChangeQuantity, onRemove }: CartLineProps) {
  return (
    <div className="cart-item">
      <div className="cart-item-media">
        {image ? <img src={image} alt="" loading="lazy" /> : <div className="no-image no-image--sm">Фото</div>}
      </div>
      <div className="cart-item-body">
        <p className="cart-item-name">{name}</p>
        <p className="cart-item-price">{priceLabel ?? formatMoney(price)}</p>
      </div>
      <div className="cart-item-actions">
        <QtyStepper
          size="sm"
          value={quantity}
          onDecrement={() => onChangeQuantity(quantity - 1)}
          onIncrement={() => onChangeQuantity(quantity + 1)}
        />
        <button type="button" className="cart-item-remove" onClick={onRemove} aria-label={removeLabel}>
          &times;
        </button>
      </div>
    </div>
  );
}
