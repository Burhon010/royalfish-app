import type { ReactNode } from "react";
import { useEscapeKey } from "@/shared/lib/document";

interface ModalProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  children: ReactNode;
  size?: "default" | "mid";
}

/** Модальное окно кабинета ресторана (.p-overlay / .p-modal). */
export function Modal({ open, title, onClose, children, size = "default" }: ModalProps) {
  useEscapeKey(onClose, open);
  if (!open) return null;
  return (
    <div className="p-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`p-modal${size === "mid" ? " p-modal--mid" : ""}`} role="dialog" aria-modal="true">
        <div className="p-modal-head">
          <h2>{title}</h2>
          <button type="button" className="p-close" onClick={onClose} aria-label="Закрыть">
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
