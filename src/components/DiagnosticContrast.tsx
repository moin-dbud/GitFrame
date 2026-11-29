import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, CheckCircle2, Lock, ServerCrash, ShieldCheck } from 'lucide-react';
import { scheduleAfterPaint } from '../utils/deferIdle';

gsap.registerPlugin(ScrollTrigger);

export const DiagnosticContrast: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    let ctx: gsap.Context | null = null;
    const cancel = scheduleAfterPaint(() => {
      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
      // Section label reveal
      gsap.from('[data-dc-label]', {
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

      // Kinetic masked headline — identical pattern to hero
      gsap.from('[data-dc-heading]', {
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

      // 4th col metadata
      gsap.from('[data-dc-meta]', {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Fragile card: horizontal clip-path wipe
      gsap.from('[data-dc-fragile]', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '[data-dc-cards]',
          start: 'top 80%',
          once: true,
        },
      });

      // Self-hosted card: horizontal clip-path wipe, delayed
      gsap.from('[data-dc-selfhosted]', {
        clipPath: 'inset(0 0 0 100%)',
        duration: 0.85,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '[data-dc-cards]',
          start: 'top 80%',
          once: true,
        },
      });

      // Status line draw
      gsap.from('[data-dc-status-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'scaleX,transformOrigin',
        scrollTrigger: {
          trigger: '[data-dc-cards]',
          start: 'top 75%',
          once: true,
        },
      });
      }, sectionRef);
    });

    return () => { cancel(); ctx?.revert(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 border-b border-[#0E1015]/12 bg-[#F4F3EE] relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative">
        <div className="swiss-grid-lines absolute inset-y-0 inset-x-4 sm:inset-x-8 pointer-events-none" aria-hidden="true" />

        {/* Editorial 4-col header — exact hero pattern */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-8 pb-14 border-b border-[#0E1015]/10">
          {/* Cols 1–3: Monumental masked display heading */}
          <div className="lg:col-span-3">
            <div data-dc-label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0044FF] mb-5">
              01 // Diagnostic Contrast
            </div>
            <div className="overflow-hidden">
              <h2
                data-dc-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                External
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-dc-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                badge servers{' '}
                <span className="text-[#E11D48]">fail.</span>
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-dc-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                Yours{' '}
                <span className="text-[#0044FF]">doesn't.</span>
              </h2>
            </div>
          </div>

          {/* Col 4: Distributed editorial metadata */}
          <div className="lg:col-span-1 flex flex-col justify-end gap-4 lg:pl-6 lg:border-l lg:border-[#0E1015]/10">
            <div data-dc-meta className="flex items-center gap-2" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
              <span className="w-2 h-2 rounded-full bg-[#0044FF]" />
              <span className="w-2 h-2 rounded-full border border-[#0E1015]/40" />
            </div>
            <div data-dc-meta className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1015] tabular-nums">
                0 servers
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#474C59]">
                External Dependency
              </div>
            </div>
            <p data-dc-meta className="text-xs sm:text-sm text-[#474C59] leading-relaxed">
              Why self-hosted SVG generation outperforms third-party hosted endpoints.
            </p>
          </div>
        </div>

        {/* Contrast Cards — asymmetric editorial layout */}
        <div
          data-dc-cards
          className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 pt-12"
        >
          {/* Fragile Column */}
          <article
            data-dc-fragile
            className="rounded-3xl border border-[#E11D48]/20 bg-[#EAE8E0] p-7 sm:p-9 flex flex-col justify-between"
            style={{ clipPath: 'inset(0 0% 0 0)' }}
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-[#0E1015]/10">
                <div className="flex items-center gap-2.5">
                  <ServerCrash className="w-5 h-5 text-[#E11D48]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#0E1015]">
                    Third-Party Hosted Badges
                  </h3>
                </div>
                <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#E11D48]/12 text-[#9F1239] font-semibold">
                  FRAGILE
                </span>
              </div>

              <ul className="space-y-5 text-sm sm:text-base text-[#474C59]">
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Shared public endpoints hit GitHub API rate limits and render broken image icons in your README.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    External hosts can go offline, change pricing, or inject unwanted tracking parameters.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Zero visibility into how your stats are fetched or how the SVG markup is generated.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#0E1015]/10 overflow-hidden">
              <div
                data-dc-status-line
                className="font-mono text-xs text-[#E11D48] flex items-center gap-3"
              >
                <span className="block h-px w-8 bg-[#E11D48]" />
                STATUS: EXTERNAL_DEPENDENCY // UNRELIABLE
              </div>
            </div>
          </article>

          {/* Self-Hosted Column */}
          <article
            data-dc-selfhosted
            className="rounded-3xl border border-[#0044FF]/30 bg-white p-7 sm:p-9 flex flex-col justify-between shadow-[0_24px_60px_rgba(14,16,21,0.08)]"
            style={{ clipPath: 'inset(0 0% 0 0)' }}
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-[#0E1015]/10">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#0044FF]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#0E1015]">
                    GitFrame Self-Hosted
                  </h3>
                </div>
                <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#0044FF] text-white font-semibold">
                  OWNED BY YOU
                </span>
              </div>

              <ul className="space-y-5 text-sm sm:text-base text-[#0E1015]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Generates a static <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#EAE8E0] text-[#0E1015]">bento.svg</code> committed directly to your profile repository.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Uses native SVG/SMIL animations (<code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#EAE8E0] text-[#0E1015]">&lt;animate&gt;</code>) compatible with GitHub&apos;s markdown sanitizer.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-4 h-4 text-[#059669] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Runs inside your own GitHub Actions workflow using <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#EAE8E0] text-[#0E1015]">GITHUB_TOKEN</code> or optional <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#EAE8E0] text-[#0E1015]">BENTO_TOKEN</code>.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#0E1015]/10 overflow-hidden">
              <div
                data-dc-status-line
                className="font-mono text-xs text-[#059669] font-semibold flex items-center gap-3"
              >
                <span className="block h-px w-8 bg-[#059669]" />
                STATUS: ZERO_EXTERNAL_SERVERS // FULL_SOURCE
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
