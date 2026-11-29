/**
 * Defers non-critical below-the-fold ScrollTrigger setup until after the
 * initial paint/idle window so it does not compete with LCP or cause
 * synchronous forced reflow during mount.
 */
export function scheduleAfterPaint(fn: () => void): () => void {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(fn, { timeout: 120 });
    return () => window.cancelIdleCallback(id);
  }
  const timer = setTimeout(fn, 60);
  return () => clearTimeout(timer);
}
