import { useCallback, useEffect, useRef, useState } from "react";
import { fetchPromoSlides, type PromoSlide } from "@/entities/promo-slide";
import { useReducedMotion } from "@/shared/lib/viewport";

const AUTOPLAY_MS = 3000;
const TEXT_FADE_MS = 180;

export function usePromoSlider() {
  const reduceMotion = useReducedMotion();
  const [slides, setSlides] = useState<PromoSlide[]>([]);
  const [current, setCurrent] = useState(0);
  /** Подпись меняется с небольшой задержкой (fade), а не вместе с картинкой. */
  const [captionIndex, setCaptionIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const timer = useRef<number>(0);

  useEffect(() => {
    // сеть/сервер недоступны — слайдер просто не показывается
    fetchPromoSlides()
      .then((data) => setSlides(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  const goTo = useCallback(
    (index: number) => setCurrent(() => (slides.length ? (index + slides.length) % slides.length : 0)),
    [slides.length],
  );

  const restartTimer = useCallback(() => {
    clearInterval(timer.current);
    if (slides.length > 1 && !reduceMotion) {
      timer.current = window.setInterval(() => setCurrent((c) => (c + 1) % slides.length), AUTOPLAY_MS);
    }
  }, [slides.length, reduceMotion]);

  useEffect(() => {
    restartTimer();
    const onVisibility = () => (document.hidden ? clearInterval(timer.current) : restartTimer());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer.current);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [restartTimer]);

  useEffect(() => {
    if (current === captionIndex) return;
    if (reduceMotion) {
      setCaptionIndex(current);
      return;
    }
    setFading(true);
    const t = setTimeout(() => {
      setCaptionIndex(current);
      setFading(false);
    }, TEXT_FADE_MS);
    return () => clearTimeout(t);
  }, [current, captionIndex, reduceMotion]);

  /** Переход по клику пользователя — сбрасывает таймер автопрокрутки. */
  const navigate = (index: number) => {
    goTo(index);
    restartTimer();
  };

  return {
    slides,
    current,
    caption: slides[captionIndex]?.title ?? "",
    fading,
    prev: () => navigate(current - 1),
    next: () => navigate(current + 1),
    goTo: navigate,
  };
}
