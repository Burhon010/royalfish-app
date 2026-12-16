import type { WholesaleOrder } from "@/entities/wholesale-order";

function noticeText(o: WholesaleOrder) {
  if (o.status === "confirmed") return `Заказ №${o.number} подтверждён. Royal Fish увидел ваш заказ и отправляет его.`;
  return `Заказ №${o.number} отменён.${o.adminComment ? ` Комментарий: ${o.adminComment}` : ""}`;
}

export function StatusNotice({ ok, text }: { ok: boolean; text: string }) {
  return (
    <div className={`p-notice ${ok ? "p-notice--ok" : "p-notice--bad"}`} role="status">
      <span className="p-notice-icon" aria-hidden="true">
        {ok ? "✓" : "✕"}
      </span>
      <span className="p-notice-text">{text}</span>
    </div>
  );
}

interface Props {
  notices: WholesaleOrder[];
  onDismiss: (o: WholesaleOrder) => void;
}

/** Уведомления о подтверждённых / отменённых заказах. */
export function OrderNotices({ notices, onDismiss }: Props) {
  if (!notices.length) return null;
  return (
    <div className="p-notices">
      {notices.map((o) => {
        const ok = o.status === "confirmed";
        return (
          <div key={o.id} className={`p-notice ${ok ? "p-notice--ok" : "p-notice--bad"}`} role="status">
            <span className="p-notice-icon" aria-hidden="true">
              {ok ? "✓" : "✕"}
            </span>
            <span className="p-notice-text">{noticeText(o)}</span>
            <button type="button" className="p-notice-x" onClick={() => onDismiss(o)} aria-label="Скрыть">
              &times;
            </button>
          </div>
        );
      })}
    </div>
  );
}
