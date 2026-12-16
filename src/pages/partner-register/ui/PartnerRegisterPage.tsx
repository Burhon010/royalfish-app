import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { PageHero } from "@/widgets/page-hero";
import { paths } from "@/shared/routes";
import { useDocumentTitle, useRobots } from "@/shared/lib/document";
import { AuthCard } from "@/shared/ui/auth-card";
import { PartnerRegisterForm } from "./PartnerRegisterForm";

export function PartnerRegisterPage() {
  useDocumentTitle("Регистрация ресторана — Royal Fish");
  useRobots("noindex, follow");
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header variant="inner" partnerLink={{ href: paths.partnerLogin, label: "Вход для ресторанов" }} />
      <PageHero
        back={{ href: paths.wholesale, label: "Для ресторанов" }}
        eyebrow="Royal Fish · Партнёрам"
        title={
          <>
            Регистрация
            <br />
            ресторана
          </>
        }
        subtitle="Заполните данные — после проверки администратор откроет доступ к оптовому кабинету."
      />
      <main id="main">
        <AuthCard
          title="Стать партнёром"
          subtitle="После регистрации аккаунт получит статус «Ожидает одобрения». Доступ к ценам и заказам откроется после проверки."
        >
          <PartnerRegisterForm />
        </AuthCard>
      </main>
      <Footer variant="inner" partnerLabel="Вход для ресторанов" />
    </>
  );
}
