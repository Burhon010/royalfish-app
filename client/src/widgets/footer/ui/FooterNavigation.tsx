import { STORE_INFO } from "@/shared/config/constants";
import type { NavItem } from "@/shared/config/navigation";
import { AppLink } from "@/shared/ui";

export function FooterNavigation({ items }: { items: NavItem[] }) {
  return (
    <div className="footer-cols">
      <div className="footer-col">
        <h4>Навигация</h4>
        {items.map((item) => (
          <AppLink key={item.href + item.label} href={item.href}>
            {item.label}
          </AppLink>
        ))}
      </div>
      <div className="footer-col">
        <h4>Контакты</h4>
        <p>{STORE_INFO.footerAddress}</p>
        <p>
          {STORE_INFO.hours}, {STORE_INFO.hoursNote}
        </p>
      </div>
    </div>
  );
}
