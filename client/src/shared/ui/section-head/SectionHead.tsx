import type { ReactNode } from "react";

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  /** Элемент справа от заголовка (кнопка/ссылка). */
  aside?: ReactNode;
  subtitle?: string;
}

export function SectionHead({ eyebrow, title, aside, subtitle }: SectionHeadProps) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <div className="section-title-row">
        <h2 className="section-title">{title}</h2>
        {aside}
      </div>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
