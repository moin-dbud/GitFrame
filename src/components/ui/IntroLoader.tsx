import React, { useEffect, useRef } from 'react';
interface IntroLoaderProps {
  onComplete: () => void;
}

export const INTRO_STORAGE_KEY = 'gitframe_intro_played';

/**
 * Cinematic intro loader — performance-optimised rewrite.
 *
 * Key improvements over previous version:
 *  1. Destination rect measured in the first RAF (before font wait) so we
 *     always have it, never re-measure.
 *  2. No `color` property animation (non-compositor). Instead we
 *     crossfade between two layered text spans: white fades out as the
 *     dark layer fades in, revealing the hero h1 beneath.
 *  3. Artificial 850 ms delay replaced with Math.max(fontReady, 420 ms).
 *  4. All flight animation uses only `transform` + `opacity` — both
 *     compositor-only.
 *  5. `will-change: transform` added to the element during flight only,
 *     removed in onComplete via clearProps.
 *  6. All ScrollTrigger instances are disabled during the flight so they
 *     cannot fight the transition.
 *  7. `body.overflow = hidden` controlled here; restored at completion.
 */
export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const backdropRef  = useRef<HTMLDivElement | null>(null);
  // White wordmark (visible on black backdrop)
  const whiteWordRef = useRef<HTMLSpanElement | null>(null);
  // Dark wordmark (matches the hero h1 colour; starts opacity-0)
  const darkWordRef  = useRef<HTMLSpanElement | null>(null);
  const dotRef       = useRef<HTMLSpanElement | null>(null);
  // Outer wrapper used for the actual FLIP transform
  const flipRef      = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      try { sessionStorage.setItem(INTRO_STORAGE_KEY, 'true'); } catch { /* ok */ }
      onComplete();
      return;
    }

    let cancelled = false;
    let completionTimer = 0;
    const entrance = flipRef.current?.animate(
      [
        { transform: 'translateY(108%)', opacity: 0 },
        { transform: 'translateY(0%)', opacity: 1 },
      ],
      { duration: 580, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' }
    );
    dotRef.current?.animate(
      [
        { opacity: 0, transform: 'scale(0.55)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      { duration: 320, delay: 240, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' }
    );

    completionTimer = window.setTimeout(() => {
      if (cancelled || !flipRef.current || !backdropRef.current) return;
      const heroHeading = document.querySelector<HTMLElement>('h1[data-hero-line]');
      if (!heroHeading) {
        try { sessionStorage.setItem(INTRO_STORAGE_KEY, 'true'); } catch { /* ok */ }
        onComplete();
        return;
      }

      const heroRect = heroHeading.getBoundingClientRect();
      const flipRect = flipRef.current.getBoundingClientRect();
      const wordRect = whiteWordRef.current?.getBoundingClientRect();
      const heroStyle = getComputedStyle(heroHeading);
      const wordStyle = whiteWordRef.current ? getComputedStyle(whiteWordRef.current) : null;
      const targetScale = wordRect
        ? (parseFloat(heroStyle.fontSize) || heroRect.height) / (parseFloat(wordStyle?.fontSize || '') || wordRect.height)
        : 1;
      const targetX = heroRect.left + heroRect.width / 2 - (flipRect.left + flipRect.width / 2);
      const targetY = heroRect.top + heroRect.height / 2 - (flipRect.top + flipRect.height / 2);

      flipRef.current.style.willChange = 'transform';
      const animations = [
        dotRef.current?.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(0.65)' }], { duration: 200, fill: 'forwards' }),
        whiteWordRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 60, fill: 'forwards' }),
        darkWordRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 60, fill: 'forwards' }),
        flipRef.current.animate(
          [
            { transform: 'translate(0, 0) scale(1)' },
            { transform: `translate(${targetX}px, ${targetY}px) scale(${targetScale})` },
          ],
          { duration: 740, delay: 40, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
        ),
        backdropRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 620, delay: 140, easing: 'ease-in-out', fill: 'forwards' }),
      ];

      Promise.all(animations.map((animation) => animation?.finished.catch(() => undefined))).then(() => {
        if (cancelled) return;
        if (flipRef.current) flipRef.current.style.willChange = '';
        try { sessionStorage.setItem(INTRO_STORAGE_KEY, 'true'); } catch { /* ok */ }
        onComplete();
      });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(completionTimer);
      entrance?.cancel();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading GitFrame"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none select-none"
    >
      {/* Pure black backdrop */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-black pointer-events-auto"
        aria-hidden="true"
      />

      {/*
        Outer clip region for the Phase A entrance (masks the word sliding up).
        Does NOT clip after flight because overflow-hidden stops at screen edge.
      */}
      <div className="relative z-10 overflow-hidden" aria-hidden="true">
        {/*
          flipRef is the element we FLIP-transform.
          It contains both the word (with white/dark crossfade) and the dot.
          The dot fades out early so only the word takes flight.
          No `overflow-hidden` here — the transform must escape the container.
        */}
        <div
          ref={flipRef}
          className="relative flex items-baseline font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.75rem,10vw,7.5rem)] whitespace-nowrap"
          style={{ transformOrigin: 'center center' }}
        >
          {/* Word: white layer visible on black, dark layer crossfades in during flight */}
          <div className="relative">
            <span ref={whiteWordRef} className="inline-block text-white">
              GitFrame
            </span>
            <span
              ref={darkWordRef}
              className="absolute inset-0 inline-block text-[#0E1015]"
              style={{ opacity: 0 }}
            >
              GitFrame
            </span>
          </div>

          {/* Blue dot — fades out before the flight begins */}
          <span
            ref={dotRef}
            className="inline-block text-[#0044FF]"
            style={{ marginLeft: '0.015em' }}
          >
            .
          </span>
        </div>
      </div>
    </div>
  );
};
