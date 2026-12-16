import type { ReactNode } from "react";

/** Глобальные провайдеры. Корзины подключаются на своих страницах
 *  (у розницы и опта они раздельные). */
export function AppProviders({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
