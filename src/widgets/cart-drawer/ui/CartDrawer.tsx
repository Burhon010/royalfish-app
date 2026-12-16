import { useEffect, useState } from "react";
import { CheckoutForm } from "@/features/checkout";
import { CartFab, CartPanel, useCart } from "@/entities/cart";
import { useCartSummary } from "../model/useCartSummary";
import { CartItemsView } from "./CartItemsView";
import { CartSuccessView } from "./CartSuccessView";

type View = { step: "items" } | { step: "checkout" } | { step: "success"; orderId: number };

const TITLES: Record<View["step"], string> = {
  items: "Корзина",
  checkout: "Оформление заказа",
  success: "Заказ принят",
};

/** Розничная корзина: товары → оформление → успех. */
export function CartDrawer() {
  const { isOpen, close, clear } = useCart();
  const { lines, count, total } = useCartSummary();
  const [view, setView] = useState<View>({ step: "items" });

  useEffect(() => {
    if (isOpen) setView({ step: "items" }); // каждое открытие начинается со списка
  }, [isOpen]);

  return (
    <>
      <CartFab count={count} />
      <CartPanel title={TITLES[view.step]} ariaLabel="Корзина">
        {view.step === "items" && (
          <CartItemsView lines={lines} total={total} onCheckout={() => setView({ step: "checkout" })} />
        )}
        {view.step === "checkout" && (
          <div className="cart-view">
            <button type="button" className="cart-back" onClick={() => setView({ step: "items" })}>
              &larr; Назад к корзине
            </button>
            <CheckoutForm
              items={lines.map((l) => ({ productId: l.product.id, quantity: l.quantity }))}
              total={total}
              onSuccess={(order) => {
                clear();
                setView({ step: "success", orderId: order.id });
              }}
            />
          </div>
        )}
        {view.step === "success" && <CartSuccessView orderId={view.orderId} onClose={close} />}
      </CartPanel>
    </>
  );
}
