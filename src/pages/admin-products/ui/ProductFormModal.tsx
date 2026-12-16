import { useState, type FormEvent } from "react";
import { createProduct, updateProduct, type AdminProduct } from "@/entities/admin-product";
import type { Category } from "@/entities/category";
import { useNotify } from "@/shared/lib/toast";
import { formatPrice, round2 } from "@/shared/lib/format";
import { optimizeCloudinaryUrl } from "@/shared/lib/images";
import { AdminModal } from "@/shared/ui/admin-modal";
import { useProductForm } from "../model/useProductForm";

interface Props {
  open: boolean;
  /** null — новый товар. */
  product: AdminProduct | null;
  categories: Category[];
  onClose: () => void;
  onSaved: (saved: AdminProduct, isNew: boolean) => void;
}

function SwitchField({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="field switch-field">
      <span className="field-label">{label}</span>
      <span className="switch">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="switch-track">
          <span className="switch-thumb" />
        </span>
      </span>
    </label>
  );
}

/** Добавление / редактирование товара. */
export function ProductFormModal({ open, product, categories, onClose, onSaved }: Props) {
  const notify = useNotify();
  const form = useProductForm(product, open, categories[0]?.slug ?? "");
  const { values: v, set } = form;
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const computed = round2((Number(v.price) || 0) * (1 - (Number(v.discount) || 0) / 100));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const fd = form.build();
    if (typeof fd === "string") return setError(fd);
    setBusy(true);
    try {
      const saved = product ? await updateProduct(product.id, fd) : await createProduct(fd);
      onSaved(saved, !product);
      onClose();
      notify(product ? "Товар обновлён" : "Товар добавлен");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сохранить товар.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AdminModal open={open} title={product ? "Редактировать товар" : "Добавить товар"} onClose={onClose}>
      <form className="product-form" onSubmit={submit}>
        <div className="photo-field">
          <div className="photo-preview">
            {form.preview ? <img src={optimizeCloudinaryUrl(form.preview, 200)} alt="" /> : <span>Нет фото</span>}
          </div>
          <div className="photo-actions">
            <label className="btn-outline photo-upload-btn">
              Загрузить / заменить фото
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={(e) => {
                  form.pickFile(e.target.files?.[0] ?? null);
                  e.target.value = "";
                }}
              />
            </label>
            {form.preview && (
              <button type="button" className="link-btn danger" onClick={form.clearPhoto}>
                Удалить фото
              </button>
            )}
          </div>
          <p className="field-note">JPG, PNG или WEBP, до 4 МБ.</p>
        </div>

        <div className="field-grid">
          <label className="field">
            <span className="field-label">Название товара</span>
            <input type="text" maxLength={120} required autoFocus value={v.name} onChange={(e) => set("name", e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Категория</span>
            <select required value={v.category} onChange={(e) => set("category", e.target.value)}>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="field-label">Вес (например, 500 г или 1 кг)</span>
            <input type="text" maxLength={40} required value={v.weight} onChange={(e) => set("weight", e.target.value)} />
          </label>
          <label className="field field--wide">
            <span className="field-label">
              Описание <em>(для оптового каталога)</em>
            </span>
            <textarea maxLength={1000} rows={2} value={v.description} onChange={(e) => set("description", e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Розничная цена, сомони</span>
            <input type="number" min="0" step="0.01" required value={v.price} onChange={(e) => set("price", e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Скидка, %</span>
            <input type="number" min="0" max="90" step="1" value={v.discount} onChange={(e) => set("discount", e.target.value)} />
          </label>
          <div className="field">
            <span className="field-label">Розничная цена после скидки</span>
            <p className="computed-price">{formatPrice(computed)} сомони</p>
          </div>
          <SwitchField label="Метка «Новинка»" checked={v.isNew} onChange={(x) => set("isNew", x)} />
          <label className="field">
            <span className="field-label">Наличие</span>
            <select value={v.inStock ? "true" : "false"} onChange={(e) => set("inStock", e.target.value === "true")}>
              <option value="true">В наличии</option>
              <option value="false">Нет в наличии</option>
            </select>
          </label>
        </div>

        <div className="field-grid field-grid--wholesale">
          <p className="field-grid-title">Оптовая карточка (раздел «Для ресторанов»)</p>
          <label className="field">
            <span className="field-label">
              Оптовая цена, сомони <em>(за ед.)</em>
            </span>
            <input type="number" min="0" step="0.01" placeholder="не задана" value={v.wholesalePrice} onChange={(e) => set("wholesalePrice", e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Минимальная партия, шт</span>
            <input type="number" min="1" step="1" value={v.wholesaleMinQty} onChange={(e) => set("wholesaleMinQty", e.target.value)} />
          </label>
          <SwitchField label="Показывать в рознице" checked={v.availableRetail} onChange={(x) => set("availableRetail", x)} />
          <SwitchField label="Показывать в опте" checked={v.availableWholesale} onChange={(x) => set("availableWholesale", x)} />
        </div>

        <p className="form-error" hidden={!error}>
          {error}
        </p>
        <div className="modal-actions">
          <button type="button" className="btn-outline" onClick={onClose}>
            Отмена
          </button>
          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? "Сохраняем…" : "Сохранить"}
          </button>
        </div>
      </form>
    </AdminModal>
  );
}
