import { paths } from "@/shared/routes";
import { AppLink } from "@/shared/ui/app-link";
import { Container } from "@/shared/ui/container";

/** Полоса «Постоянный партнёр?» со ссылками на вход и регистрацию ресторана. */
export function PartnerStrip() {
  return (
    <section className="partner-strip">
      <Container className="partner-strip-inner">
        <p className="partner-strip-text">
          <strong>Постоянный партнёр?</strong> Личный кабинет с вашими ценами и заказом блоками.
        </p>
        <div className="partner-strip-actions">
          <AppLink className="btn btn--gold" href={paths.partnerLogin}>
            Вход для ресторанов
          </AppLink>
          <AppLink className="btn btn--ghost-dark" href={paths.partnerRegister}>
            Стать партнёром
          </AppLink>
        </div>
      </Container>
    </section>
  );
}
