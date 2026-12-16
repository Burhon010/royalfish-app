import { useEffect, useState, type FormEvent } from "react";
import { createCategory, deleteCategory, type Category } from "@/entities/category";
import { useNotify } from "@/shared/lib/toast";
import { AdminModal } from "@/shared/ui/admin-modal";

interface Props {
  open: boolean;
  categories: Category[];
  onClose: () => void;
  onChanged: () => void;
}

export function CategoriesModal({ open, categories, onClose, onChanged }: Props) {
  const notify = useNotify();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setName("");
      setError(null);
    }
  }, [open]);

  const add = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createCategory(name);
      setName("");
      notify("Категория добавлена");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось добавить категорию.");
    }
  };

  const remove = async (c: Category) => {
    if (!window.confirm(`Удалить категорию «${c.name}»?`)) return;
    setError(null);
    try {
      await deleteCategory(c.slug);
      notify("Категория удалена");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось удалить категорию.");
    }
  };

  return (
    <AdminModal open={open} title="Категории" onClose={onClose} size="small">
      <ul className="category-list">
        {categories.map((c) => (
          <li key={c.slug} className="category-item">
            <span>{c.name}</span>
            <button type="button" className="icon-btn category-del" title="Удалить" aria-label="Удалить категорию" onClick={() => remove(c)}>
              &#128465;
            </button>
          </li>
        ))}
      </ul>
      <form className="category-add" onSubmit={add}>
        <input type="text" maxLength={40} placeholder="Новая категория" autoComplete="off" required value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit" className="btn-primary">
          Добавить
        </button>
      </form>
      <p className="form-error" hidden={!error}>
        {error}
      </p>
      <p className="admin-hint">Удалить можно только пустую категорию — без товаров.</p>
    </AdminModal>
  );
}
