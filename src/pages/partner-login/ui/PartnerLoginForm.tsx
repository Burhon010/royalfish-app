import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { loginPartner } from "@/entities/partner";
import { paths } from "@/shared/routes";
import { AppLink } from "@/shared/ui/app-link";
import { Button } from "@/shared/ui/button";
import { Field, FieldLabel } from "@/shared/ui/field";
import { PasswordInput } from "@/shared/ui/password-field";
import { useRedirectIfLoggedIn } from "../model/useRedirectIfLoggedIn";

export function PartnerLoginForm() {
  useRedirectIfLoggedIn();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !password) return setError("Введите название ресторана и пароль.");
    setBusy(true);
    try {
      await loginPartner(name.trim(), password);
      navigate(paths.portal);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось войти.");
      setBusy(false);
    }
  };

  return (
    <>
      <form className="pform" noValidate onSubmit={submit}>
        <Field label="Название ресторана" type="text" maxLength={100} autoComplete="username" required value={name} onChange={(e) => setName(e.target.value)} />
        <label className="field">
          <FieldLabel label="Пароль" />
          <PasswordInput maxLength={100} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <p className="pform-msg is-error" hidden={!error}>
          {error}
        </p>
        <Button type="submit" disabled={busy}>
          {busy ? "Входим…" : "Войти"}
        </Button>
      </form>
      <p className="auth-alt">
        Ещё не партнёр? <AppLink href={paths.partnerRegister}>Зарегистрироваться</AppLink>
      </p>
    </>
  );
}
