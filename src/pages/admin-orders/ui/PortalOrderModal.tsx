import { useEffect, useState } from "react";
import { fetchAdminWholesaleOrder, updateAdminWholesaleOrder, type WholesaleOrder } from "@/entities/wholesale-order";
import { printOrderUrl } from "@/shared/routes";
import { useNotify } from "@/shared/lib/toast";
import { formatAmount, formatDate } from "@/shared/lib/format";
import { AdminModal } from "@/shared/ui/admin-modal";
import { PORTAL_STATUS } from "../model/orderRows";
import { PortalStatusOptions } from "./OrderRowView";

interface Props {
  orderId: number | null;
  onClose: () => void;
  onChanged: () => void;
}

/** Заказ ресторана: статус, подтверждение / отмена, печать. */
export function PortalOrderModal({ orderId, onClose, onChanged }: Props) {
  const notify = useNotify();
  const [order, setOrder] = useState<WholesaleOrder | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setOrder(null);
    setError(null);
    if (orderId === null) return;
    fetchAdminWholesaleOrder(orderId)
      .then(setOrder)
      .catch((e: Error) => setError(e.message));
  }, [orderId]);

  const save = async (status: string, okMsg: string) => {
    if (!order) return;
    setError(null);
    try {
      const updated = await updateAdminWholesaleOrder(order.id, { status });
      notify(okMsg);
      onChanged();
      setOrder(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка запроса.");
    }
  };

  const t = order?.totals;

  return (
    <AdminModal open={orderId !== null} title={order ? `Заказ №${order.number}` : "Заказ"} onClose={onClose} size="wide" bodyClassName="adm-pad">
      {!order && !error && <p className="list-status">Загружаем…</p>}
      {order && t && (
        <>
          <p>
            <span className={`adm-badge st-${order.status}`}>{PORTAL_STATUS[order.status]}</span>
          </p>
          <div className="adm-note">
            <b>{order.restaurantName}</b>
            <br />
            Телефон: {order.restaurantPhone}
            <br />
            Адрес: {order.restaurantAddress}
            <br />
            Дата: {formatDate(order.createdAt)}
            {order.customerComment && (
              <>
                <br />
                Комментарий ресторана: {order.customerComment}
              </>
            )}
          </div>
          <div className="adm-table-wrap">
            <table className="adm-table adm-table--order">
              <thead>
                <tr>
                  <th>Товар</th>
                  <th>Заказано блоков</th>
                  <th>Штук</th>
                  <th>Цена/блок</th>
                  <th>Сумма</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((it) => (
                  <tr key={it.id}>
                    <td className="c-name">
                      {it.productName}
                      <br />
                      <small>блок = {it.unitsPerBlock} шт.</small>
                    </td>
                    <td className="num c-blocks" data-label="Блоков">{it.orderedBlocks}</td>
                    <td className="num c-units" data-label="Штук">{it.orderedUnits}</td>
                    <td className="num c-price" data-label="Цена/блок">{formatAmount(it.pricePerBlock)}</td>
                    <td className="num c-sum" data-label="Сумма">{formatAmount(it.orderedSubtotal)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="c-name">Всего</td>
                  <td className="num c-blocks" data-label="Блоков">{t.orderedBlocks}</td>
                  <td className="num c-units" data-label="Штук">{t.orderedUnits}</td>
                  <td className="c-price f-empty" />
                  <td className="num c-sum" data-label="Сумма">{formatAmount(t.orderedTotal)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="adm-form">
            <label className="field">
              <span className="field-label">Статус</span>
              <select value={order.status} onChange={(e) => save(e.target.value, "Статус заказа обновлён")}>
                <PortalStatusOptions current={order.status} />
              </select>
            </label>
          </div>
        </>
      )}
      <p className="form-error" hidden={!error}>
        {error}
      </p>
      {order && (
        <>
          <div className="adm-actions">
            <button type="button" className="btn-primary" onClick={() => save("confirmed", "Заказ подтверждён")}>
              Подтвердить заказ
            </button>
            <button
              type="button"
              className="btn-outline btn-danger"
              onClick={() => {
                if (window.confirm(`Отменить заказ №${order.number}? Ресторан увидит, что заказ отменён.`)) save("cancelled", "Заказ отменён");
              }}
            >
              Отменить заказ
            </button>
          </div>
          <div className="adm-actions">
            <a className="btn-outline adm-link-btn" target="_blank" rel="noopener" href={printOrderUrl(order.id, "print")}>
              Печать / PDF
            </a>
            <a className="btn-outline adm-link-btn" target="_blank" rel="noopener" href={printOrderUrl(order.id, "warehouse")}>
              Печать для склада
            </a>
          </div>
        </>
      )}
    </AdminModal>
  );
}
