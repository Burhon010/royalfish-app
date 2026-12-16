import { useCallback, useEffect, useState } from "react";
import { AdminLayout, AdminToast } from "@/widgets/admin-layout";
import { AdminProductRow } from "@/widgets/admin-products";
import { ProductFormModal } from "@/features/edit-product";
import { CategoriesModal } from "@/features/manage-categories";
import { deleteProduct, fetchAdminProducts, quickUpdateProduct, type AdminProduct } from "@/entities/admin-product";
import { ALL_CATEGORIES, fetchCategories, type Category } from "@/entities/category";
import { useNotify } from "@/shared/lib/toast";

type Channel = "retail" | "wholesale";

const HINTS: Record<Channel, string> = {
  retail: "Изменения сохраняются сразу и появляются на сайте royalfish.tj без перезагрузки каталога.",
  wholesale: "Показаны товары, включённые в оптовый каталог «Для ресторанов». Цена и минимальная партия — в карточке ниже.",
};

function ProductsContent() {
  const notify = useNotify();
  const [products, setProducts] = useState<AdminProduct[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [channel, setChannel] = useState<Channel>("retail");
  const [filter, setFilter] = useState(ALL_CATEGORIES);
  const [editing, setEditing] = useState<{ product: AdminProduct | null } | null>(null);
  const [catsOpen, setCatsOpen] = useState(false);

  const loadCategories = useCallback(() => fetchCategories().then(setCategories), []);

  useEffect(() => {
    loadCategories().finally(() =>
      fetchAdminProducts()
        .then(setProducts)
        .catch(() => setLoadError(true)),
    );
  }, [loadCategories]);

  const activeFilter = filter === ALL_CATEGORIES || categories.some((c) => c.slug === filter) ? filter : ALL_CATEGORIES;
  const labels = new Map(categories.map((c) => [c.slug, c.name]));
  const replace = (p: AdminProduct) => setProducts((list) => (list ?? []).map((x) => (x.id === p.id ? p : x)));

  const toggle = async (p: AdminProduct, changes: Partial<Pick<AdminProduct, "isNew" | "inStock">>) => {
    try {
      const updated = await quickUpdateProduct(p, changes);
      replace(updated);
      notify("Изменения сохранены");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Не удалось сохранить изменения.", true);
    }
  };

  const remove = async (p: AdminProduct) => {
    if (!window.confirm(`Удалить товар «${p.name}»? Это действие нельзя отменить.`)) return;
    try {
      await deleteProduct(p.id);
      setProducts((list) => (list ?? []).filter((x) => x.id !== p.id));
      notify("Товар удалён");
    } catch {
      notify("Не удалось удалить товар.", true);
    }
  };

  const key = channel === "wholesale" ? "availableWholesale" : "availableRetail";
  const inChannel = (products ?? []).filter((p) => p[key]);
  const visible = inChannel.filter((p) => activeFilter === ALL_CATEGORIES || p.category === activeFilter);

  let status: string | null = null;
  if (loadError) status = "Не удалось загрузить товары. Обновите страницу.";
  else if (products === null) status = "Загружаем товары…";
  else if (!products.length) status = "Пока нет ни одного товара. Нажмите «Добавить товар».";
  else if (!inChannel.length)
    status = channel === "wholesale" ? "В опте пока нет товаров. Включите «Показывать в опте» у нужного товара." : "В рознице пока нет товаров.";
  else if (!visible.length) status = "В этой категории нет товаров.";

  return (
    <>
      <div className="tab-row" role="tablist" aria-label="Канал продаж">
        {(["retail", "wholesale"] as Channel[]).map((c) => (
          <button key={c} className={`tab-pill${channel === c ? " is-active" : ""}`} role="tab" aria-selected={channel === c} onClick={() => setChannel(c)}>
            {c === "retail" ? "Розница" : "Опт / Рестораны"}
          </button>
        ))}
      </div>

      <div className="admin-toolbar">
        <div className="filter-row">
          {[{ slug: ALL_CATEGORIES, name: "Все" }, ...categories].map((c) => (
            <button key={c.slug} className={`filter-pill${activeFilter === c.slug ? " is-active" : ""}`} onClick={() => setFilter(c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
        <button className="btn-outline" type="button" onClick={() => setCatsOpen(true)}>
          Категории
        </button>
        <button className="btn-primary" type="button" onClick={() => setEditing({ product: null })}>
          + Добавить товар
        </button>
      </div>

      <p className="admin-hint">{HINTS[channel]}</p>
      <AdminToast />

      <div className="product-list">
        {status ? (
          <p className="list-status">{status}</p>
        ) : (
          visible.map((p) => (
            <AdminProductRow
              key={p.id}
              product={p}
              channel={channel}
              categoryName={labels.get(p.category) || p.category}
              onToggle={(changes) => toggle(p, changes)}
              onEdit={() => setEditing({ product: p })}
              onDelete={() => remove(p)}
            />
          ))
        )}
      </div>

      <ProductFormModal
        open={!!editing}
        product={editing?.product ?? null}
        categories={categories}
        onClose={() => setEditing(null)}
        onSaved={(saved, isNew) => setProducts((list) => (isNew ? [saved, ...(list ?? [])] : (list ?? []).map((x) => (x.id === saved.id ? saved : x))))}
      />
      <CategoriesModal open={catsOpen} categories={categories} onClose={() => setCatsOpen(false)} onChanged={loadCategories} />
    </>
  );
}

export function AdminProductsPage() {
  return (
    <AdminLayout title="Товары">
      <ProductsContent />
    </AdminLayout>
  );
}
