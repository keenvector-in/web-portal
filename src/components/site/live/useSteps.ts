import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

export const useMedia = (query: string) =>
  useSyncExternalStore((cb) => { const m = window.matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); }, () => window.matchMedia(query).matches);

/** True while the element is well inside the window and the tab is open. */
export function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    let seen = false;
    const f = () => setOn(seen && !document.hidden);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; f(); }, { rootMargin: "-20% 0px" });
    io.observe(ref.current);
    document.addEventListener("visibilitychange", f);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", f); };
  }, []);
  return [ref, on] as const;
}

/**
 * Walks through a short demo: step i lasts ms[i], then the next one. Runs only on screen, and with
 * reduced motion it rests on the last step, which always shows the finished result.
 * `onEnd` replaces the default of starting again.
 */
export function useSteps<T extends Element = HTMLDivElement>(ms: readonly number[], { paused, onEnd }: { paused?: boolean; onEnd?: () => void } = {}) {
  const [ref, on] = useOnScreen<T>();
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const [step, setStep] = useState(0);
  const end = useRef(onEnd);
  useEffect(() => { end.current = onEnd; });
  const run = on && !paused && !still;
  useEffect(() => {
    if (!run) return;
    const t = setTimeout(() => {
      if (step < ms.length - 1) return setStep(step + 1);
      setStep(0);
      end.current?.();
    }, ms[step]);
    return () => clearTimeout(t);
  }, [run, step, ms]);
  return { ref, step: still ? ms.length - 1 : step, setStep: useCallback((n: number) => setStep(n), []), still };
}
