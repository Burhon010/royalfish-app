import { useEffect, useRef, useState } from "react";

/** Отслеживает, виден ли элемент во вьюпорте. */
export function useIntersectionObserver<T extends Element>(options?: IntersectionObserverInit) {
  const ref = useRef<T>(null);
  const [isIntersecting, setIntersecting] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setIntersecting(entry.isIntersecting), options);
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, isIntersecting };
}
