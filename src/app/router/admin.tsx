import { createBrowserRouter } from "react-router-dom";
import { adminRoutes } from "./admin-routes";

/** Панель управления (отдельная точка входа admin.html, свои стили). */
export const createAdminRouter = () => createBrowserRouter(adminRoutes);
