import { useEffect, useState, type FormEvent } from "react";
import { changeAdminPassword } from "@/entities/admin-session";
import { useNotify } from "@/shared/lib/toast";
import { AdminModal } from "@/shared/ui/admin-modal";

interface Props {
  open: boolean;
  onClose: () => void;
  onChanged: (username?: string) => void;
}

export function ChangePasswordModal({ open, onClose, onChanged }: Props) {
  const notify = useNotify();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setCurrent("");
      setNext("");
      setError(null);
    }
  }, [open]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await changeAdminPassword(current, next);
      onClose();
      onChanged(data.username);
      notify("Пароль изменён");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сменить пароль.");
    }
  };

  return (
    <AdminModal open={open} title="Сменить пароль" onClose={onClose} size="small">
      <form className="product-form" onSubmit={submit}>
        <label className="field">
          <span className="field-label">Текущий пароль</span>
          <input type="password" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Новый пароль (минимум 8 символов)</span>
          <input type="password" autoComplete="new-password" minLength={8} required value={next} onChange={(e) => setNext(e.target.value)} />
        </label>
        <p className="form-error" hidden={!error}>
          {error}
        </p>
        <div className="modal-actions">
          <button type="button" className="btn-outline" onClick={onClose}>
            Отмена
          </button>
          <button type="submit" className="btn-primary">
            Сохранить пароль
          </button>
        </div>
      </form>
    </AdminModal>
  );
}
