import { adminApi } from "@/shared/api";
import type { RestaurantPrice } from "../model/price";

export interface RestaurantPriceUpdate {
  price: number | null;
  discountPercent: number;
  minQty: number | null;
}

export const updateRestaurantPrice = (restaurantId: number, productId: number, body: RestaurantPriceUpdate) =>
  adminApi.put(`/api/admin/restaurants/${restaurantId}/prices/${productId}`, body);



/** Таблица цен ресторана (из карточки ресторана в админке). */
export const fetchRestaurantPrices = async (restaurantId: number) =>
  (await adminApi.get<{ prices: RestaurantPrice[] }>(`/api/admin/restaurants/${restaurantId}`)).prices;
