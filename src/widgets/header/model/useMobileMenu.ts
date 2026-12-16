import { useCallback, useState } from "react";
import { useBodyClass, useEscapeKey } from "@/shared/lib/document";

export function useMobileMenu() {
  const [isOpen, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  useEscapeKey(close, isOpen);
  useBodyClass("nav-open", isOpen);

  return { isOpen, toggle, close };
}
