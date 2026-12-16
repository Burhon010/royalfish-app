import type { ReactNode } from "react";
import { formatMoney } from "@/shared/lib/format";
import { useScrollAnimation } from "@/shared/lib/viewport";
import { getCardImage, hasCutImage, isPriceOnRequest } from "../lib/productImage";
import type { Product } from "../model/product";

interface ProductCardProps {
  product: Product;
  /** Скрыт фильтром/поиском (остаётся в DOM, чтобы не терять анимацию появления). */
  hidden?: boolean;
  /** Слот для действий (добавление в корзину). */
  actions: ReactNode;
}

export function ProductCard({ product: p, hidden, actions }: ProductCardProps) {
  const { ref, visible } = useScrollAnimation<HTMLElement>();
  const image = getCardImage(p);
  const isCut = hasCutImage(p);
  const onRequest = isPriceOnRequest(p);

  const className = ["card", !p.inStock && "is-out", visible && "is-visible", hidden && "is-filtered-out"]
    .filter(Boolean)
    .join(" ");

  return (
    <article ref={ref} className={className} data-cat={p.category} data-id={p.id}>
      <div className={`card-media${isCut ? " card-media--cut" : ""}`}>
        {image ? (
          <img src={image} alt={p.name} loading="lazy" width={900} height={700} />
        ) : (
          <div className="no-image">Фото скоро появится</div>
        )}
        {(p.isNew || p.discountPercent > 0) && (
          <div className="tag-stack">
            {p.isNew && <span className="tag tag--new">Новинка</span>}
            {p.discountPercent > 0 && <span className="tag tag--sale">−{p.discountPercent}%</span>}
          </div>
        )}
      </div>

      <div className="card-body">
        <h3 className="card-name">{p.name}</h3>
        <p className="card-weight">
          {p.weight}
          {!onRequest && (
            <span className={`card-stock ${p.inStock ? "is-in" : "is-out"}`}>
              {p.inStock ? "В наличии" : "Нет в наличии"}
            </span>
          )}
        </p>
        <div className="card-price-row">
          {onRequest ? (
            <span className="price price--ask">{p.description || "Цена по запросу"}</span>
          ) : (
            <>
              {p.discountPercent > 0 && <span className="price-old">{formatMoney(p.price)}</span>}
              <span className="price">{formatMoney(p.finalPrice)}</span>
            </>
          )}
        </div>
        <div className="card-cart-row">{actions}</div>
      </div>
    </article>
  );
}
