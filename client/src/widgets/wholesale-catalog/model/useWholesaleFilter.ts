import { useMemo, useState } from "react";
import { ALL_CATEGORIES, type Category } from "@/entities/category";
import type { WholesaleProduct } from "@/entities/wholesale-product";
import { useDebouncedValue } from "@/shared/lib/hooks";

/** В опте поиск и категория работают вместе (в отличие от розницы). */
export function useWholesaleFilter(products: WholesaleProduct[], categories: Category[] | null) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [search, setSearch] = useState("");
  const query = useDebouncedValue(search, 150).trim().toLowerCase();

  const usedCategories = useMemo(() => {
    const used = new Set(products.map((p) => p.category));
    return (categories ?? []).filter((c) => used.has(c.slug));
  }, [products, categories]);

  const activeCategory =
    category === ALL_CATEGORIES || categories === null || usedCategories.some((c) => c.slug === category) ? category : ALL_CATEGORIES;

  const visibleIds = useMemo(
    () =>
      new Set(
        products
          .filter(
            (p) =>
              (activeCategory === ALL_CATEGORIES || p.category === activeCategory) &&
              (!query || p.name.toLowerCase().includes(query)),
          )
          .map((p) => p.id),
      ),
    [products, activeCategory, query],
  );

  return { activeCategory, setCategory, search, setSearch, usedCategories, visibleIds };
}
