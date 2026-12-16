import type { ToastState } from "@/shared/lib/hooks";

interface ToastProps {
  toast: ToastState | null;
  /** CSS-класс контейнера: .p-toast (кабинет) или .toast (админка). */
  className?: string;
}

export function Toast({ toast, className = "p-toast" }: ToastProps) {
  return (
    <div className={`${className}${toast?.isError ? " is-error" : ""}`} hidden={!toast} role="status">
      {toast?.message}
    </div>
  );
}
