# Royal Fish — фронтенд на React (Feature-Sliced Design)

Vite + React 19 + TypeScript. Исходники — в `src/`, бэкенд — Express в `server/`, он же раздаёт собранный фронтенд из `dist/`.

## Две точки входа

| HTML | Точка входа | Что внутри | Стили |
|---|---|---|---|
| `index.html` | `src/app/entrypoint/site.tsx` | витрина `/`, опт `/wholesale`, вход и регистрация ресторана `/partner/*`, кабинет `/portal`, печать `/print-order` | `app/styles/index.css` + `partner.css` |
| `admin.html` | `src/app/entrypoint/admin.tsx` | панель управления `/admin/*` | `app/styles/admin.css` |

Бандлы раздельные: посетители сайта не скачивают код админки.

## Разработка

```bash
npm install
npm run dev          # Express (API) на :3000
npm run dev:client   # Vite на :5173 (проксирует /api на :3000)
```

## Сборка и деплой

```bash
npm run build        # проверка типов + сборка в dist/
npm start            # Express отдаёт dist/ + API
```

- **Vercel**: `vercel.json` уже настроен — `buildCommand: npm run build`, `outputDirectory: dist`,
  SPA-переписывания и 301-редиректы со старых адресов (`wholesale.html` → `/wholesale` и т.д.).
- **Render / VPS**: команда сборки — `npm install --include=dev && npm run build` (Vite и TypeScript — devDependencies).

Фото товаров, логотип, `robots.txt`, `sitemap.xml` лежат в `public/` — Vite копирует их в сборку.

## Архитектура — Feature-Sliced Design 2.1

Импорт только из слоёв **ниже**: `app → pages → widgets → features → entities → shared`.
Слайс наружу отдаёт только свой `index.ts`; внутри слайса — относительные импорты.
Проверка: `npm run lint:fsd` (Steiger, конфиг `steiger.config.mjs`).

**Pages first.** Всё, что нужно одной странице, лежит в самой странице (`pages/home/ui`, `pages/home/model`…).
В `widgets`, `features`, `entities` выносится только то, что используют несколько страниц.

```
src/
├── app/
│   ├── entrypoint/   site.tsx, admin.tsx — createRoot и подключение стилей
│   ├── routes/       site-routes.tsx, admin-routes.tsx, RouterProvider.tsx, ScrollToTop.tsx
│   └── styles/       index.css, variables.css, fonts.css, animations.css, partner.css, admin.css
├── pages/            home, wholesale, partner-login, partner-register, portal, print-order,
│                     not-found, admin-login, admin-products, admin-orders, admin-restaurants,
│                     admin-restaurant, admin-promo   (каждая: ui/ model/ api/ lib/ + index.ts)
├── widgets/          header, footer, page-hero, contact-info, admin-layout
├── features/         search-products, filter-by-category, enter-restaurant
├── entities/         cart, category, order, partner, restaurant, wholesale-order,
│                     admin-product, admin-session, promo-slide
└── shared/
    ├── api/          http-клиент, partnerApi / adminApi, общие типы (Id, LoadStatus)
    ├── routes/       пути сайта и админки
    ├── config/       константы магазина, навигация
    ├── lib/          format, images, search, viewport, document, timing, storage, toast
    │                 (у каждой библиотеки свой index.ts и README.md)
    └── ui/           button, container, field, icon, logo, modal, admin-modal, toast, …
                      (у каждого компонента свой index.ts: `@/shared/ui/button`)
```

Связи между сущностями — только через `@x`: например, `entities/order` берёт тип
корзины из `@/entities/cart/@x/order`, `entities/restaurant` — статус из `@/entities/partner/@x/restaurant`.
