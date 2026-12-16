import type { ReactNode } from "react";
import { Container } from "../container/Container";

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
}

/** Карточка формы на светлом фоне (вход и регистрация ресторана). */
export function AuthCard({ title, subtitle, children }: Props) {
  return (
    <section className="auth-page">
      <Container>
        <div className="auth-card">
          <h1>{title}</h1>
          <p className="auth-sub">{subtitle}</p>
          {children}
        </div>
      </Container>
    </section>
  );
}
