/** Маршруты сайта (точка входа index.html). */
export const paths = {
  home: "/",
  wholesale: "/wholesale",
  partnerLogin: "/partner/login",
  partnerRegister: "/partner/register",
  portal: "/portal",
  printOrder: "/print-order",
  notFound: "*",
} as const;

/** Маршруты админки (отдельная точка входа admin.html, всё под /admin). */
export const adminPaths = {
  root: "/admin",
  login: "/admin/login",
  products: "/admin/products",
  orders: "/admin/orders",
  promo: "/admin/promo",
  restaurants: "/admin/restaurants",
  restaurant: (id: number | string) => `/admin/restaurants/${id}`,
} as const;

/** Ссылка на печать оптового заказа из админки. */
export const printOrderUrl = (id: number, mode?: "print" | "warehouse") =>
  `${paths.printOrder}?id=${id}&src=admin${mode ? `&mode=${mode}` : ""}`;

/** Вход в кабинет ресторана из админки. */
export const portalAsAdminUrl = (restaurantId: number) => `${paths.portal}?admin=${restaurantId}`;
