import { createContext, useContext, type ReactNode } from "react";
import { useToast, type ToastState } from "@/shared/lib/hooks";

interface ToastApi {
  toast: ToastState | null;
  notify: (message: string, isError?: boolean) => void;
}

const ToastContext = createContext<ToastApi>({ toast: null, notify: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const { toast, show } = useToast();
  return <ToastContext.Provider value={{ toast, notify: show }}>{children}</ToastContext.Provider>;
}

/** Показать уведомление: notify("Сохранено") / notify(err.message, true). */
export const useNotify = () => useContext(ToastContext).notify;
export const useToastState = () => useContext(ToastContext).toast;
