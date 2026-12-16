import { useRef } from "react";
import { CategoryFilter } from "@/features/filter-by-category";
import { ProductSearch } from "@/features/search-products";
import { useCategories } from "@/entities/category";
import { useProducts } from "../model/useProducts";
import { EXTERNAL_LINKS } from "@/shared/config";
import { Container } from "@/shared/ui/container";
import { SectionHead } from "@/shared/ui/section-head";
import { useCatalogFilter } from "../model/useCatalogFilter";
import { ProductGrid } from "./ProductGrid";

export function CatalogSection() {
  const { status, products } = useProducts();
  const categories = useCategories();
  const filter = useCatalogFilter(products, categories);
  const gridRef = useRef<HTMLDivElement>(null);

  const nothingFound = status === "success" && products.length > 0 && filter.visibleIds.size === 0;

  return (
    <section className="catalog" id="catalog">
      <Container>
        <SectionHead
          eyebrow="Меню магазина"
          title="Каталог"
          subtitle="Актуальный ассортимент, вес и цены. Наличие уточняется ежедневно."
          aside={
            // дублирует «Для ресторанов · Опт» из шапки — виден только на мобильных
            <a href={EXTERNAL_LINKS.wholesale} className="catalog-wholesale-link">
              Для ресторанов · Опт
            </a>
          }
        />

        <ProductSearch value={filter.search} onChange={filter.setSearch} />

        <CategoryFilter
          categories={filter.usedCategories}
          active={filter.activeCategory}
          onSelect={filter.selectCategory}
          scrollTargetRef={gridRef}
        />

        <ProductGrid ref={gridRef} status={status} products={products} visibleIds={filter.visibleIds} />

        <p className="empty-state" hidden={!nothingFound}>
          Ничего не найдено. Попробуйте изменить запрос или категорию.
        </p>
      </Container>
    </section>
  );
}
