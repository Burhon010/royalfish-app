import { http, partnerApi } from "@/shared/api";
import type { PartnerProfile, RegisterPayload } from "../model/partner";

/** Текущий профиль; null — не вошли (без перенаправления). */
export const fetchMeOrNull = () => http.get<PartnerProfile>("/api/partners/me").catch(() => null);

/** Текущий профиль; при 401 — перенаправление на вход. */
export const fetchMe = () => partnerApi.get<PartnerProfile>("/api/partners/me");

export const loginPartner = (name: string, password: string) =>
  http.post("/api/partners/login", { name, password }).catch((e: Error) => {
    throw new Error(e.message === "Ошибка сети" ? "Не удалось войти." : e.message);
  });

export const registerPartner = (payload: RegisterPayload) => http.post("/api/partners/register", payload);

export const logoutPartner = () => fetch("/api/partners/logout", { method: "POST", credentials: "same-origin" });
