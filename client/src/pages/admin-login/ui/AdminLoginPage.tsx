import { AdminLoginForm } from "@/features/admin-login";
import logoUrl from "@/shared/assets/logos/logo-circle-480.png";
import { paths } from "@/shared/config/paths";
import { useBodyClass, useDocumentTitle } from "@/shared/lib/hooks";

export function AdminLoginPage() {
  useDocumentTitle("Вход в панель управления — Royal Fish");
  useBodyClass("login-page", true);
  return (
    <main className="login-card">
      <img className="login-logo" src={logoUrl} alt="Royal Fish" width={72} height={72} />
      <h1 className="login-title">Панель управления</h1>
      <p className="login-sub">Royal&nbsp;Fish · вход только для администратора</p>
      <AdminLoginForm />
      <a className="back-link" href={paths.home}>
        ← Вернуться на сайт
      </a>
    </main>
  );
}
