import { adminPaths, paths } from "@/shared/config/paths";
import { createApiClient } from "./http";

/** Запросы кабинета ресторана: при 401 — на страницу входа ресторанов. */
export const partnerApi = createApiClient({
  onUnauthorized: () => window.location.assign(paths.partnerLogin),
});

/** Запросы панели управления: при 401 — на вход для сотрудников. */
export const adminApi = createApiClient({
  onUnauthorized: () => window.location.assign(adminPaths.login),
});
