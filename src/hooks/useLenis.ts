import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
/**
 * useLenis — creates a single Lenis smooth-scroll instance and integrates it
 * tightly with GSAP's ticker and ScrollTrigger.
 *
 * Rules:
 *  - Skipped entirely on `prefers-reduced-motion` (falls back to native scroll).
 *  - Lenis's RAF is driven by GSAP's ticker so there is exactly one rAF loop.
 *  - ScrollTrigger.update() is called on every Lenis scroll event.
 *  - The instance is exposed via the returned ref so callsites can call
 *    lenis.scrollTo(0, { immediate: true }) for instant route resets.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    let disposed = false;
    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;
    let gsapInstance: typeof import('gsap')['default'] | null = null;

    Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: LenisConstructor }, { default: gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsapInstance = gsap;
        gsap.registerPlugin(ScrollTrigger);
        lenis = new LenisConstructor({
          smoothWheel: true,
          touchMultiplier: 1.0,
          duration: 1.1,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          prevent: (node: HTMLElement) => node.tagName === 'TEXTAREA' || node.tagName === 'INPUT',
        });

        lenisRef.current = lenis;
        onTick = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);
        lenis.on('scroll', ScrollTrigger.update);
      }
    );

    return () => {
      disposed = true;
      if (onTick) gsapInstance?.ticker.remove(onTick);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
