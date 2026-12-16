import { http } from "@/shared/api";
import type { PromoSlide } from "../model/types";

export const fetchPromoSlides = () => http.get<PromoSlide[]>("/api/promo-slides");
