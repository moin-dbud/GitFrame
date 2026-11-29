import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { scheduleAfterPaint } from '../utils/deferIdle';

gsap.registerPlugin(ScrollTrigger);

const ARCHIVE_LEDGER = [
  {
    index: '01',
    path: 'config.json',
    role: 'Profile Manifest',
    detail: 'Populated automatically by the Builder with your GitHub login, display name, tags, links, and portrait URL.',
  },
  {
    index: '02',
    path: 'scripts/fetch_stats.py',
    role: 'Telemetry Collector',
    detail: 'Queries GitHub GraphQL for repositories, stars, merged PRs, commits, streaks, and 52-week contribution data.',
  },
  {
    index: '03',
    path: 'scripts/render_svg.py',
    role: 'SMIL Vector Renderer',
    detail: 'Builds bento.svg with diagonal gradients, base64 portrait embedding, and native <animate> elements.',
  },
  {
    index: '04',
    path: 'scripts/generate_bento.py',
    role: 'README Orchestrator',
    detail: 'Rewrites content between <!--BENTO:START--> and <!--BENTO:END--> markers while leaving the rest of your README untouched.',
  },
  {
    index: '05',
    path: '.github/workflows/update-readme.yml',
    role: 'Daily Actions Cron',
    detail: 'Runs daily at 17 5 * * * UTC (plus manual dispatch) and commits only when bento.svg or README.md changes.',
  },
  {
    index: '06',
    path: 'SETUP.md',
    role: 'Repository Guide',
    detail: 'Documents workflow permissions, optional BENTO_TOKEN setup for private contributions, and photo fallback order.',
  },
];

export const EditorialSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    let ctx: gsap.Context | null = null;
    const cancel = scheduleAfterPaint(() => {
      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
      // Kinetic anchor heading reveal
      gsap.from('[data-ed-heading]', {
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

      // Anchor metadata
      gsap.from('[data-ed-meta]', {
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

      // Ledger rows stagger — left-to-right clip wipe
      gsap.from('[data-ledger-row]', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.5,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '[data-ledger-list]',
          start: 'top 80%',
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
      className="py-20 sm:py-28 border-b border-[#0E1015]/12 bg-white relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Anchor Block — dominant sticky column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0044FF] mb-6">
              04 // Archive Manifest
            </p>

            {/* Large masked heading */}
            <div className="overflow-hidden mb-1">
              <h2
                data-ed-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.4rem,6vw,5rem)] text-[#0E1015]"
              >
                Built to be
              </h2>
            </div>
            <div className="overflow-hidden mb-1">
              <h2
                data-ed-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.4rem,6vw,5rem)] text-[#0E1015]"
              >
                <span className="text-[#0044FF]">yours.</span>
              </h2>
            </div>
            <div className="overflow-hidden mb-6">
              <h2
                data-ed-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.4rem,6vw,5rem)] text-[#474C59] font-normal"
              >
                Self-hosted.
              </h2>
            </div>

            <p data-ed-meta className="text-sm sm:text-base text-[#474C59] leading-relaxed mb-8 max-w-sm">
              Every export is a transparent, inspectable repository bundle. Read the Python scripts, customize the SVG template, or fork the engine directly on GitHub.
            </p>
            <a
              data-ed-meta
              href="https://github.com/moin-dbud/GitFrame"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#0E1015] text-sm font-semibold text-white hover:bg-[#0044FF] transition-colors focus-ring"
            >
              <span>Inspect Source on GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            {/* Editorial cron telemetry */}
            <div data-ed-meta className="mt-10 pt-8 border-t border-[#0E1015]/10 space-y-1">
              <div className="font-display text-3xl font-bold tabular-nums text-[#0E1015]">
                17 5 * * *
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#474C59]">
                Daily UTC Actions Cron
              </div>
            </div>
          </div>

          {/* Integrated Hairline Ledger */}
          <div
            data-ledger-list
            className="lg:col-span-7 border-t border-[#0E1015]/15"
          >
            {ARCHIVE_LEDGER.map((item) => (
              <div
                key={item.index}
                data-ledger-row
                className="py-6 sm:py-7 border-b border-[#0E1015]/12 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline hover:bg-[#F4F3EE]/60 px-2 rounded-lg transition-colors group"
                style={{ clipPath: 'inset(0 0% 0 0)' }}
              >
                <div className="sm:col-span-5 flex items-baseline gap-4">
                  <span className="font-display text-2xl font-bold tabular-nums text-[#0E1015]/60 group-hover:text-[#0044FF] transition-colors leading-none">
                    {item.index}
                  </span>
                  <code className="font-mono text-xs sm:text-sm font-semibold text-[#0E1015] break-all">
                    {item.path}
                  </code>
                </div>
                <div className="sm:col-span-7">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#474C59] mb-1">
                    {item.role}
                  </div>
                  <p className="text-sm text-[#474C59] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
