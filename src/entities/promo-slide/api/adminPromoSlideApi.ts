import { adminApi } from "@/shared/api";
import type { AdminPromoSlide } from "../model/promo-slide";

const BASE = "/api/admin/promo-slides";

export const fetchAdminSlides = () => adminApi.get<AdminPromoSlide[]>(BASE);
export const createSlide = (image: File, title: string) => {
  const fd = new FormData();
  fd.append("image", image);
  if (title.trim()) fd.append("title", title.trim());
  return adminApi.post<AdminPromoSlide>(BASE, fd);
};
export const setSlideActive = (id: number, isActive: boolean) => {
  const fd = new FormData();
  fd.append("isActive", isActive ? "true" : "false");
  return adminApi.put<AdminPromoSlide>(`${BASE}/${id}`, fd);
};
export const replaceSlideImage = (id: number, image: File) => {
  const fd = new FormData();
  fd.append("image", image);
  return adminApi.put<AdminPromoSlide>(`${BASE}/${id}`, fd);
};
export const moveSlide = (id: number, direction: "up" | "down") => adminApi.patch<AdminPromoSlide[]>(`${BASE}/${id}/move`, { direction });
export const deleteSlide = (id: number) => adminApi.del(`${BASE}/${id}`);
