import { useState } from "react";
import { markSeen } from "../model/seenOrders";
import { StatusNotice } from "./OrderNotices";
import { OrderItemsTable, OrderStatusBadge, type WholesaleOrder } from "@/entities/wholesale-order";
import { blocksWord, formatAmount, formatDate } from "@/shared/lib/format";
import { Modal } from "@/shared/ui/modal";

interface Props {
  orders: WholesaleOrder[];
  /** После открытия заказа его статус считается увиденным. */
  onSeen: () => void;
}

export function PortalOrders({ orders, onSeen }: Props) {
  const [opened, setOpened] = useState<WholesaleOrder | null>(null);

  const open = (o: WholesaleOrder) => {
    markSeen(o);
    onSeen();
    setOpened(o);
  };

  return (
    <section>
      <div className="p-order-list">
        {!orders.length ? (
          <p className="p-empty">Заказов пока нет. Оформите первый заказ в каталоге.</p>
        ) : (
          orders.map((o) => (
            <button key={o.id} type="button" className="p-order" onClick={() => open(o)}>
              <span className="p-order-num">№{o.number}</span>
              <span className="p-order-sum">{formatAmount(o.totals.orderedTotal)} сомони</span>
              <span className="p-order-meta">
                {formatDate(o.createdAt)} · {o.totals.orderedBlocks} {blocksWord(o.totals.orderedBlocks)} · {o.totals.orderedUnits} шт.
              </span>
              <OrderStatusBadge status={o.status} />
            </button>
          ))
        )}
      </div>

      <Modal open={!!opened} title={opened ? `Заказ №${opened.number}` : ""} onClose={() => setOpened(null)}>
        {opened && (
          <>
            {opened.status === "confirmed" && <StatusNotice ok text="Заказ подтверждён. Royal Fish увидел ваш заказ и отправляет его." />}
            {opened.status === "cancelled" && <StatusNotice ok={false} text="Заказ отменён." />}
            <div className="p-info">
              <span>
                <OrderStatusBadge status={opened.status} />
              </span>
              <span>
                <b>Дата:</b> {formatDate(opened.createdAt)}
              </span>
              <span>
                <b>Адрес:</b> {opened.restaurantAddress}
              </span>
            </div>
            {opened.customerComment && (
              <div className="p-note">
                <b>Ваш комментарий:</b> {opened.customerComment}
              </div>
            )}
            <OrderItemsTable order={opened} />
            {opened.adminComment && (
              <div className="p-note">
                <b>Комментарий Royal Fish:</b> {opened.adminComment}
              </div>
            )}
          </>
        )}
      </Modal>
    </section>
  );
}
