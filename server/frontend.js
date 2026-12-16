const express = require("express");
const fs = require("fs");
const path = require("path");

/* ============================================================
   Раздача фронтенда (React-сборка client/dist).

   Сайт и панель управления — две точки входа Vite:
     index.html — витрина, опт, кабинет ресторана, печать заказа;
     admin.html — всё под /admin.
   Маршруты внутри них обрабатывает React Router, поэтому Express
   на любой известный путь отдаёт нужный index/admin.html.

   Старые адреса (*.html до перехода на React) перенаправляются
   на новые — ссылки в закладках и сообщениях продолжают работать.
   ============================================================ */

const DIST = path.join(__dirname, "..", "client", "dist");
const PUBLIC = path.join(__dirname, "..", "public");

// пути React-приложения сайта (см. client/src/shared/config/paths.ts)
const SITE_ROUTES = new Set(["/", "/wholesale", "/partner/login", "/partner/register", "/portal", "/print-order"]);
const NOINDEX = {
  "/wholesale": "noindex, follow",
  "/partner/login": "noindex, follow",
  "/partner/register": "noindex, follow",
  "/portal": "noindex, nofollow",
  "/print-order": "noindex, nofollow",
};

// старый адрес → новый (query-строка сохраняется)
const LEGACY_REDIRECTS = {
  "/index.html": "/",
  "/wholesale.html": "/wholesale",
  "/partner-login.html": "/partner/login",
  "/partner-register.html": "/partner/register",
  "/portal.html": "/portal",
  "/print-order.html": "/print-order",
  "/admin/login.html": "/admin/login",
  "/admin/dashboard.html": "/admin/products",
  "/admin/orders.html": "/admin/orders",
  "/admin/wholesale-orders.html": "/admin/orders",
  "/admin/promo.html": "/admin/promo",
  "/admin/restaurants.html": "/admin/restaurants",
};

function queryOf(url) {
  const i = url.indexOf("?");
  return i === -1 ? "" : url.slice(i);
}

function legacyRedirects(req, res, next) {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  // карточка ресторана: restaurant.html?id=5 → /admin/restaurants/5
  if (req.path === "/admin/restaurant.html") {
    const id = Number(req.query.id);
    return res.redirect(301, id ? `/admin/restaurants/${id}` : "/admin/restaurants");
  }
  const target = LEGACY_REDIRECTS[req.path];
  if (target) return res.redirect(301, target + queryOf(req.originalUrl));
  next();
}

function hasBuild() {
  return fs.existsSync(path.join(DIST, "index.html"));
}

/** Подключает фронтенд к приложению. Вызывать после /api-маршрутов. */
function mountFrontend(app) {
  app.use(legacyRedirects);

  // хэшированные файлы сборки можно кэшировать надолго
  app.use(
    "/assets",
    express.static(path.join(DIST, "assets"), { index: false, maxAge: "1y", immutable: true, fallthrough: true })
  );
  app.use(express.static(DIST, { index: false }));
  // фото товаров, логотип, robots.txt, sitemap.xml (Vite копирует их и в сборку,
  // но при запуске без сборки они берутся прямо из public/)
  app.use(express.static(PUBLIC, { index: false }));

  app.get(/^\/admin(\/.*)?$/, (req, res) => {
    if (!hasBuild()) return noBuild(res);
    res.set("X-Robots-Tag", "noindex, nofollow");
    res.sendFile(path.join(DIST, "admin.html"));
  });

  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    if (req.path.startsWith("/api/")) return res.status(404).json({ error: "Не найдено." });
    if (!hasBuild()) return noBuild(res);
    const p = req.path.length > 1 ? req.path.replace(/\/+$/, "") : req.path;
    if (NOINDEX[p]) res.set("X-Robots-Tag", NOINDEX[p]);
    // неизвестный адрес: React покажет «Страница не найдена», статус — честный 404
    res.status(SITE_ROUTES.has(p) ? 200 : 404).sendFile(path.join(DIST, "index.html"));
  });
}

function noBuild(res) {
  res
    .status(503)
    .type("text/plain; charset=utf-8")
    .send("Фронтенд не собран. Выполните в корне проекта: npm run build");
}

module.exports = { mountFrontend };
