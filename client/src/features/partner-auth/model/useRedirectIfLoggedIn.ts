import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchMeOrNull, logoutPartner } from "@/entities/partner";
import { paths } from "@/shared/config/paths";

/** Уже вошли — сразу в кабинет (забытую сессию «зайти как ресторан» из админки закрываем). */
export function useRedirectIfLoggedIn() {
  const navigate = useNavigate();
  useEffect(() => {
    fetchMeOrNull().then((me) => {
      if (!me) return;
      if (me.impersonated) logoutPartner();
      else navigate(paths.portal, { replace: true });
    });
  }, [navigate]);
}
