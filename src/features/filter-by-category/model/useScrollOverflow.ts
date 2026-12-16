import { useCallback, useEffect, useState, type RefObject } from "react";

/** Есть ли у горизонтального ряда ещё содержимое справа (показ кнопки «ещё»). */
export function useScrollOverflow(rowRef: RefObject<HTMLElement | null>, deps: unknown[]) {
  const [hasMore, setHasMore] = useState(false);

  const sync = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setHasMore(row.scrollWidth - row.clientWidth - row.scrollLeft > 24);
  }, [rowRef]);

  useEffect(() => {
    const row = rowRef.current;
    sync();
    row?.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      row?.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sync, ...deps]);

  return hasMore;
}
