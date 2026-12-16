import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AdminLayout, AdminToast } from "@/widgets/admin-layout";
import { useEnterRestaurant } from "@/features/enter-restaurant";
import type { AccountStatus } from "@/entities/partner";
import {
  deleteRestaurant,
  fetchRestaurant,
  resetRestaurantPrices,
  RESTAURANT_STATUS,
  updateRestaurant,
  type RestaurantChanges,
  type RestaurantDetail,
} from "@/entities/restaurant";
import { isUnauthorized } from "@/shared/api";
import { adminPaths } from "@/shared/config/paths";
import { useNotify } from "@/shared/lib/toast";
import { formatDate } from "@/shared/lib/utils";

/** Быстрые действия по статусу ресторана. */
const QUICK: Record<AccountStatus, { label: string; status: AccountStatus; primary: boolean }[]> = {
  pending: [
    { label: "Одобрить", status: "approved", primary: true },
    { label: "Отклонить", status: "rejected", primary: false },
  ],
  approved: [{ label: "Заблокировать", status: "blocked", primary: false }],
  blocked: [{ label: "Разблокировать", status: "approved", primary: true }],
  rejected: [{ label: "Одобрить", status: "approved", primary: true }],
};

interface FormProps {
  r: RestaurantDetail;
  onSave: (c: RestaurantChanges) => void;
  onResetPrices: () => void;
  error: string | null;
}

function RestaurantForm({ r, onSave, onResetPrices, error }: FormProps) {
  const [v, setV] = useState({ name: r.name, phone: r.phone, address: r.address, status: r.status, password: "" });
  const [pwShown, setPwShown] = useState(false);
  useEffect(() => setV({ name: r.name, phone: r.phone, address: r.address, status: r.status, password: "" }), [r]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave({ name: v.name, phone: v.phone, address: v.address, status: v.status, newPassword: v.password || undefined });
  };
  return (
    <form className="adm-form" noValidate onSubmit={submit}>
      <label className="field">
        <span className="field-label">Название</span>
        <input type="text" maxLength={100} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} />
      </label>
      <label className="field">
        <span className="field-label">Телефон</span>
        <input type="text" maxLength={40} value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value })} />
      </label>
      <label className="field field--full">
        <span className="field-label">Адрес</span>
        <input type="text" maxLength={300} value={v.address} onChange={(e) => setV({ ...v, address: e.target.value })} />
      </label>
      <label className="field">
        <span className="field-label">Статус</span>
        <select value={v.status} onChange={(e) => setV({ ...v, status: e.target.value as AccountStatus })}>
          {(Object.keys(RESTAURANT_STATUS) as AccountStatus[]).map((s) => (
            <option key={s} value={s}>
              {RESTAURANT_STATUS[s]}
            </option>
          ))}
        </select>
      </label>
      <div className="field">
        <span className="field-label">Цены</span>
        <button type="button" className="btn-outline" onClick={onResetPrices}>
          Сделать цены по умолчанию
        </button>
      </div>
      <div className="field field--full">
        <span className="field-label">Текущий пароль ресторана</span>
        {r.password ? (
          <div className="pw-reveal">
            <code>{pwShown ? r.password : "••••••••"}</code>{" "}
            <button type="button" className="adm-small-btn" onClick={() => setPwShown((x) => !x)}>
              {pwShown ? "Скрыть" : "Показать"}
            </button>
          </div>
        ) : (
          <div className="pw-reveal">
            <small>Не сохранён (ресторан зарегистрирован раньше). Задайте новый пароль ниже — он будет виден здесь.</small>
          </div>
        )}
      </div>
      <label className="field field--full">
        <span className="field-label">Новый пароль (необязательно, минимум 8 символов)</span>
        <input type="text" autoComplete="off" minLength={8} value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} />
      </label>
      <p className="form-error field--full" hidden={!error}>
        {error}
      </p>
      <div className="field--full">
        <button type="submit" className="btn-primary">
          Сохранить данные
        </button>
      </div>
    </form>
  );
}

