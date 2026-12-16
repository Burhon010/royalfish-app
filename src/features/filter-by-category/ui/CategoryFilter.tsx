import { useEffect, useRef } from "react";
import { ALL_CATEGORIES, type Category } from "@/entities/category";
import { Icon } from "@/shared/ui/icon";
import { useScrollOverflow } from "../model/useScrollOverflow";
import { useStickyFilterBar } from "../model/useStickyFilterBar";

interface CategoryFilterProps {
  categories: Category[];
  active: string;
  onSelect: (slug: string) => void;
  /** Куда прокрутить при выборе, если панель прилипла к шапке. */
  scrollTargetRef: React.RefObject<HTMLElement | null>;
}

export function CategoryFilter({ categories, active, onSelect, scrollTargetRef }: CategoryFilterProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const { isStuck, stickyTop } = useStickyFilterBar(barRef);
  const hasMore = useScrollOverflow(rowRef, [categories]);

  // при сбросе на «Все» (например, при поиске) — вернуть ряд в начало
  useEffect(() => {
    if (active === ALL_CATEGORIES) rowRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [active]);

  const centerPill = (pill: HTMLElement) => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const left = pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  };

  const handleClick = (slug: string, pill: HTMLElement) => {
    onSelect(slug);
    centerPill(pill);
    const bar = barRef.current;
    const target = scrollTargetRef.current;
    if (isStuck && bar && target) {
      const y = target.getBoundingClientRect().top + window.pageYOffset - stickyTop() - bar.offsetHeight - 8;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const pills = [{ slug: ALL_CATEGORIES, name: "Все" }, ...categories];

  return (
    <div ref={barRef} className={`filter-bar${isStuck ? " is-stuck" : ""}${hasMore ? " has-more" : ""}`}>
      <div ref={rowRef} className="filter-row" role="tablist" aria-label="Категории товаров">
        {pills.map((c) => (
          <button
            key={c.slug}
            className={`filter-pill${c.slug === active ? " is-active" : ""}`}
            role="tab"
            aria-selected={c.slug === active}
            onClick={(e) => handleClick(c.slug, e.currentTarget)}
          >
            {c.name}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="filter-more"
        aria-label="Ещё категории"
        hidden={!hasMore}
        onClick={() => {
          const row = rowRef.current;
          row?.scrollBy({ left: Math.round(row.clientWidth * 0.7), behavior: "smooth" });
        }}
      >
        <Icon name="chevron-right" />
      </button>
    </div>
  );
}
