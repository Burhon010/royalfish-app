import type { InputHTMLAttributes, ReactNode } from "react";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  /** Пометка «обязательно» (*) или «необяз.». */
  hint?: "required" | "optional" | "optional-short";
  size?: "md" | "sm";
  /** Произвольное содержимое вместо стандартного <input>. */
  children?: ReactNode;
}

export function FieldLabel({ label, hint }: Pick<FieldProps, "label" | "hint">) {
  return (
    <span>
      {label}
      {hint === "required" && (
        <>
          {" "}
          <b className="req">*</b>
        </>
      )}
      {hint === "optional" && (
        <>
          {" "}
          <em>(необязательно)</em>
        </>
      )}
      {hint === "optional-short" && (
        <>
          {" "}
          <em>(необяз.)</em>
        </>
      )}
    </span>
  );
}

export function Field({ label, hint, size = "md", children, className = "", ...inputProps }: FieldProps) {
  return (
    <label className={`field${size === "sm" ? " field--sm" : ""} ${className}`.trim()}>
      <FieldLabel label={label} hint={hint} />
      {children ?? <input {...inputProps} />}
    </label>
  );
}
