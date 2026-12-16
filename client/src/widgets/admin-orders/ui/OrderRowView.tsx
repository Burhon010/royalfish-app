import { RETAIL_STATUS, RETAIL_STATUS_ORDER, type RetailOrderStatus } from "@/entities/retail-order";
import type { WholesaleOrderStatus } from "@/entities/wholesale-order";
import { formatDate, formatPrice } from "@/shared/lib/utils";
import { PORTAL_STATUS, portalClass, portalSelectStatuses, type OrderRow } from "../model/orderRows";

interface Props {
  order: OrderRow;
  onStatus: (status: string) => void;
  onOpen: () => void;
}

export function RetailStatusSelect({ value, onChange }: { value: RetailOrderStatus; onChange: (s: RetailOrderStatus) => void }) {
  return (
    <select className={`status-select status-${value}`} value={value} onChange={(e) => onChange(e.target.value as RetailOrderStatus)}>
      {RETAIL_STATUS_ORDER.map((s) => (
        <option key={s} value={s}>
          {RETAIL_STATUS[s]}
        </option>
      ))}
    </select>
  );
}

export function PortalStatusOptions({ current }: { current: WholesaleOrderStatus }) {
  return (
    <>
      {portalSelectStatuses(current).map((s) => (
        <option key={s} value={s}>
          {PORTAL_STATUS[s]}
        </option>
      ))}
    </>
  );
}

export function OrderRowView({ order: o, onStatus, onOpen }: Props) {
  if (o.portal) {
    const t = o.totals;
    return (
      <div className="order-row is-wholesale" onDoubleClick={onOpen}>
        <div className="order-row-main">
          <p className="order-row-id">
            Заказ №{o.number} <span className="order-type-badge">Опт · ресторан</span>
          </p>
          <p className="order-row-customer">
            {o.restaurantName} · {o.restaurantPhone}
          </p>
          <p className="order-row-meta">
            {t.orderedBlocks} бл. · {t.orderedUnits} шт. · {formatDate(o.createdAt)}
          </p>
        </div>
        <div className="order-row-total">{formatPrice(t.orderedTotal)} смн</div>
        <div className="order-row-status">
          <select className={`status-select status-${portalClass(o.status)}`} value={o.status} onChange={(e) => onStatus(e.target.value)}>
            <PortalStatusOptions current={o.status} />
          </select>
        </div>
        <div className="order-row-actions">
          <button type="button" className="btn-outline view-btn" onClick={onOpen}>
            Открыть
          </button>
        </div>
      </div>
    );
  }

  const isWholesale = o.orderType === "wholesale";
  return (
    <div className={`order-row${isWholesale ? " is-wholesale" : ""}`}>
      <div className="order-row-main">
        <p className="order-row-id">
          Заказ №{o.number || o.id} {isWholesale && <span className="order-type-badge">Опт</span>}
        </p>
        <p className="order-row-customer">
          {isWholesale ? `${o.companyName || "—"} · ${o.customerName}` : `${o.customerName} · ${o.customerPhone}`}
        </p>
        <p className="order-row-meta">
          {o.itemsCount} поз. · {formatDate(o.createdAt)}
        </p>
      </div>
      <div className="order-row-total">{formatPrice(o.totalAmount)} смн</div>
      <div className="order-row-status">
        <RetailStatusSelect value={o.status} onChange={onStatus} />
      </div>
      <div className="order-row-actions">
        <button type="button" className="btn-outline view-btn" onClick={onOpen}>
          Открыть
        </button>
      </div>
    </div>
  );
}
