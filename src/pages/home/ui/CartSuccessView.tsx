import { Button } from "@/shared/ui/button";

export function CartSuccessView({ orderId, onClose }: { orderId: number; onClose: () => void }) {
  return (
    <div className="cart-view">
      <div className="order-success">
        <div className="order-success-icon">&#10003;</div>
        <h3>Заказ №{orderId} принят!</h3>
        <p>Мы свяжемся с вами в ближайшее время, чтобы подтвердить заказ.</p>
        <Button variant="ghost" onClick={onClose}>
          Продолжить покупки
        </Button>
      </div>
    </div>
  );
}
