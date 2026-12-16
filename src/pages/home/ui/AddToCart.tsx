import { useEffect, useRef, useState } from "react";
import { useCart } from "@/entities/cart";
import { isPriceOnRequest } from "../lib/productImage";
import { type Product } from "../model/product";
import { MAX_ITEM_QTY } from "@/shared/config";
import { Icon } from "@/shared/ui/icon";
import { QtyStepper } from "@/shared/ui/qty-stepper";

/** Выбор количества + кнопка «В корзину» на карточке товара. */
export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(0);
  const [added, setAdded] = useState(false);
  const [emptyFlash, setEmptyFlash] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  if (!product.inStock) {
    return (
      <button type="button" className="btn-add-cart" disabled>
        {isPriceOnRequest(product) ? "Цена по запросу" : "Нет в наличии"}
      </button>
    );
  }

  const handleAdd = () => {
    if (qty < 1) {
      setEmptyFlash(true);
      later(() => setEmptyFlash(false), 600);
      return;
    }
    add(product.id, qty);
    setQty(0);
    setAdded(true);
    later(() => setAdded(false), 1100);
  };

  return (
    <>
      <QtyStepper
        value={qty}
        flash={emptyFlash}
        onDecrement={() => setQty((v) => Math.max(0, v - 1))}
        onIncrement={() => setQty((v) => Math.min(MAX_ITEM_QTY, v + 1))}
      />
      <button type="button" className={`btn-add-cart${added ? " is-added" : ""}`} aria-label="В корзину" onClick={handleAdd}>
        {added ? (
          <>
            <span className="btn-label">Добавлено </span>✓
          </>
        ) : (
          <>
            <Icon name="cart-add" className="btn-ico" />
            <span className="btn-label">В корзину</span>
          </>
        )}
      </button>
    </>
  );
}
