import { useCallback, useEffect, useRef, useState } from "react";

export interface ToastState {
  message: string;
  isError: boolean;
}

/** Короткое всплывающее сообщение, исчезает через `ms`. */
export function useToast(ms = 3200) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<number>(0);

  const show = useCallback(
    (message: string, isError = false) => {
      setToast({ message, isError });
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToast(null), ms);
    },
    [ms],
  );

  useEffect(() => () => clearTimeout(timer.current), []);
  return { toast, show };
}
