import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useEnterRestaurant } from "@/features/enter-restaurant";
import { fetchRestaurant, RESTAURANT_STATUS, type Restaurant, type RestaurantDetail } from "@/entities/restaurant";
import { adminPaths } from "@/shared/config/paths";
import { formatDate } from "@/shared/lib/utils";

function PasswordReveal({ password }: { password: string }) {
  const [shown, setShown] = useState(false);
  return (
    <span className="pw-reveal">
      <code className="rest-d-pw">{shown ? password : "••••••••"}</code>{" "}
      <button type="button" className="adm-small-btn rest-d-pwbtn" onClick={() => setShown((v) => !v)}>
        {shown ? "Скрыть" : "Показать"}
      </button>
    </span>
  );
}

function Details({ r }: { r: RestaurantDetail }) {
  const priced = r.prices?.length ?? 0;
  const hidden = (r.prices ?? []).filter((p) => p.hidden).length;
  const line = (label: string, value: React.ReactNode) => (
    <div className="rest-d-item">
      <span className="rest-d-label">{label}</span>
      <span className="rest-d-value">{value}</span>
    </div>
  );
  return (
    <>
      <div className="rest-d-grid">
        {line("Название", r.name)}
        {line("Телефон", <a href={`tel:${String(r.phone).replace(/[^\d+]/g, "")}`}>{r.phone}</a>)}
        {line("Адрес", r.address)}
        {line("Статус", <span className={`adm-badge st-${r.status}`}>{RESTAURANT_STATUS[r.status]}</span>)}
        {line("Регистрация", formatDate(r.createdAt))}
        {line("Оптовых заказов", String(r.ordersCount || 0))}
        {line("Ценовая группа", r.priceGroupName || "Базовые цены")}
        {line("Товаров с оптовой ценой", `${priced}${hidden ? ` (скрыто: ${hidden})` : ""}`)}
        {line("Пароль", r.password ? <PasswordReveal password={r.password} /> : <small>не сохранён — задайте на странице ресторана</small>)}
      </div>
      <Link className="btn-outline adm-link-btn rest-d-more" to={adminPaths.restaurant(r.id)}>
        Изменить данные и цены
      </Link>
    </>
  );
}

/** Строка ресторана: клик — карточка, стрелка — данные, кнопка — вход в кабинет. */
export function RestaurantRow({ restaurant: r, index }: { restaurant: Restaurant; index: number }) {
  const navigate = useNavigate();
  const enter = useEnterRestaurant();
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<RestaurantDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && !detail) {
      setError(null);
      fetchRestaurant(r.id)
        .then(setDetail)
        .catch((e: Error) => setError(e.message));
    }
  };

  return (
    <div className={`rest-item${open ? " is-open" : ""}`}>
      <div
        className="rest-row"
        tabIndex={0}
        role="button"
        onClick={() => navigate(adminPaths.restaurant(r.id))}
        onKeyDown={(e) => e.key === "Enter" && e.target === e.currentTarget && navigate(adminPaths.restaurant(r.id))}
      >
        <div className="rest-row-num">{index + 1}</div>
        <div className="rest-row-main">
          <p className="rest-row-name">{r.name}</p>
          <p className="rest-row-meta">
            {r.phone} · {r.address}
          </p>
        </div>
        <div>
          <p className="rest-row-meta">Регистрация: {formatDate(r.createdAt)}</p>
        </div>
        <div>
          <span className={`adm-badge st-${r.status}`}>{RESTAURANT_STATUS[r.status]}</span>
        </div>
        <div>
          <button
            type="button"
            className="btn-primary rest-portal-btn"
            onClick={(e) => {
              e.stopPropagation();
              enter(r.id);
            }}
          >
            Зайти в портал {r.name}
          </button>
        </div>
        <div>
          <button
            type="button"
            className="rest-toggle"
            aria-expanded={open}
            aria-label="Показать данные ресторана"
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
          >
            <span className="rest-head-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
      {open && (
        <div className="rest-details">
          {error ? (
            <p className="rest-row-meta">Не удалось загрузить данные: {error}</p>
          ) : detail ? (
            <Details r={detail} />
          ) : (
            <p className="rest-row-meta">Загружаем…</p>
          )}
        </div>
      )}
    </div>
  );
}
