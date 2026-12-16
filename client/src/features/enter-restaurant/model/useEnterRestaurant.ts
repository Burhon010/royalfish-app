import { useCallback } from "react";
import { enterRestaurant } from "@/entities/restaurant";
import { portalAsAdminUrl } from "@/shared/config/paths";
import { useNotify } from "@/shared/lib/toast";

/** «Зайти в кабинет ресторана»: открывает кабинет в новой вкладке. */
export function useEnterRestaurant() {
  const notify = useNotify();
  return useCallback(
    async (restaurantId: number) => {
      // окно открываем сразу по клику, иначе браузер заблокирует всплывающее окно
      const w = window.open("", "_blank");
      try {
        await enterRestaurant(restaurantId);
        const url = portalAsAdminUrl(restaurantId);
        if (w) w.location.href = url;
        else window.location.href = url;
      } catch (err) {
        w?.close();
        notify(err instanceof Error ? err.message : "Ошибка запроса.", true);
      }
    },
    [notify],
  );
}
