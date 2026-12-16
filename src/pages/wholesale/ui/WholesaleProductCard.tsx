import type { ReactNode } from "react";
import { useScrollAnimation } from "@/shared/lib/viewport";
import { formatPrice } from "@/shared/lib/format";
import { isCutImage, productImageUrl } from "@/shared/lib/images";
import { isOrderable, type WholesaleProduct } from "../model/wholesale-product";

interface WholesaleProductCardProps {
  product: WholesaleProduct;
  hidden?: boolean;
  /** Подпись про блоки («1 блок = 20 шт.»), меняется при выборе количества. */
  blockNote?: ReactNode;
  actions: ReactNode;
}

export function WholesaleProductCard({ product: p, hidden, blockNote, actions }: WholesaleProductCardProps) {
  const { ref, visible } = useScrollAnimation<HTMLElement>();
  const onRequest = !isOrderable(p);
  const image = productImageUrl(p.image);

  const className = ["card", !p.inStock && "is-out", visible && "is-visible", hidden && "is-filtered-out"].filter(Boolean).join(" ");

  return (
    <article ref={ref} className={className} data-cat={p.category} data-id={p.id}>
      <div className={`card-media${isCutImage(p.image) ? " card-media--cut" : ""}`}>
        {image ? (
          <img src={image} alt={p.name} loading="lazy" width={900} height={700} />
        ) : (
          <div className="no-image">Фото скоро появится</div>
        )}
        {p.isNew && (
          <div className="tag-stack">
            <span className="tag tag--new">Новинка</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-name">{p.name}</h3>
        <p className="card-weight">
          {p.weight}
          {!onRequest && (
            <span className={`card-stock ${p.inStock ? "is-in" : "is-out"}`}>{p.inStock ? "В наличии" : "Нет в наличии"}</span>
          )}
        </p>
        {p.description && !onRequest && <p className="card-desc">{p.description}</p>}
        {!onRequest && <span className="moq-note">{blockNote}</span>}
        <div className="card-price-row">
          {onRequest ? (
            <span className="price price--ask">{p.description || "Цена по запросу"}</span>
          ) : (
            <span className="price">{formatPrice(p.wholesalePrice ?? 0)} сомони / ед.</span>
          )}
        </div>
        <div className="card-cart-row">{actions}</div>
      </div>
    </article>
  );
}
