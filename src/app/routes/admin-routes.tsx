import { createBrowserRouter, Navigate, type RouteObject } from "react-router-dom";
import { AdminLoginPage } from "@/pages/admin-login";
import { AdminOrdersPage } from "@/pages/admin-orders";
import { AdminProductsPage } from "@/pages/admin-products";
import { AdminPromoPage } from "@/pages/admin-promo";
import { AdminRestaurantPage } from "@/pages/admin-restaurant";
import { AdminRestaurantsPage } from "@/pages/admin-restaurants";
import { adminPaths } from "@/shared/routes";

export const adminRoutes: RouteObject[] = [
  { path: adminPaths.root, element: <Navigate to={adminPaths.products} replace /> },
  { path: adminPaths.login, element: <AdminLoginPage /> },
  { path: adminPaths.products, element: <AdminProductsPage /> },
  { path: adminPaths.orders, element: <AdminOrdersPage /> },
  { path: adminPaths.promo, element: <AdminPromoPage /> },
  { path: adminPaths.restaurants, element: <AdminRestaurantsPage /> },
  { path: `${adminPaths.restaurants}/:id`, element: <AdminRestaurantPage /> },
  { path: "*", element: <Navigate to={adminPaths.products} replace /> },
];

/** Роутер панели управления (отдельная точка входа admin.html, свои стили). */
export const createAdminRouter = () => createBrowserRouter(adminRoutes);
