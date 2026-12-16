import type { AnchorHTMLAttributes } from "react";
import { Link } from "react-router-dom";

/**
 * Внутренняя ссылка: переход без перезагрузки через роутер,
 * а якоря (/#catalog) и внешние адреса — обычным <a>, чтобы браузер сам прокрутил к секции.
 */
export function AppLink({ href = "", ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const isRouterPath = href.startsWith("/") && !href.includes("#") && !href.startsWith("/admin");
  if (isRouterPath) return <Link to={href} {...rest} />;
  return <a href={href} {...rest} />;
}
