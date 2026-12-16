import { useEffect, useState } from "react";
import { fetchSiteOrder } from "../api/retailOrderApi";
import { type RetailOrderStatus, type SiteOrderDetail } from "../model/site-order";
import { formatDate, formatPrice } from "@/shared/lib/format";
import { AdminModal } from "@/shared/ui/admin-modal";
import { RetailStatusSelect } from "./OrderRowView";

interface Props {
  orderId: number | null;
  title: string;
  onClose: () => void;
  onStatus: (id: number, status: RetailOrderStatus) => Promise<boolean>;
}

/** Детали заказа с сайта (розница / публичная оптовая заявка). */
export function SiteOrderModal({ orderId, title, onClose, onStatus }: Props) {
  const [order, setOrder] = useState<SiteOrderDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setOrder(null);
    setError(null);
    if (orderId === null) return;
    fetchSiteOrder(orderId)
      .then(setOrder)
      .catch((e: Error) => setError(e.message || "Не удалось загрузить заказ."));
  }, [orderId]);

  const isWholesale = order?.orderType === "wholesale";

  return (
    <AdminModal open={orderId !== null} title={title} onClose={onClose}>
      <div className="order-detail">
        {error && <p className="form-error">{error}</p>}
        {!order && !error && <p className="list-status">Загружаем…</p>}
        {order && (
          <>
            <div className="order-detail-section">
              <h4>{isWholesale ? "Ресторан / компания" : "Клиент"}</h4>
              {isWholesale ? (
                <>
                  <p>
                    <strong>{order.companyName || "—"}</strong>
                  </p>
                  <p>Контакт: {order.customerName}</p>
                </>
              ) : (
                <p>
                  <strong>{order.customerName}</strong>
                </p>
              )}
              <p>{order.customerPhone}</p>
              {order.customerAddress ? <p>{order.customerAddress}</p> : <p className="order-detail-muted">Самовывоз (адрес не указан)</p>}
              {order.comment && <p className="order-detail-comment">«{order.comment}»</p>}
            </div>
            <div className="order-detail-section">
              <h4>Состав заказа</h4>
              <div className="order-items">
                {order.items.map((it, i) => (
                  <div key={i} className="order-item-row">
                    <span className="order-item-name">{it.productName}</span>
                    <span className="order-item-qty">× {it.quantity}</span>
                    <span className="order-item-subtotal">{formatPrice(it.subtotal)} смн</span>
                  </div>
                ))}
              </div>
              <div className="order-detail-total">
                Итого: <strong>{formatPrice(order.totalAmount)} сомони</strong>
              </div>
            </div>
            <div className="order-detail-section">
              <h4>Статус</h4>
              <RetailStatusSelect
                value={order.status}
                onChange={async (s) => {
                  if (await onStatus(order.id, s)) setOrder({ ...order, status: s });
                }}
              />
            </div>
            <p className="order-detail-date">Оформлен: {formatDate(order.createdAt)}</p>
          </>
        )}
      </div>
    </AdminModal>
  );
}
