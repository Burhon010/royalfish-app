import type { AdminProduct } from "@/entities/admin-product";
import { formatPrice } from "@/shared/lib/format";
import { productThumbUrl } from "@/shared/lib/images";

interface Props {
  product: AdminProduct;
  channel: "retail" | "wholesale";
  categoryName: string;
  onToggle: (changes: Partial<Pick<AdminProduct, "isNew" | "inStock">>) => void;
  onEdit: () => void;
  onDelete: () => void;
}

function RowSwitch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="row-toggle">
      <span className="row-toggle-label">{label}</span>
      <span className="switch">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="switch-track">
          <span className="switch-thumb" />
        </span>
      </span>
    </label>
  );
}

export function AdminProductRow({ product: p, channel, categoryName, onToggle, onEdit, onDelete }: Props) {
  return (
    <div className={`product-row${p.inStock ? "" : " is-out"}`} data-id={p.id}>
      {p.image ? (
        <div className="row-thumb">
          <img src={productThumbUrl(p.image) ?? ""} alt="" loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className="row-thumb is-empty">Нет фото</div>
      )}
      <div className="row-main">
        <p className="row-name">{p.name}</p>
        <p className="row-meta">
          {categoryName} · {p.weight}
        </p>
      </div>
      <div className="row-price">
        {channel === "wholesale" ? (
          <>
            <span className="price-final">{formatPrice(p.wholesalePrice ?? 0)} смн/ед.</span>
            <span className="discount-badge">мин. {p.wholesaleMinQty} шт.</span>
          </>
        ) : (
          <>
            {p.discountPercent > 0 && <span className="price-old">{formatPrice(p.price)} смн</span>}
            <span className="price-final">{formatPrice(p.finalPrice)} смн</span>
            {p.discountPercent > 0 && <span className="discount-badge">-{p.discountPercent}%</span>}
          </>
        )}
      </div>
      <div className="row-badges">{p.isNew && <span className="badge-new">Новинка</span>}</div>
      <RowSwitch label="Новинка" checked={p.isNew} onChange={(v) => onToggle({ isNew: v })} />
      <RowSwitch label="В наличии" checked={p.inStock} onChange={(v) => onToggle({ inStock: v })} />
      <div className="row-actions">
        <button type="button" className="icon-btn edit-btn" title="Редактировать" onClick={onEdit}>
          ✎
        </button>
        <button type="button" className="icon-btn danger delete-btn" title="Удалить" onClick={onDelete}>
          🗑
        </button>
      </div>
    </div>
  );
}
