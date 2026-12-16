import { useCallback, useEffect, useRef, useState } from "react";

/** Флаг, который сам сбрасывается через `ms` (подсветка «Добавлено ✓» и т.п.). */
export function useFlash(ms: number): [boolean, () => void] {
  const [on, setOn] = useState(false);
  const timer = useRef<number>(0);
  const trigger = useCallback(() => {
    setOn(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOn(false), ms);
  }, [ms]);
  useEffect(() => () => clearTimeout(timer.current), []);
  return [on, trigger];
}
