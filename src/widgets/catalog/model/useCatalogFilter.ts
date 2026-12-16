import { useMemo, useState } from "react";
import { ALL_CATEGORIES, type Category } from "@/entities/category";
import type { Product } from "@/entities/product";
import { useDebouncedValue } from "@/shared/lib/hooks";
import { normalizeSearch } from "@/shared/lib/utils";

/**
 * Состояние фильтрации каталога: категория + поиск.
 * Пока идёт поиск, категория игнорируется (ищем по всему каталогу).
 */
export function useCatalogFilter(products: Product[], categories: Category[] | null) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [search, setSearchRaw] = useState("");
  const query = normalizeSearch(useDebouncedValue(search, 150).trim());

  // в фильтрах показываем только категории, в которых есть товары
  const usedCategories = useMemo(() => {
    const used = new Set(products.map((p) => p.category));
    return (categories ?? []).filter((c) => used.has(c.slug));
  }, [products, categories]);

  // выбранная категория могла исчезнуть — тогда считаем, что выбрано «Все»
  const activeCategory =
    category === ALL_CATEGORIES || usedCategories.some((c) => c.slug === category) || categories === null
      ? category
      : ALL_CATEGORIES;

  const visibleIds = useMemo(() => {
    const ids = new Set<number>();
    for (const p of products) {
      const matchesCategory = !!query || activeCategory === ALL_CATEGORIES || p.category === activeCategory;
      const matchesSearch = !query || normalizeSearch(p.name).includes(query);
      if (matchesCategory && matchesSearch) ids.add(p.id);
    }
    return ids;
  }, [products, query, activeCategory]);

  const setSearch = (value: string) => {
    setSearchRaw(value);
    if (value.trim()) setCategory(ALL_CATEGORIES); // поиск всегда по всем категориям
  };

  const selectCategory = (slug: string) => {
    setCategory(slug);
    if (slug !== ALL_CATEGORIES) setSearchRaw(""); // выбор категории сбрасывает поиск
  };

  return { activeCategory, selectCategory, search, setSearch, usedCategories, visibleIds };
}
