import type { ReactNode } from "react";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { PageHero } from "@/widgets/page-hero";
import { paths } from "@/shared/config/paths";
import { Container } from "@/shared/ui";

interface Props {
  heroTitle: ReactNode;
  heroSubtitle: string;
  cardTitle: string;
  cardSubtitle: string;
  children: ReactNode;
}

/** Каркас страниц входа и регистрации ресторана. */
export function AuthLayout({ heroTitle, heroSubtitle, cardTitle, cardSubtitle, children }: Props) {
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header variant="inner" partnerLink={{ href: paths.partnerLogin, label: "Вход для ресторанов" }} />
      <PageHero back={{ href: paths.wholesale, label: "Для ресторанов" }} eyebrow="Royal Fish · Партнёрам" title={heroTitle} subtitle={heroSubtitle} />
      <main id="main">
        <section className="auth-page">
          <Container>
            <div className="auth-card">
              <h1>{cardTitle}</h1>
              <p className="auth-sub">{cardSubtitle}</p>
              {children}
            </div>
          </Container>
        </section>
      </main>
      <Footer variant="inner" partnerLabel="Вход для ресторанов" />
    </>
  );
}
