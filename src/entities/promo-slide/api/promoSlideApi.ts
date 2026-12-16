import { http } from "@/shared/api";
import type { PromoSlide } from "../model/promo-slide";

export const fetchPromoSlides = () => http.get<PromoSlide[]>("/api/promo-slides");
