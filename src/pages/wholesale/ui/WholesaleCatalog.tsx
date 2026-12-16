import { RequestProductCard } from "./RequestProductCard";
import { CategoryPills } from "@/features/filter-by-category";
import { ProductSearch } from "@/features/search-products";
import { useCategories } from "@/entities/category";
import type { WholesaleProduct } from "../model/wholesale-product";
import type { LoadStatus } from "@/shared/api";
import { Container } from "@/shared/ui/container";
import { SectionHead } from "@/shared/ui/section-head";
import { useWholesaleFilter } from "../model/useWholesaleFilter";

interface Props {
  status: LoadStatus;
  products: WholesaleProduct[];
}

export function WholesaleCatalog({ status, products }: Props) {
  const categories = useCategories();
  const f = useWholesaleFilter(products, categories);

  let emptyText: string | null = null;
  if (status === "success" && !products.length) emptyText = "Пока нет товаров в оптовом каталоге. Загляните позже.";
  else if (status === "success" && f.visibleIds.size === 0) emptyText = "Ничего не найдено. Попробуйте изменить запрос или категорию.";

  return (
    <section className="catalog" id="catalog">
      <Container>
        <SectionHead
          eyebrow="Оптовый прайс"
          title="Каталог для ресторанов"
          subtitle="Цены указаны за единицу с учётом оптовой скидки. У каждой позиции — минимальный объём заказа."
        />

        <div className="catalog-controls">
          {/* ProductSearch рендерит свой .catalog-controls — здесь нужен только .search-box */}
          <ProductSearch value={f.search} onChange={f.setSearch} bare />
          <CategoryPills categories={f.usedCategories} active={f.activeCategory} onSelect={f.setCategory} />
        </div>

        <div className="product-grid" aria-live="polite">
          {status === "loading" && <p className="catalog-status">Загружаем оптовый каталог…</p>}
          {status === "error" && (
            <p className="catalog-status is-error">Не удалось загрузить оптовый каталог. Попробуйте обновить страницу.</p>
          )}
          {status === "success" &&
            products.map((p) => <RequestProductCard key={p.id} product={p} hidden={!f.visibleIds.has(p.id)} />)}
        </div>

        <p className="empty-state" hidden={!emptyText}>
          {emptyText}
        </p>
      </Container>
    </section>
  );
}
