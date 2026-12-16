import type { PartnerProfile } from "@/entities/partner";
import { logoutPartner } from "@/entities/partner";
import logoUrl from "@/shared/assets/logos/logo-circle-480.png";
import { adminPaths, paths } from "@/shared/config/paths";
import { AppLink } from "@/shared/ui";

/** Шапка кабинета + полоса «режим администратора». */
export function PortalHeader({ profile }: { profile: PartnerProfile | null }) {
  const impersonated = !!profile?.impersonated;

  const logout = async () => {
    await logoutPartner();
    // из режима администратора выходим только из кабинета ресторана — сессия админа остаётся
    window.location.href = impersonated && profile ? adminPaths.restaurant(profile.id) : paths.wholesale;
  };

  return (
    <>
      <header className="portal-header">
        <div className="portal-header-inner">
          <AppLink href={paths.wholesale} className="portal-brand">
            <img src={logoUrl} alt="Royal Fish" width={40} height={40} />
            <span>Royal Fish</span>
          </AppLink>
          <AppLink href={paths.home} className="portal-home">
            &larr; На главную
          </AppLink>
          {profile && (
            <div className="portal-hello">
              Ресторан: <strong>{profile.name}</strong>
            </div>
          )}
          <button type="button" className="portal-logout" onClick={logout}>
            {impersonated ? "Выйти из кабинета" : "Выйти"}
          </button>
        </div>
      </header>
      {impersonated && profile && (
        <div className="portal-adminbar">
          <span>
            Режим администратора: вы в кабинете ресторана <strong>{profile.name}</strong>
          </span>
          <a className="portal-adminbar-link" href={adminPaths.restaurant(profile.id)}>
            &larr; Вернуться в админку
          </a>
        </div>
      )}
    </>
  );
}
