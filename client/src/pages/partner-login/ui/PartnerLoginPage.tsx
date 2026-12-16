import { AuthLayout } from "@/widgets/auth-card";
import { PartnerLoginForm } from "@/features/partner-auth";
import { useDocumentTitle, useRobots } from "@/shared/lib/hooks";

export function PartnerLoginPage() {
  useDocumentTitle("Вход для ресторанов — Royal Fish");
  useRobots("noindex, follow");
  return (
    <AuthLayout
      heroTitle={
        <>
          Вход для
          <br />
          ресторанов
        </>
      }
      heroSubtitle="Войдите по названию ресторана и паролю, чтобы открыть личный оптовый кабинет."
      cardTitle="Вход для ресторанов"
      cardSubtitle="Введите название ресторана так, как оно указано при регистрации."
    >
      <PartnerLoginForm />
    </AuthLayout>
  );
}
