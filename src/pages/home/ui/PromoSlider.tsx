import { Fragment } from "react";
import { optimizeCloudinaryUrl } from "@/shared/lib/images";
import { usePromoSlider } from "../model/usePromoSlider";

/* Две пары стрелок: поверх фото (устройства с мышью, по наведению)
   и снаружи слева/справа (тач-устройства, видны всегда) — см. CSS. */
const ARROW_PLACEMENTS = ["overlay", "outside"] as const;

export function PromoSlider() {
  const { slides, current, caption, fading, prev, next, goTo } = usePromoSlider();

  if (!slides.length) return null; // нет слайдов — блок не показываем

  const showArrows = slides.length > 1;

  return (
    <div className="promo-slider" aria-roledescription="карусель" aria-label="Акции и новости">
      <div className="promo-slider-frame">
        <div className="promo-slider-media">
          <div className="promo-slider-track">
            {slides.map((slide, i) => (
              <div key={slide.id} className={`promo-slide${i === current ? " is-active" : ""}`}>
                <img
                  src={optimizeCloudinaryUrl(slide.image, 1200)}
                  srcSet={`${optimizeCloudinaryUrl(slide.image, 800)} 800w, ${optimizeCloudinaryUrl(slide.image, 1200)} 1200w`}
                  sizes="(max-width: 900px) 100vw, 860px"
                  alt={slide.title || "Реклама"}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {ARROW_PLACEMENTS.map((place) => (
          <Fragment key={place}>
            <button
              type="button"
              className={`promo-arrow promo-arrow--prev promo-arrow--${place}`}
              aria-label="Предыдущий слайд"
              hidden={!showArrows}
              onClick={prev}
            >
              &#8249;
            </button>
            <button
              type="button"
              className={`promo-arrow promo-arrow--next promo-arrow--${place}`}
              aria-label="Следующий слайд"
              hidden={!showArrows}
              onClick={next}
            >
              &#8250;
            </button>
          </Fragment>
        ))}
      </div>

      <div className={`promo-slide-info${fading ? " is-fading" : ""}${caption ? "" : " promo-slide-info--no-text"}`}>
        <p className="promo-slide-text">{caption}</p>
      </div>

      <div className="promo-slider-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`promo-dot${i === current ? " is-active" : ""}`}
            aria-label={`Слайд ${i + 1}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
