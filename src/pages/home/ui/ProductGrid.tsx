import { forwardRef } from "react";
import { AddToCart } from "./AddToCart";
import { ProductCard } from "./ProductCard";
import { type Product } from "../model/product";
import type { LoadStatus } from "@/shared/api";

interface ProductGridProps {
  status: LoadStatus;
  products: Product[];
  visibleIds: Set<number>;
}

export const ProductGrid = forwardRef<HTMLDivElement, ProductGridProps>(function ProductGrid(
  { status, products, visibleIds },
  ref,
) {
  let content;
  if (status === "error") {
    content = <p className="catalog-status is-error">Не удалось загрузить каталог. Попробуйте обновить страницу.</p>;
  } else if (status !== "success") {
    content = <p className="catalog-status">Загружаем каталог…</p>;
  } else if (!products.length) {
    content = <p className="catalog-status">Каталог скоро пополнится товарами.</p>;
  } else {
    content = products.map((p) => (
      <ProductCard key={p.id} product={p} hidden={!visibleIds.has(p.id)} actions={<AddToCart product={p} />} />
    ));
  }

  return (
    <div className="product-grid" ref={ref} aria-live="polite">
      {content}
    </div>
  );
});
