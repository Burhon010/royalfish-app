import { ALL_CATEGORIES, type Category } from "@/entities/category";

interface CategoryPillsProps {
  categories: Category[];
  active: string;
  onSelect: (slug: string) => void;
}

/** Простой ряд категорий без «липкой» панели (опт, кабинет ресторана). */
export function CategoryPills({ categories, active, onSelect }: CategoryPillsProps) {
  const pills = [{ slug: ALL_CATEGORIES, name: "Все" }, ...categories];
  return (
    <div className="filter-row" role="tablist" aria-label="Категории товаров">
      {pills.map((c) => (
        <button
          key={c.slug}
          className={`filter-pill${c.slug === active ? " is-active" : ""}`}
          role="tab"
          aria-selected={c.slug === active}
          onClick={() => onSelect(c.slug)}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
