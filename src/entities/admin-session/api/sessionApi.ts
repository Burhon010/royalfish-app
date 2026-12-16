import { adminApi, http } from "@/shared/api";

export interface AdminUser {
  username: string;
}

/** Текущий администратор; null — не вошли. */
export const fetchAdminMeOrNull = () => http.get<AdminUser>("/api/auth/me").catch(() => null);

export const loginAdmin = (password: string) =>
  http.post("/api/auth/login", { password }).catch((e: Error) => {
    throw new Error(e.message === "Ошибка сети" ? "Не удалось войти." : e.message);
  });

export const logoutAdmin = () => fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });

export const changeAdminPassword = (currentPassword: string, newPassword: string) =>
  adminApi.post<{ username?: string }>("/api/auth/change-password", { currentPassword, newPassword });
