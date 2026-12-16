import { useRef, useState, type InputHTMLAttributes } from "react";

/** Поле пароля с кнопкой «Показать / Скрыть». */
export function PasswordInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  return (
    <span className="pw-field">
      <input ref={ref} type={visible ? "text" : "password"} {...props} />
      <button
        type="button"
        className="pw-toggle-btn"
        onClick={() => {
          setVisible((v) => !v);
          ref.current?.focus();
        }}
      >
        {visible ? "Скрыть" : "Показать"}
      </button>
    </span>
  );
}
