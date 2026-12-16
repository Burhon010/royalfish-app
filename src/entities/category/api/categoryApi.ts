import { adminApi, http } from "@/shared/api";
import type { Category } from "../model/category";

/** При ошибке — пустой список: каталог работает и без фильтров. */
export const fetchCategories = () => http.get<Category[]>("/api/categories").catch(() => [] as Category[]);

export const createCategory = (name: string) => adminApi.post("/api/admin/categories", { name });
export const deleteCategory = (slug: string) => adminApi.del(`/api/admin/categories/${encodeURIComponent(slug)}`);
