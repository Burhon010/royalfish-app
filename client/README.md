# Royal Fish — фронтенд на React (Feature-Sliced Design)

Vite + React 19 + TypeScript. Бэкенд — Express в корне репозитория (`server/`), он же раздаёт собранный фронтенд.

## Две точки входа

| Файл | Что внутри | Стили |
|---|---|---|
| `index.html` → `src/app/main.tsx` | витрина `/`, опт `/wholesale`, вход и регистрация ресторана `/partner/*`, кабинет `/portal`, печать `/print-order` | `app/styles/index.css` + `partner.css` |
| `admin.html` → `src/app/admin-main.tsx` | панель управления `/admin/*` | `app/styles/admin.css` |

Бандлы раздельные: посетители сайта не скачивают код админки.

## Разработка

```bash
npm run dev          # в корне: Express (API) на :3000
npm run dev:client   # в корне: Vite на :5173 (проксирует /api на :3000)
```

## Сборка и деплой

```bash
npm run build        # в корне: ставит зависимости client/ и собирает client/dist
npm start            # Express отдаёт client/dist + API
```

- **Vercel**: `vercel.json` уже настроен — `buildCommand: npm run build`, `outputDirectory: client/dist`,
  SPA-переписывания и 301-редиректы со старых адресов (`wholesale.html` → `/wholesale` и т.д.).
- **Render / VPS**: команда сборки должна включать `npm run build` (например, `npm install && npm run build`).

Фото товаров, логотип, `robots.txt`, `sitemap.xml` лежат в корневом `public/` — Vite копирует их в сборку.

## Слои

Импорт только из слоёв **ниже**: `app → pages → widgets → features → entities → shared`.
Каждый слайс наружу отдаёт только свой `index.ts`.

| Слой | Что лежит |
|---|---|
| `app` | точки входа, роутеры, провайдеры, глобальные стили |
| `pages` | страницы-маршруты: `home`, `wholesale`, `partner-login`, `partner-register`, `portal`, `print-order`, `not-found`, `admin-*` |
| `widgets` | крупные блоки: шапка, hero, каталоги, корзины, кабинет, каркас админки, списки заказов… |
| `features` | действия: поиск, фильтр, «в корзину», оформление заказов, вход, смена пароля, форма товара, цены ресторана… |
| `entities` | сущности и их API: товар (розница/опт/кабинет/админка), категория, корзина, заказы, ресторан, промо-слайд… |
| `shared` | UI-кит, хуки, утилиты, конфиг маршрутов, http-клиенты (`partnerApi`, `adminApi`), ассеты |
