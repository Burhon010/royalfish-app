import type { ReactNode } from "react";
import { useEscapeKey } from "@/shared/lib/document";

interface Props {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  size?: "default" | "small" | "wide";
  /** Обёртка тела (.adm-pad для заказов ресторанов). */
  bodyClassName?: string;
  children: ReactNode;
}

/** Модальное окно панели управления (.modal-overlay / .modal). */
export function AdminModal({ open, title, onClose, size = "default", bodyClassName, children }: Props) {
  useEscapeKey(onClose, open);
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal${size !== "default" ? ` modal--${size}` : ""}`} role="dialog" aria-modal="true">
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="modal-close" type="button" aria-label="Закрыть" onClick={onClose}>
            ×
          </button>
        </div>
        {bodyClassName ? <div className={bodyClassName}>{children}</div> : children}
      </div>
    </div>
  );
}
