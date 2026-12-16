interface SwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

/** Переключатель с подписью (.mrow-toggle / .mswitch). */
export function Switch({ label, checked, onChange, disabled }: SwitchProps) {
  return (
    <label className="mrow-toggle">
      <span className="mrow-toggle-label">{label}</span>
      <span className="mswitch">
        <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
        <span className="mswitch-track">
          <span className="mswitch-thumb" />
        </span>
      </span>
    </label>
  );
}
