import { useRef } from "react";
import { Icon } from "@/shared/ui/icon";

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  /** Без обёртки .catalog-controls (когда рядом стоят ещё фильтры). */
  bare?: boolean;
}

export function ProductSearch({ value, onChange, bare }: ProductSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const box = (
      <div className="search-box">
        <Icon name="search" className="search-icon" />
        <input
          ref={inputRef}
          type="search"
          className="search-input"
          placeholder="Найти товар, например «лосось»"
          aria-label="Поиск товаров по названию"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          className="search-clear"
          aria-label="Очистить поиск"
          hidden={!value}
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
        >
          &times;
        </button>
      </div>
  );
  return bare ? box : <div className="catalog-controls">{box}</div>;
}
