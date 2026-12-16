import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/shared/lib/viewport";

interface Bubble {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  wobble: number;
  wobbleSpeed: number;
  alpha: number;
}

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

/** Лёгкая анимация пузырьков на canvas (без библиотек). Размер берёт у родителя (.hero). */
export function BubbleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !ctx || reduceMotion) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let bubbles: Bubble[] = [];
    let isVisible = true;
    let frame = 0;
    let resizeTimer = 0;

    const makeBubble = (startAtBottom: boolean): Bubble => {
      const r = rand(1.4, 5.5);
      return {
        x: rand(0, width),
        y: startAtBottom ? height + rand(0, 80) : rand(0, height),
        r,
        speed: rand(14, 34) * (1 / Math.max(r, 1.6)) + rand(6, 10),
        drift: rand(-10, 10),
        wobble: rand(0, Math.PI * 2),
        wobbleSpeed: rand(0.6, 1.6),
        alpha: rand(0.1, 0.34),
      };
    };

    const size = () => {
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.max(28, Math.round((width * height) / 26000)));
      bubbles = Array.from({ length: count }, () => makeBubble(false));
    };

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          b.wobble += b.wobbleSpeed * dt;
          b.y -= b.speed * dt;
          b.x += Math.sin(b.wobble) * 0.35 + b.drift * dt * 0.15;
          if (b.y < -10) {
            bubbles[i] = makeBubble(true);
            continue;
          }
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${b.alpha})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, Math.max(b.r * 0.28, 0.4), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${Math.min(b.alpha + 0.25, 0.55)})`;
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(size, 200);
    };

    size();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", onResize);
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => (isVisible = entry.isIntersecting))
      : null;
    observer?.observe(hero);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className="hero-bubbles" aria-hidden="true" />;
}
