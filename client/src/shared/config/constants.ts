/** Минимальная сумма розничного заказа, сомони (то же значение проверяет сервер). */
export const MIN_ORDER_TOTAL = 400;

/** Максимальное количество одного товара в корзине. */
export const MAX_ITEM_QTY = 99;

export const CURRENCY = "сомони";

export const STORE_INFO = {
  name: "Royal Fish",
  domain: "royalfish.tj",
  hours: "09:00 — 21:00",
  hoursNote: "ежедневно",
  address: "Спартак, здание Пойтахт",
  city: "Душанбе",
  footerAddress: "ул. Мирзо Турсунзода, 49, Душанбе",
  mapUrl: "https://maps.app.goo.gl/3pp2c7kuTPhgQtFb8",
  developerUrl: "https://www.instagram.com/burhoniddin_mukhamedov/",
} as const;
