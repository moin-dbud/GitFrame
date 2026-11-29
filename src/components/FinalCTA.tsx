import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BookOpen, Terminal } from 'lucide-react';
import { scheduleAfterPaint } from '../utils/deferIdle';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTAProps {
  onNavigate?: (route: 'home' | 'builder' | 'docs') => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    let ctx: gsap.Context | null = null;
    const cancel = scheduleAfterPaint(() => {
      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
      gsap.from('[data-cta-label]', {
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-cta-heading]', {
        yPercent: 110,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-cta-meta]', {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
      }, sectionRef);
    });

    return () => { cancel(); ctx?.revert(); };
  }, []);

  const handleRoute = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: 'builder' | 'docs'
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0E1015] text-white overflow-hidden border-b border-white/10"
    >
      <div className="studio-dot-grid absolute inset-0 opacity-35 pointer-events-none" aria-hidden="true" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-20 sm:py-28 relative z-10">
        {/* Top 4-column editorial split — mirroring Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-end pb-14 border-b border-white/12">
          <div className="lg:col-span-3">
            <div data-cta-label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8] mb-5">
              05 // Ready to Deploy
            </div>
            <div className="overflow-hidden">
              <h2
                data-cta-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8.5vw,7rem)] text-white"
              >
                Make your
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-cta-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8.5vw,7rem)] text-white"
              >
                README{' '}
                <span className="text-[#0044FF]">worth</span>
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-cta-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8.5vw,7rem)] text-white"
              >
                visiting.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-1 flex flex-col justify-end gap-4 lg:pl-6 lg:border-l lg:border-white/12">
            <div data-cta-meta className="flex items-center gap-2" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span className="w-2 h-2 rounded-full bg-[#0044FF]" />
              <span className="w-2 h-2 rounded-full border border-white/40" />
            </div>
            <div data-cta-meta className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                &lt; 2 min
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                Setup to First Commit
              </div>
            </div>
            <p data-cta-meta className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Configure in the live Builder, verify real GitHub metrics, and download{' '}
              <code className="font-mono text-xs text-white bg-white/10 px-1.5 py-0.5 rounded">
                gitframe-profile.zip
              </code>
              .
            </p>
          </div>
        </div>

        {/* Bottom Action Bar — mirroring Hero's anchored pill CTAs */}
        <div
          data-cta-meta
          className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#builder"
              onClick={(e) => handleRoute(e, 'builder')}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-full bg-[#0044FF] text-white font-bold text-sm sm:text-base shadow-[0_14px_36px_rgba(0,68,255,0.45)] hover:bg-[#0036CC] hover:-translate-y-0.5 transition-all focus-ring cursor-pointer"
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
              <span>Open Builder</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#docs"
              onClick={(e) => handleRoute(e, 'docs')}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-full bg-white text-[#0E1015] font-semibold text-sm sm:text-base hover:bg-[#EAE8E0] hover:-translate-y-0.5 transition-all focus-ring cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#0044FF]" aria-hidden="true" />
              <span>Read Setup Guide</span>
            </a>
          </div>

          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
            OPEN SOURCE // MIT // CLIENT-SIDE EXPORT
          </div>
        </div>
      </div>
    </section>
  );
};
