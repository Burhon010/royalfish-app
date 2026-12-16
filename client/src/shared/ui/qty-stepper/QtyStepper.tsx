interface QtyStepperProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  size?: "md" | "sm";
  /** Кратко подсветить значение (попытка добавить 0 штук). */
  flash?: boolean;
  hidden?: boolean;
}

export function QtyStepper({ value, onDecrement, onIncrement, size = "md", flash, hidden }: QtyStepperProps) {
  return (
    <div className={`qty-stepper${size === "sm" ? " qty-stepper--sm" : ""}`} hidden={hidden}>
      <button type="button" className="qty-btn" onClick={onDecrement} aria-label="Уменьшить количество">
        &minus;
      </button>
      <span className={`qty-value${flash ? " is-empty-flash" : ""}`}>{value}</span>
      <button type="button" className="qty-btn" onClick={onIncrement} aria-label="Увеличить количество">
        +
      </button>
    </div>
  );
}
