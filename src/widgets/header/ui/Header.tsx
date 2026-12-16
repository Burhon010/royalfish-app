import { BurgerButton } from "./BurgerButton";
import { MobileMenu } from "./MobileMenu";
import { useMobileMenu } from "../model/useMobileMenu";
import { INNER_NAV, SECTION_NAV, STAFF_LINK, WHOLESALE_LINK, type NavItem } from "@/shared/config";
import { useScrolled } from "@/shared/lib/viewport";
import { Container } from "@/shared/ui/container";
import { Logo } from "@/shared/ui/logo";
import { DesktopNavigation } from "./DesktopNavigation";

interface HeaderProps {
  /** home — якоря секций главной; inner — ссылки для внутренних страниц. */
  variant?: "home" | "inner";
  activeHref?: string;
  /** Дополнительный пункт мобильного меню (кабинет партнёра). */
  partnerLink?: NavItem;
}

export function Header({ variant = "home", activeHref, partnerLink }: HeaderProps) {
  const scrolled = useScrolled(12);
  const menu = useMobileMenu();
  const isHome = variant === "home";

  const desktopItems = isHome ? [...SECTION_NAV, WHOLESALE_LINK, STAFF_LINK] : [...INNER_NAV, WHOLESALE_LINK, STAFF_LINK];
  // на главной кнопку опта в бургер-меню специально не дублируем — она есть у каталога
  const mobileItems = isHome
    ? [...SECTION_NAV, STAFF_LINK]
    : [...INNER_NAV, WHOLESALE_LINK, ...(partnerLink ? [partnerLink] : []), STAFF_LINK];

  const className = ["site-header", scrolled && "is-scrolled", menu.isOpen && "nav-open"].filter(Boolean).join(" ");

  return (
    <>
      <header className={className} id="siteHeader">
        <Container className="header-inner">
          <Logo href={isHome ? "#top" : "/#top"} />
          <DesktopNavigation items={desktopItems} activeHref={activeHref} />
          <BurgerButton isOpen={menu.isOpen} onClick={menu.toggle} />
        </Container>
      </header>
      <MobileMenu isOpen={menu.isOpen} items={mobileItems} onNavigate={menu.close} />
    </>
  );
}
