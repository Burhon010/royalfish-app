import type { NavItem } from "@/shared/config";
import { useActiveSection } from "@/shared/lib/viewport";
import { AppLink } from "@/shared/ui/app-link";
import { Icon } from "@/shared/ui/icon";

interface DesktopNavigationProps {
  items: NavItem[];
  /** href пункта, который подсвечен как текущая страница. */
  activeHref?: string;
}

export function DesktopNavigation({ items, activeHref }: DesktopNavigationProps) {
  const sectionIds = items.flatMap((i) => (i.sectionId ? [i.sectionId] : []));
  const activeSection = useActiveSection(sectionIds);

  return (
    <nav className="main-nav" aria-label="Основная навигация">
      {items.map((item) => {
        const active = item.sectionId ? item.sectionId === activeSection : item.href === activeHref;
        const cls = ["nav-link", item.variant && `nav-link--${item.variant}`, active && "is-active"].filter(Boolean).join(" ");
        return (
          <AppLink key={item.href + item.label} href={item.href} className={cls}>
            {item.variant === "staff" && <Icon name="lock" />}
            {item.label}
          </AppLink>
        );
      })}
    </nav>
  );
}
