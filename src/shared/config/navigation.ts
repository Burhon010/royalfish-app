import { adminPaths, paths } from "@/shared/routes";

export interface NavItem {
  href: string;
  label: string;
  /** id секции главной — для подсветки при прокрутке. */
  sectionId?: string;
  variant?: "cta" | "staff";
}

/** Секции главной страницы. */
export const SECTION_NAV: NavItem[] = [
  { href: "#top", label: "Главная", sectionId: "top" },
  { href: "#catalog", label: "Каталог", sectionId: "catalog" },
  { href: "#about", label: "О магазине", sectionId: "about" },
  { href: "#contacts", label: "Контакты", sectionId: "contacts" },
];

/** Навигация внутренних страниц (опт, вход и регистрация ресторанов). */
export const INNER_NAV: NavItem[] = [
  { href: "/#top", label: "Главная" },
  { href: "/#catalog", label: "Розничный каталог" },
  { href: "/#contacts", label: "Контакты" },
];

export const WHOLESALE_LINK: NavItem = { href: paths.wholesale, label: "Для ресторанов · Опт", variant: "cta" };
export const STAFF_LINK: NavItem = { href: adminPaths.root, label: "Вход для сотрудников", variant: "staff" };

export const EXTERNAL_LINKS = {
  wholesale: paths.wholesale,
  staff: adminPaths.root,
} as const;
