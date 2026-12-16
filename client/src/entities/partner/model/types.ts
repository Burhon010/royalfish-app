import type { Id } from "@/shared/types/common";

export type AccountStatus = "pending" | "approved" | "rejected" | "blocked";

export const ACCOUNT_STATUS: Record<AccountStatus, string> = {
  pending: "Ожидает одобрения",
  approved: "Одобрен",
  rejected: "Отклонён",
  blocked: "Заблокирован",
};

/** Профиль ресторана (GET /api/partners/me). */
export interface PartnerProfile {
  id: Id;
  name: string;
  phone: string;
  address: string;
  status: AccountStatus;
  priceGroup: string | null;
  createdAt: string;
  /** Владелец зашёл в кабинет ресторана из админки. */
  impersonated: boolean;
}

export interface RegisterPayload {
  name: string;
  phone: string;
  address: string;
  password: string;
  passwordConfirm: string;
  website: string;
}
