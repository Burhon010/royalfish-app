import { useEffect } from "react";

/** Вешает класс на <body>, пока `active` = true (блокировка прокрутки и т.п.). */
export function useBodyClass(className: string, active: boolean) {
  useEffect(() => {
    document.body.classList.toggle(className, active);
    return () => document.body.classList.remove(className);
  }, [className, active]);
}
