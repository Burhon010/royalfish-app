import { useEffect, useState } from "react";

/** Состояние, сохраняемое в localStorage. `validate` отбрасывает испорченные данные. */
export function useLocalStorageState<T>(key: string, fallback: T, validate: (raw: unknown) => T) {
  const [value, setValue] = useState<T>(() => read(key, fallback, validate));

  // смена ключа (например, другой ресторан) — перечитываем
  useEffect(() => setValue(read(key, fallback, validate)), [key]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* localStorage недоступен — просто не сохраняем */
    }
  }, [key, value]);

  return [value, setValue] as const;
}

function read<T>(key: string, fallback: T, validate: (raw: unknown) => T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? validate(JSON.parse(raw)) : fallback;
  } catch {
    return fallback;
  }
}
