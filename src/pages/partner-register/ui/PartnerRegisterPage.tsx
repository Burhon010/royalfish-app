import { AuthLayout } from "@/widgets/auth-card";
import { PartnerRegisterForm } from "@/features/partner-auth";
import { useDocumentTitle, useRobots } from "@/shared/lib/hooks";

export function PartnerRegisterPage() {
  useDocumentTitle("Регистрация ресторана — Royal Fish");
  useRobots("noindex, follow");
  return (
    <AuthLayout
      heroTitle={
        <>
          Регистрация
          <br />
          ресторана
        </>
      }
      heroSubtitle="Заполните данные — после проверки администратор откроет доступ к оптовому кабинету."
      cardTitle="Стать партнёром"
      cardSubtitle="После регистрации аккаунт получит статус «Ожидает одобрения». Доступ к ценам и заказам откроется после проверки."
    >
      <PartnerRegisterForm />
    </AuthLayout>
  );
}
