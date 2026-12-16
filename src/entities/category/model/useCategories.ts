import { useEffect, useState } from "react";
import { fetchCategories } from "../api/categoryApi";
import type { Category } from "./category";

export function useCategories(): Category[] | null {
  const [categories, setCategories] = useState<Category[] | null>(null);
  useEffect(() => {
    let alive = true;
    fetchCategories().then((c) => alive && setCategories(Array.isArray(c) ? c : []));
    return () => {
      alive = false;
    };
  }, []);
  return categories;
}
