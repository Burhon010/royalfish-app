import type { ReactNode } from "react";
import { AppLink } from "@/shared/ui/app-link";
import { Container } from "@/shared/ui/container";
import { WaveDivider } from "@/shared/ui/wave-divider";

interface PageHeroProps {
  back: { href: string; label: string };
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
}

/** Упрощённый hero внутренних страниц — без пузырьков и промо-слайдера. */
export function PageHero({ back, eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="hero wholesale-hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <Container className="hero-inner">
        <AppLink href={back.href} className="hero-back-link">
          &larr; {back.label}
        </AppLink>
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1 className="hero-title">{title}</h1>
        <p className="hero-sub">{subtitle}</p>
      </Container>
      <WaveDivider fill="var(--paper)" />
    </section>
  );
}
