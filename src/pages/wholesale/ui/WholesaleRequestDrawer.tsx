import { useEffect, useState } from "react";
import { WholesaleCheckoutForm } from "./WholesaleCheckoutForm";
import { CartFab, CartLine, CartPanel, useCart } from "@/entities/cart";
import type { WholesaleProduct } from "../model/wholesale-product";
import { formatMoney, formatPrice } from "@/shared/lib/format";
import { productThumbUrl } from "@/shared/lib/images";
import { Button } from "@/shared/ui/button";
import { useRequestSummary } from "../model/useRequestSummary";

type View = { step: "items" } | { step: "checkout" } | { step: "success"; orderId: number };

const TITLES = { items: "Оптовая заявка", checkout: "Оформление заявки", success: "Заявка принята" } as const;

interface Props {
  orderableById: Map<number, WholesaleProduct>;
  loaded: boolean;
}

/** Оптовая корзина (заявка): количество меняется целыми блоками. */
export function WholesaleRequestDrawer({ orderableById, loaded }: Props) {
  const { isOpen, close, clear, setQuantity, remove } = useCart();
  const { lines, blocks, total } = useRequestSummary(orderableById, loaded);
  const [view, setView] = useState<View>({ step: "items" });

  useEffect(() => {
    if (isOpen) setView({ step: "items" });
  }, [isOpen]);

  // меньше одного блока — позиция убирается
  const changeBy = (productId: number, quantity: number, perBlock: number) => {
    const next = quantity;
    setQuantity(productId, next < perBlock ? 0 : Math.min(next, 999));
  };

  return (
    <>
      <CartFab count={blocks} label="Открыть оптовую заявку" />
      <CartPanel title={TITLES[view.step]} ariaLabel="Оптовая заявка" closeLabel="Закрыть">
        {view.step === "items" &&
          (lines.length ? (
            <div className="cart-view">
              <div className="cart-items">
                {lines.map((l) => (
                  <CartLine
                    key={l.product.id}
                    name={l.product.name}
                    image={productThumbUrl(l.product.image)}
                    price={l.product.wholesalePrice ?? 0}
                    priceLabel={`${formatPrice(l.product.wholesalePrice ?? 0)} сомони / ед. · 1 блок = ${l.perBlock} шт. · всего ${l.quantity} шт.`}
                    quantity={l.blocks}
                    removeLabel="Убрать из заявки"
                    onChangeQuantity={(b) => changeBy(l.product.id, l.quantity + (b - l.blocks) * l.perBlock, l.perBlock)}
                    onRemove={() => remove(l.product.id)}
                  />
                ))}
              </div>
              <div className="cart-summary">
                <div className="cart-total-row">
                  <span>Итого</span>
                  <span>{formatMoney(total)}</span>
                </div>
                <Button className="cart-checkout-btn" onClick={() => setView({ step: "checkout" })}>
                  Оформить заявку
                </Button>
              </div>
            </div>
          ) : (
            <div className="cart-view">
              <p className="cart-empty">Заявка пуста. Добавьте товары из оптового каталога.</p>
            </div>
          ))}

        {view.step === "checkout" && (
          <div className="cart-view">
            <button type="button" className="cart-back" onClick={() => setView({ step: "items" })}>
              &larr; Назад к заявке
            </button>
            <WholesaleCheckoutForm
              items={lines.map((l) => ({ productId: l.product.id, quantity: l.quantity }))}
              total={total}
              onSuccess={(order) => {
                clear();
                setView({ step: "success", orderId: order.id });
              }}
            />
          </div>
        )}

        {view.step === "success" && (
          <div className="cart-view">
            <div className="order-success">
              <div className="order-success-icon">&#10003;</div>
              <h3>Заявка №{view.orderId} принята!</h3>
              <p>Мы свяжемся с вами в ближайшее время, чтобы подтвердить заказ.</p>
              <Button variant="ghost" onClick={close}>
                Продолжить выбор
              </Button>
            </div>
          </div>
        )}
      </CartPanel>
    </>
  );
}
