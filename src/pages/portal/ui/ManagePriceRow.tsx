import type { AdminProduct } from "@/entities/admin-product";
import type { RestaurantPrice } from "@/entities/restaurant";
import { formatAmount } from "@/shared/lib/format";
import { productThumbUrl } from "@/shared/lib/images";
import { Switch } from "@/shared/ui/switch";

interface Props {
  price: RestaurantPrice;
  /** Полная карточка товара (для переключателей «Новинка» / «В наличии»). */
  product: AdminProduct | null;
  categoryName: string;
  onToggle: (product: AdminProduct, changes: Partial<Pick<AdminProduct, "isNew" | "inStock">>) => void;
  onEdit: () => void;
}

/** Строка товара в режиме администратора: цена ресторана, переключатели, «изменить». */
export function ManagePriceRow({ price: m, product, categoryName, onToggle, onEdit }: Props) {
  const perUnit = m.unitsPerBlock > 0 ? m.finalPrice / m.unitsPerBlock : m.finalPrice;
  return (
    <div className={`mrow${m.hidden ? " is-hidden" : ""}`} data-id={m.productId}>
      {m.image ? (
        <div className="mrow-thumb">
          <img src={productThumbUrl(m.image) ?? ""} alt="" loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className="mrow-thumb is-empty">Нет фото</div>
      )}
      <div className="mrow-main">
        <p className="mrow-name">{m.name}</p>
        <p className="mrow-meta">
          {categoryName} · {m.weight}
        </p>
      </div>
      <div className="mrow-price">
        {m.discountPercent > 0 && <span className="mrow-old">{formatAmount(m.priceBeforeDiscount / m.unitsPerBlock)}</span>}
        <span className="mrow-final">{formatAmount(perUnit)} смн/ед.</span>
        <span className="mrow-badge">мин. {m.unitsPerBlock} шт.</span>
        {m.discountPercent > 0 && <span className="mrow-badge mrow-badge--disc">-{formatAmount(m.discountPercent)}%</span>}
        {m.ownPrice !== null && <span className="mrow-badge mrow-badge--own">индивид.</span>}
      </div>
      {product && (
        <>
          <Switch label="Новинка" checked={product.isNew} onChange={(v) => onToggle(product, { isNew: v })} />
          <Switch label="В наличии" checked={product.inStock} onChange={(v) => onToggle(product, { inStock: v })} />
        </>
      )}
      <div className="mrow-actions">
        <button type="button" className="mrow-btn manage-edit" title="Цена и скидка для ресторана" aria-label="Цена и скидка для ресторана" onClick={onEdit}>
          &#9998;
        </button>
      </div>
    </div>
  );
}
