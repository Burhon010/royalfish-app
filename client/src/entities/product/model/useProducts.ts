import { useEffect, useSyncExternalStore } from "react";
import type { LoadStatus } from "@/shared/types/common";
import { fetchProducts } from "../api/productApi";
import type { Product } from "./types";

/* Каталог грузится один раз и разделяется между всеми, кто его читает
   (сетка товаров, корзина). Простое хранилище без сторонних библиотек. */
interface ProductsState {
  status: LoadStatus;
  products: Product[];
  byId: Map<number, Product>;
}

let state: ProductsState = { status: "idle", products: [], byId: new Map() };
const listeners = new Set<() => void>();

function setState(next: ProductsState) {
  state = next;
  listeners.forEach((l) => l());
}

function load() {
  if (state.status !== "idle") return;
  setState({ ...state, status: "loading" });
  fetchProducts()
    .then((products) =>
      setState({ status: "success", products, byId: new Map(products.map((p) => [p.id, p])) }),
    )
    .catch(() => setState({ ...state, status: "error" }));
}

export function useProducts(): ProductsState {
  const snapshot = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
  useEffect(load, []);
  return snapshot;
}
