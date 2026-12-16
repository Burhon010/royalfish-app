import { useEffect, useState, type ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ChangePasswordModal } from "@/features/change-password";
import { fetchAdminMeOrNull, logoutAdmin } from "@/entities/admin-session";
import logoUrl from "@/shared/assets/logos/logo-circle-480.png";
import { adminPaths, paths } from "@/shared/config/paths";
import { useDocumentTitle } from "@/shared/lib/hooks";
import { ToastProvider, useToastState } from "@/shared/lib/toast";
import { Toast } from "@/shared/ui";
import { usePendingRestaurants } from "../model/usePendingRestaurants";

const NAV = [
  { to: adminPaths.products, label: "Товары" },
  { to: adminPaths.orders, label: "Заказы" },
  { to: adminPaths.restaurants, label: "Рестораны", badge: true },
  { to: adminPaths.promo, label: "Реклама" },
];

interface Props {
  title: string;
  children: ReactNode;
}

function AdminToast() {
  return <Toast toast={useToastState()} className="toast" />;
}

function Shell({ title, children }: Props) {
  useDocumentTitle(`${title} — панель управления Royal Fish`);
  const navigate = useNavigate();
  const [user, setUser] = useState<string | null>(null);
  const [pwOpen, setPwOpen] = useState(false);
  const pending = usePendingRestaurants(user !== null);

  // проверка входа: без сессии — на страницу входа
  useEffect(() => {
    fetchAdminMeOrNull().then((me) => (me ? setUser(me.username) : navigate(adminPaths.login, { replace: true })));
  }, [navigate]);

  const logout = async () => {
    await logoutAdmin();
    navigate(adminPaths.login);
  };

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-inner">
          <a href={paths.home} className="admin-brand">
            <img src={logoUrl} alt="Royal Fish" width={40} height={40} />
            <span>
              Royal Fish <em>· панель управления</em>
            </span>
          </a>
          <div className="admin-header-actions">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `link-btn${isActive ? " is-active" : ""}`}
                title={item.badge && pending ? `Новых заявок от ресторанов: ${pending}` : undefined}
              >
                {item.label}
                {item.badge && pending > 0 && (
                  <>
                    {" "}
                    <span className="nav-badge">{pending}</span>
                  </>
                )}
              </NavLink>
            ))}
            <span className="admin-user">{user}</span>
            <button className="link-btn" type="button" onClick={() => setPwOpen(true)}>
              Сменить пароль
            </button>
            <button className="btn-outline" type="button" onClick={logout}>
              Выйти
            </button>
          </div>
        </div>
      </header>
      {/* контент показываем только после проверки сессии */}
      <main className="admin-main">
        {user !== null && children}
      </main>
      <ChangePasswordModal open={pwOpen} onClose={() => setPwOpen(false)} onChanged={(u) => u && setUser(u)} />
    </>
  );
}

/** Каркас страниц панели управления: шапка, навигация, проверка входа, уведомления. */
export function AdminLayout(props: Props) {
  return (
    <ToastProvider>
      <Shell {...props} />
    </ToastProvider>
  );
}

/** Место для уведомлений внутри страницы (как в старой админке — под панелью инструментов). */
export { AdminToast };
