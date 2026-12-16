import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAdminMeOrNull, loginAdmin } from "@/entities/admin-session";
import { adminPaths } from "@/shared/config/paths";

export function AdminLoginForm() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // если уже авторизован — сразу в панель
  useEffect(() => {
    fetchAdminMeOrNull().then((me) => me && navigate(adminPaths.products, { replace: true }));
  }, [navigate]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!password) return setError("Введите пароль.");
    setBusy(true);
    try {
      await loginAdmin(password);
      navigate(adminPaths.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось войти.");
      setBusy(false);
    }
  };

  return (
    <form className="login-form" noValidate onSubmit={submit}>
      <label className="field">
        <span className="field-label">Пароль</span>
        <span className="pw-wrap">
          <input
            ref={inputRef}
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            required
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="pw-toggle"
            aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
            aria-pressed={visible}
            onClick={() => {
              setVisible((v) => !v);
              inputRef.current?.focus();
            }}
          >
            {visible ? "Скрыть" : "Показать"}
          </button>
        </span>
      </label>
      <p className="form-error" hidden={!error}>
        {error}
      </p>
      <button type="submit" className="btn-primary" disabled={busy}>
        {busy ? "Входим…" : "Войти"}
      </button>
    </form>
  );
}