function RestaurantContent() {
  const { id: idParam } = useParams();
  const id = Number(idParam);
  const navigate = useNavigate();
  const notify = useNotify();
  const enter = useEnterRestaurant();
  const [r, setR] = useState<RestaurantDetail | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  const load = useCallback(
    () =>
      fetchRestaurant(id)
        .then((data) => {
          setR(data);
          document.title = `${data.name} — рестораны — панель управления Royal Fish`;
        })
        .catch((err) => !isUnauthorized(err) && setLoadError(err.message)),
    [id],
  );

  useEffect(() => {
    if (id) load();
  }, [id, load]);

  if (!id || loadError)
    return (
      <p className="form-error">
        {loadError || "Ресторан не указан."} <Link to={adminPaths.restaurants}>Вернуться к списку</Link>
      </p>
    );
  if (!r) return <p className="list-status">Загружаем…</p>;

  const save = async (changes: RestaurantChanges, inForm: boolean) => {
    setFormError(null);
    try {
      await updateRestaurant(r.id, changes);
      notify("Сохранено");
      load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Ошибка запроса.";
      if (inForm) setFormError(msg);
      else notify(msg, true);
    }
  };

  const resetPrices = async () => {
    const msg = `Вернуть ресторану «${r.name}» всё по умолчанию?\n\nВсе индивидуальные цены, скидки и минимальные партии будут сброшены, скрытые товары снова станут видны, и ресторан увидит обычные оптовые цены из раздела «Опт. покупка».`;
    if (!window.confirm(msg)) return;
    try {
      await resetRestaurantPrices(r.id);
      notify("Цены возвращены по умолчанию");
      load();
    } catch (err) {
      notify(err instanceof Error ? err.message : "Ошибка запроса.", true);
    }
  };

  const remove = async () => {
    const msg = `Удалить ресторан «${r.name}»?\n\nАккаунт, индивидуальные цены и настройки товаров будут удалены. Оптовые заказы останутся в истории. Это действие нельзя отменить.`;
    if (!window.confirm(msg)) return;
    if (!window.confirm(`Вы точно уверены? Ресторан «${r.name}» будет удалён безвозвратно.`)) return;
    try {
      await deleteRestaurant(r.id);
      navigate(adminPaths.restaurants);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Ошибка запроса.", true);
    }
  };

  return (
    <div className={`rest-page${collapsed ? " is-collapsed" : ""}`}>
      <button type="button" className="rest-head" aria-expanded={!collapsed} onClick={() => setCollapsed((c) => !c)}>
        <span className="rest-head-name">{r.name}</span>
        <span className="rest-head-arrow" aria-hidden="true" />
      </button>
      <div className="rest-body" hidden={collapsed}>
        <p>
          <span className={`adm-badge st-${r.status}`}>{RESTAURANT_STATUS[r.status]}</span> &nbsp; Регистрация: {formatDate(r.createdAt)} · Оптовых
          заказов: {r.ordersCount}
        </p>
        <div className="adm-actions">
          {QUICK[r.status].map((q) => (
            <button key={q.label} type="button" className={`${q.primary ? "btn-primary" : "btn-outline"} q-act`} onClick={() => save({ status: q.status }, false)}>
              {q.label}
            </button>
          ))}
          <button type="button" className="btn-primary btn-enter" onClick={() => enter(r.id)}>
            Зайти в кабинет ресторана
          </button>
          <button type="button" className="btn-outline btn-danger" onClick={remove}>
            Удалить ресторан
          </button>
        </div>
        <details className="rest-sec">
          <summary>Данные ресторана</summary>
          <RestaurantForm r={r} onSave={(c) => save(c, true)} onResetPrices={resetPrices} error={formError} />
        </details>
      </div>
    </div>
  );
}

export function AdminRestaurantPage() {
  return (
    <AdminLayout title="Ресторан">
      <Link to={adminPaths.restaurants} className="rest-back">
        &larr; Все рестораны
      </Link>
      <AdminToast />
      <RestaurantContent />
    </AdminLayout>
  );
}
