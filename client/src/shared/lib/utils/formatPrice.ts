import { CURRENCY } from "@/shared/config/constants";

/** 120 → "120", 99.5 → "99,50" */
export function formatPrice(n: number | string): string {
  const num = Number(n);
  if (Number.isInteger(num)) return String(num);
  return num.toFixed(2).replace(".", ",");
}

/** 120 → "120 сомони" */
export function formatMoney(n: number | string): string {
  return `${formatPrice(n)} ${CURRENCY}`;
}

/** С разделением разрядов: 12500.5 → "12 500,50" (кабинет, админка). */
export function formatAmount(n: number | string | null | undefined): string {
  return formatPrice(Number(n ?? 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export const round2 = (n: number) => Math.round(n * 100) / 100;
