import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";

type ScrollToFn = (target: string | number, opts?: { offset?: number; immediate?: boolean }) => void;

const LenisContext = createContext<ScrollToFn>(() => { });

export function useLenisScroll() {
  return useContext(LenisContext);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  const scrollTo = useCallback<ScrollToFn>((target, opts) => {
    lenisRef.current?.scrollTo(target as never, opts);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, duration: 1.4, smoothWheel: true });
    lenisRef.current = lenis;

    const rafId = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      lenis.scrollTo(0, { immediate: true });
    });

    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={scrollTo}>{children}</LenisContext.Provider>;
}
