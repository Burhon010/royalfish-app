import { useEffect, useState, type RefObject } from "react";

function headerHeight(): number {
  return document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
}

/**
 * Панель фильтров прилипает под шапкой (position: sticky на мобильных).
 * Выставляет --sticky-top = высота шапки и сообщает, прилипла ли панель.
 */
export function useStickyFilterBar(barRef: RefObject<HTMLElement | null>) {
  const [isStuck, setStuck] = useState(false);

  useEffect(() => {
    const sync = () => {
      const bar = barRef.current;
      if (!bar) return;
      const top = headerHeight();
      document.documentElement.style.setProperty("--sticky-top", `${top}px`);
      setStuck(getComputedStyle(bar).position === "sticky" && Math.round(bar.getBoundingClientRect().top) <= top + 1);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [barRef]);

  return { isStuck, stickyTop: headerHeight };
}
