import { useEffect, useState } from "react";
import { AdminLayout, AdminToast } from "@/widgets/admin-layout";
import { RestaurantRow } from "@/widgets/restaurant-row";
import { fetchRestaurants, type Restaurant } from "@/entities/restaurant";
import { isUnauthorized } from "@/shared/api";

function RestaurantsContent() {
  const [list, setList] = useState<Restaurant[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchRestaurants()
      .then(setList)
      .catch((err) => !isUnauthorized(err) && setError(true));
  }, []);

  return (
    <>
      <div className="admin-toolbar">
        <p className="admin-hint rest-hint">Рестораны по порядку регистрации. Нажмите «Цены», чтобы изменить цены конкретного ресторана.</p>
      </div>
      <AdminToast />
      <div className="rest-list">
        {error && <p className="list-status">Не удалось загрузить рестораны. Обновите страницу.</p>}
        {!error && list === null && <p className="list-status">Загружаем рестораны…</p>}
        {list && !list.length && <p className="list-status">Пока нет зарегистрированных ресторанов.</p>}
        {list?.map((r, i) => <RestaurantRow key={r.id} restaurant={r} index={i} />)}
      </div>
    </>
  );
}

export function AdminRestaurantsPage() {
  return (
    <AdminLayout title="Рестораны">
      <RestaurantsContent />
    </AdminLayout>
  );
}
