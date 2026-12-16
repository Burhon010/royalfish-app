import { useState } from "react";
import { markSeen } from "../model/seenOrders";
import { PartnerCartContent, partnerCartTotals, type PartnerCartLine } from "./PartnerCartContent";
import type { PartnerProfile } from "@/entities/partner";
import type { PartnerCart } from "../model/usePartnerCart";
import { ORDER_STATUS, OrderItemsTable, type WholesaleOrder } from "@/entities/wholesale-order";
import { blocksWord, formatAmount } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Modal } from "@/shared/ui/modal";

interface Props {
  profile: PartnerProfile;
  lines: PartnerCartLine[];
  cart: PartnerCart;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOrdered: () => void;
}

/** Нижняя панель корзины + окно оформления заказа. */
export function PortalCart({ profile, lines, cart, open, onOpenChange, onOrdered }: Props) {
  const [placed, setPlaced] = useState<WholesaleOrder | null>(null);
  const t = partnerCartTotals(lines);

  const close = () => {
    onOpenChange(false);
    setPlaced(null);
  };

  return (
    <>
      {t.blocks > 0 && (
        <div className="portal-cartbar">
          <div className="portal-cartbar-inner">
            <div className="portal-cartbar-info">
              <span>
                {t.blocks} {blocksWord(t.blocks)} · {t.units} шт.
              </span>
              <strong>{formatAmount(t.sum)} сомони</strong>
            </div>
            <Button onClick={() => onOpenChange(true)}>Корзина и оформление</Button>
          </div>
        </div>
      )}

      <Modal open={open} title={placed ? "Заказ оформлен" : "Корзина"} onClose={close}>
        {placed ? (
          <>
            <div className="p-note">
              Заказ №<b>{placed.number}</b> принят. Статус: <b>{ORDER_STATUS[placed.status]}</b>. Сотрудник Royal Fish проверит наличие и свяжется с
              вами.
            </div>
            <OrderItemsTable order={placed} />
            <div className="p-actions">
              <button type="button" className="p-btn" onClick={close}>
                Закрыть
              </button>
            </div>
          </>
        ) : (
          <PartnerCartContent
            profile={profile}
            lines={lines}
            cart={cart}
            onOrdered={(order) => {
              markSeen(order);
              setPlaced(order);
              onOrdered();
            }}
          />
        )}
      </Modal>
    </>
  );
}
