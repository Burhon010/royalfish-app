import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { registerPartner, type RegisterPayload } from "@/entities/partner";
import { paths } from "@/shared/routes";
import { AppLink } from "@/shared/ui/app-link";
import { Button } from "@/shared/ui/button";
import { Field, FieldLabel } from "@/shared/ui/field";
import { PasswordInput } from "@/shared/ui/password-field";

const EMPTY: RegisterPayload = { name: "", phone: "", address: "", password: "", passwordConfirm: "", website: "" };

export function PartnerRegisterForm() {
  const navigate = useNavigate();
  const [v, setV] = useState(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const bind = (key: keyof RegisterPayload) => ({
    value: v[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setV((s) => ({ ...s, [key]: e.target.value })),
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload = { ...v, name: v.name.trim(), phone: v.phone.trim(), address: v.address.trim() };
    if (!payload.name || !payload.phone || !payload.address || !payload.password) return setError("Заполните все поля.");
    if (payload.password.length < 8) return setError("Пароль должен быть не короче 8 символов.");
    if (payload.password !== payload.passwordConfirm) return setError("Пароли не совпадают.");
    setBusy(true);
    try {
      await registerPartner(payload);
      navigate(paths.portal);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось зарегистрироваться.");
      setBusy(false);
    }
  };

  return (
    <>
      <form className="pform" noValidate onSubmit={submit}>
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="regWebsite">Сайт компании</label>
          <input type="text" id="regWebsite" tabIndex={-1} autoComplete="off" {...bind("website")} />
        </div>
        <Field label="Название ресторана / кафе" hint="required" type="text" maxLength={100} autoComplete="organization" required {...bind("name")} />
        <Field label="Телефон" hint="required" type="tel" maxLength={40} autoComplete="tel" placeholder="+992 __ ___ __ __" required {...bind("phone")} />
        <Field label="Адрес" hint="required" type="text" maxLength={300} autoComplete="street-address" placeholder="улица, дом" required {...bind("address")} />
        <label className="field">
          <span>
            Пароль <b className="req">*</b> <em>(минимум 8 символов)</em>
          </span>
          <PasswordInput maxLength={100} autoComplete="new-password" required {...bind("password")} />
        </label>
        <label className="field">
          <FieldLabel label="Подтверждение пароля" hint="required" />
          <PasswordInput maxLength={100} autoComplete="new-password" required {...bind("passwordConfirm")} />
        </label>
        <p className="pform-msg is-error" hidden={!error}>
          {error}
        </p>
        <Button type="submit" disabled={busy}>
          {busy ? "Отправляем…" : "Отправить заявку"}
        </Button>
      </form>
      <p className="auth-alt">
        Уже зарегистрированы? <AppLink href={paths.partnerLogin}>Войти</AppLink>
      </p>
    </>
  );
}
