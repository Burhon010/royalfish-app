import { ORDER_STATUS, type WholesaleOrderStatus } from "../model/types";

export function OrderStatusBadge({ status }: { status: WholesaleOrderStatus }) {
  return <span className={`p-badge st-${status}`}>{ORDER_STATUS[status] ?? status}</span>;
}
