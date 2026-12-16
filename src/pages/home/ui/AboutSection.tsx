import { Container } from "@/shared/ui/container";
import { WaveDivider } from "@/shared/ui/wave-divider";

const POINTS = ["Только охлаждённая продукция", "Широкий выбор морепродуктов", "Контроль качества на каждом этапе"];

export function AboutSection() {
  return (
    <section className="about" id="about">
      <WaveDivider position="top" fill="var(--ocean-dark)" />

      <Container className="about-inner">
        <div className="about-media">
          <img
            src="https://images.unsplash.com/photo-1554071407-1fb7259a9118?auto=format&fit=crop&w=1000&q=70"
            alt="Свежий улов на льду"
            loading="lazy"
            width={1000}
            height={1150}
          />
        </div>
        <div className="about-copy">
          <p className="eyebrow eyebrow--light">О магазине</p>
          <h2 className="about-title">Royal Fish</h2>
          <p className="about-text">
            Royal&nbsp;Fish — первый магазин морепродуктов в Душанбе. Мы предлагаем охлаждённую рыбу и морские
            деликатесы высокого качества.
          </p>
          <ul className="about-points">
            {POINTS.map((point) => (
              <li key={point}>
                <span className="point-dot" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
