import type { ReactNode } from "react";
import { Container } from "@/shared/ui/container";
import { WaveDivider } from "@/shared/ui/wave-divider";
import { BubbleCanvas } from "./BubbleCanvas";

interface HomeHeroProps {
  /** Баннер над заголовком (промо-слайдер). */
  banner?: ReactNode;
}

export function HomeHero({ banner }: HomeHeroProps) {
  return (
    <section className="hero" id="top">
      <BubbleCanvas />
      <div className="hero-glow" aria-hidden="true" />

      <Container className="promo-banner-wrap">{banner}</Container>

      <Container className="hero-inner">
        <p className="eyebrow eyebrow--light">Royal&nbsp;Fish · Душанбе</p>
        <h1 className="hero-title">
          Охлаждённая рыба
          <br />и морские деликатесы
        </h1>
        <p className="hero-sub">Первый магазин морепродуктов в Душанбе</p>
      </Container>

      <WaveDivider fill="var(--paper)" />
    </section>
  );
}
