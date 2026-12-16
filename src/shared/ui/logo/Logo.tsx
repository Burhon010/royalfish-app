import logoUrl from "@/shared/assets/logos/logo-circle-480.png";
import { STORE_INFO } from "@/shared/config/constants";
import { AppLink } from "../app-link/AppLink";

interface LogoProps {
  size?: number;
  variant?: "header" | "footer";
  href?: string;
}

/** Логотип + название бренда (класс .brand). */
export function Logo({ size = 52, variant = "header", href = "#top" }: LogoProps) {
  return (
    <AppLink href={href} className={`brand${variant === "footer" ? " brand--footer" : ""}`}>
      <img className="brand-mark" src={logoUrl} alt="Royal Fish — логотип" width={size} height={size} />
      <span className="brand-text">
        <span className="brand-name">Royal&nbsp;Fish</span>
        <span className="brand-url">{STORE_INFO.domain}</span>
      </span>
    </AppLink>
  );
}
