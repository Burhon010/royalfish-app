import { useEffect, useState } from "react";
import type { LoadStatus } from "@/shared/api";
import { fetchWholesaleProducts } from "../api/wholesaleProductApi";
import { isOrderable, type WholesaleProduct } from "./wholesale-product";

export function useWholesaleProducts() {
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [products, setProducts] = useState<WholesaleProduct[]>([]);

  useEffect(() => {
    fetchWholesaleProducts()
      .then((list) => {
        setProducts(list);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  /** Только товары, которые можно заказать (для корзины). */
  const orderableById = new Map(products.filter(isOrderable).map((p) => [p.id, p]));
  return { status, products, orderableById };
}
