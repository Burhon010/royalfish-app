export type { PromoSlide, AdminPromoSlide } from "./model/promo-slide";
export { fetchPromoSlides } from "./api/promoSlideApi";
export {
  fetchAdminSlides,
  createSlide,
  setSlideActive,
  replaceSlideImage,
  moveSlide,
  deleteSlide,
} from "./api/adminPromoSlideApi";
