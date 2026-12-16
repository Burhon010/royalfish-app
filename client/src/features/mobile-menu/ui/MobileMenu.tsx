import type { NavItem } from "@/shared/config/navigation";
import { STORE_INFO } from "@/shared/config/constants";
import { AppLink } from "@/shared/ui";

interface MobileMenuProps {
  isOpen: boolean;
  items: NavItem[];
  onNavigate: () => void;
}

/* Рендерится вне <header>: backdrop-filter на .site-header создаёт новый
   containing block для position:fixed, и меню растягивалось бы только
   на высоту шапки, а не на весь экран. */
export function MobileMenu({ isOpen, items, onNavigate }: MobileMenuProps) {
  return (
    <div className={`mobile-nav${isOpen ? " is-open" : ""}`} id="mobileNav">
      {items.map((item) => (
        <AppLink
          key={item.href + item.label}
          href={item.href}
          className={`mobile-link${item.variant ? ` mobile-link--${item.variant}` : ""}`}
          onClick={onNavigate}
        >
          {item.label}
        </AppLink>
      ))}
      <div className="mobile-meta">
        <span>09:00 – 21:00</span>
        <span>
          {STORE_INFO.address}, {STORE_INFO.city}
        </span>
      </div>
    </div>
  );
}
