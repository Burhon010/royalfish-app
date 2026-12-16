import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** При переходе между страницами — наверх (якоря #... браузер обрабатывает сам). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
