import type { ReactNode } from "react";
import { formatAmount } from "@/shared/lib/format";
import { isCutImage, productImageUrl } from "@/shared/lib/images";
import type { PartnerProduct } from "../model/partner-product";

const unitPriceOf = (p: PartnerProduct) =>
  p.unitsPerBlock > 0 ? Math.round(((p.pricePerBlock ?? 0) / p.unitsPerBlock) * 100) / 100 : p.pricePerBlock ?? 0;

/** Карточка товара в кабинете ресторана: цена за блок и за штуку. */
export function PortalProductCard({ product: p, actions }: { product: PartnerProduct; actions: ReactNode }) {
  const image = productImageUrl(p.image);
  return (
    <article className="portal-card">
      <div className={`portal-card-media${isCutImage(p.image) ? " portal-card-media--cut" : ""}`}>
        {image && <img src={image} alt={p.name} loading="lazy" width={900} height={700} />}
      </div>
      <div className="portal-card-body">
        <h3 className="portal-card-name">
          {p.name}
          {p.isNew && (
            <>
              {" "}
              <span className="portal-tag portal-tag--new">Новинка</span>
            </>
          )}
        </h3>
        <p className="portal-card-weight">
          {p.weight}
          {p.inStock === false && !p.priceOnRequest && (
            <>
              {" · "}
              <span className="portal-tag portal-tag--out">Нет в наличии</span>
            </>
          )}
        </p>
        {p.priceOnRequest ? (
          <>
            <div className="portal-price portal-price--ask">{p.description || "Цена по запросу"}</div>
            <div className="portal-card-actions">
              <button type="button" className="btn-add-cart" disabled>
                Цена по запросу
              </button>
            </div>
          </>
        ) : (
          <>
            <span className="portal-block-note">1 блок = {p.unitsPerBlock} шт.</span>
            <div className="portal-price">
              {p.discountPercent > 0 && (
                <>
                  <s className="portal-price-old">{formatAmount(p.oldPricePerBlock)}</s>{" "}
                </>
              )}
              {formatAmount(p.pricePerBlock)} <small>сомони / блок</small>
              {p.discountPercent > 0 && (
                <>
                  {" "}
                  <span className="portal-tag portal-tag--new">-{formatAmount(p.discountPercent)}%</span>
                </>
              )}
            </div>
            <div className="portal-unitprice">{formatAmount(unitPriceOf(p))} сомони / шт.</div>
            <div className="portal-card-actions">{actions}</div>
          </>
        )}
      </div>
    </article>
  );
}
