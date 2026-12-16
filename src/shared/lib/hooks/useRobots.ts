import { useEffect } from "react";

/** <meta name="robots"> для страницы (опт, кабинет, админка — не индексируются). */
export function useRobots(content: string) {
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    const prev = meta.content;
    meta.content = content;
    return () => {
      if (created) meta!.remove();
      else meta!.content = prev;
    };
  }, [content]);
}
