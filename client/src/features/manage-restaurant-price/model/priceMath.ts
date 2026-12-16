import { defaultBlockPrice, defaultUnits, type RestaurantPrice } from "@/entities/restaurant-price";
import { round2 } from "@/shared/lib/utils";

/** Цена блока по умолчанию, пересчитанная на партию ресторана. */
export function defaultBlockFor(p: RestaurantPrice, units: number): number {
  const du = defaultUnits(p);
  return units === du ? defaultBlockPrice(p) : round2((defaultBlockPrice(p) / du) * units);
}

/** Введённая партия; пусто/неверно — стандартная. */
export function parseUnits(raw: string, p: RestaurantPrice): number {
  const q = Number(raw);
  return Number.isInteger(q) && q >= 1 ? q : defaultUnits(p);
}
