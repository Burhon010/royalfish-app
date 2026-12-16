import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { PageHero } from "@/widgets/page-hero";
import { paths } from "@/shared/routes";
import { useDocumentTitle, useRobots } from "@/shared/lib/document";
import { AuthCard } from "@/shared/ui/auth-card";
import { PartnerLoginForm } from "./PartnerLoginForm";

export function PartnerLoginPage() {
  useDocumentTitle("Вход для ресторанов — Royal Fish");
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
            Вход для
            <br />
            ресторанов
          </>
        }
        subtitle="Войдите по названию ресторана и паролю, чтобы открыть личный оптовый кабинет."
      />
      <main id="main">
        <AuthCard title="Вход для ресторанов" subtitle="Введите название ресторана так, как оно указано при регистрации.">
          <PartnerLoginForm />
        </AuthCard>
      </main>
      <Footer variant="inner" partnerLabel="Вход для ресторанов" />
    </>
  );
}
