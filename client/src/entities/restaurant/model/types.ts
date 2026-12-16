import type { AccountStatus } from "@/entities/partner";
import type { RestaurantPrice } from "@/entities/restaurant-price";
import type { Id } from "@/shared/types/common";

export const RESTAURANT_STATUS: Record<AccountStatus, string> = {
  pending: "На рассмотрении",
  approved: "Одобрен",
  rejected: "Отклонён",
  blocked: "Заблокирован",
};

export interface Restaurant {
  id: Id;
  name: string;
  phone: string;
  address: string;
  status: AccountStatus;
  priceGroupId: Id | null;
  priceGroupName: string | null;
  ordersCount: number;
  createdAt: string;
}

export interface RestaurantDetail extends Restaurant {
  /** Сохранённый пароль (если ресторан зарегистрирован после появления этой функции). */
  password: string | null;
  prices: RestaurantPrice[];
}

export interface RestaurantChanges {
  name?: string;
  phone?: string;
  address?: string;
  status?: AccountStatus;
  newPassword?: string;
}
