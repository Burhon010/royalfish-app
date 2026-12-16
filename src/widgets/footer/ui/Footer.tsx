import { SECTION_NAV, WHOLESALE_LINK, type NavItem } from "@/shared/config";
import { paths } from "@/shared/routes";
import { Container } from "@/shared/ui/container";
import { Logo } from "@/shared/ui/logo";
import { WaveDivider } from "@/shared/ui/wave-divider";
import { DeveloperCredit } from "./DeveloperCredit";
import { FooterNavigation } from "./FooterNavigation";

interface FooterProps {
  variant?: "home" | "inner";
  partnerLabel?: string;
}

export function Footer({ variant = "home", partnerLabel = "Кабинет партнёра" }: FooterProps) {
  const items: NavItem[] =
    variant === "home"
      ? SECTION_NAV
      : [
          { href: "/#top", label: "Главная" },
          { href: "/#catalog", label: "Розничный каталог" },
          WHOLESALE_LINK,
          { href: paths.partnerLogin, label: partnerLabel },
          { href: paths.partnerRegister, label: "Стать партнёром" },
          { href: "/#contacts", label: "Контакты" },
        ];

  return (
    <footer className="site-footer">
      <WaveDivider position="top" fill="var(--ocean-deeper)" />

      <Container className="footer-inner">
        <Logo variant="footer" size={56} href={variant === "home" ? "#top" : "/#top"} />
        <FooterNavigation items={items} />
      </Container>

      <Container className="footer-bottom">
        <p>© {new Date().getFullYear()} Royal Fish. Первый магазин морепродуктов в Душанбе.</p>
        <DeveloperCredit />
      </Container>
    </footer>
  );
}
