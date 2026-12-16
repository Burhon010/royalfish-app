import { useEffect, useState } from "react";
import { fetchRestaurants } from "@/entities/restaurant";

/** Сколько ресторанов ждут одобрения (красный значок в шапке). */
export function usePendingRestaurants(enabled: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!enabled) return; // только после проверки входа
    const refresh = () =>
      fetchRestaurants()
        .then((list) => setCount(list.filter((r) => r.status === "pending").length))
        .catch(() => {});
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    const onVisible = () => !document.hidden && refresh();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [enabled]);
  return count;
}
