import { adminApi } from "@/shared/api";
import type { Restaurant, RestaurantChanges, RestaurantDetail } from "../model/restaurant";

export const fetchRestaurants = () => adminApi.get<Restaurant[]>("/api/admin/restaurants");
export const fetchRestaurant = (id: number) => adminApi.get<RestaurantDetail>(`/api/admin/restaurants/${id}`);
export const updateRestaurant = (id: number, changes: RestaurantChanges) => adminApi.patch(`/api/admin/restaurants/${id}`, changes);
export const deleteRestaurant = (id: number) => adminApi.del(`/api/admin/restaurants/${id}`);
export const resetRestaurantPrices = (id: number) => adminApi.post(`/api/admin/restaurants/${id}/reset-prices`);
/** Открывает администратору сессию «в кабинете ресторана». */
export const enterRestaurant = (id: number) => adminApi.post(`/api/admin/restaurants/${id}/enter`);
