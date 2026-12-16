import type { HTMLAttributes } from "react";

/** Центрированная обёртка шириной --wrap (класс .wrap). */
export function Container({ className = "", ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`wrap ${className}`.trim()} {...rest} />;
}
