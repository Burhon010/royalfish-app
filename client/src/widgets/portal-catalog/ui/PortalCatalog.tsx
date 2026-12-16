import { useState, type ReactNode } from "react";
import { CategoryPills } from "@/features/filter-by-category";
import { ALL_CATEGORIES, type Category } from "@/entities/category";

interface Item {
  id: number;
  name: string;
  category: string;
}

interface Props<T extends Item> {
  items: T[];
  categories: Category[];
  manage?: boolean;
  renderItem: (item: T) => ReactNode;
}

/** Поиск + категории + сетка товаров кабинета (обычный режим и режим администратора). */
export function PortalCatalog<T extends Item>({ items, categories, manage, renderItem }: Props<T>) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();

  // показываем все существующие категории (в том числе пока пустые)
  const active = category === ALL_CATEGORIES || categories.some((c) => c.slug === category) ? category : ALL_CATEGORIES;
  const list = items.filter(
    (p) => (active === ALL_CATEGORIES || p.category === active) && (!query || p.name.toLowerCase().includes(query)),
  );

  let content: ReactNode;
  if (!items.length) content = <p className="p-empty">В оптовом каталоге пока нет товаров.</p>;
  else if (!list.length) content = <p className="p-empty">{query ? "Ничего не найдено." : "В этой категории пока нет товаров."}</p>;
  else content = list.map(renderItem);

  return (
    <section>
      <div className="portal-search">
        <input type="search" placeholder="Поиск по названию" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
        <CategoryPills categories={categories} active={active} onSelect={setCategory} />
      </div>
      <div className={`portal-grid${manage ? " is-manage" : ""}`}>{content}</div>
    </section>
  );
}
