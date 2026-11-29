import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Calendar, Flame, Globe, Star, User, Users } from 'lucide-react';
import { scheduleAfterPaint } from '../utils/deferIdle';

gsap.registerPlugin(ScrollTrigger);

interface ModulePin {
  id: string;
  number: string;
  label: string;
  source: string;
  detail: string;
}

const MODULES: ModulePin[] = [
  {
    id: 'greeting',
    number: '01',
    label: 'Identity & Greeting Tile',
    source: 'config.json → display_name, tags',
    detail:
      'Displays your full name headline, tagline, and developer role pills with a subtle indigo gradient surface.',
  },
  {
    id: 'portrait',
    number: '02',
    label: 'Base64 Portrait Frame',
    source: 'photo_url (with assets/photo.* fallback)',
    detail:
      'At build time, GitHub Actions downloads your portrait and embeds it as base64 inside bento.svg so it never breaks at view time.',
  },
  {
    id: 'socials',
    number: '03',
    label: 'X, LinkedIn & Website Tiles',
    source: 'config.json → links.twitter, linkedin, website',
    detail:
      'Cleanly formats your handles and personal domain. Normalizes URLs automatically in the Builder.',
  },
  {
    id: 'stats',
    number: '04',
    label: 'Stars, PRs, Commits & Streaks',
    source: 'GitHub REST / GraphQL Telemetry',
    detail:
      'Aggregates public repository stars, merged pull requests, commit counts, followers, longest streak, and active streak.',
  },
  {
    id: 'heatmap',
    number: '05',
    label: '52-Week Contribution Graph',
    source: 'github-contributions-api / GraphQL',
    detail:
      'Renders a 52-week × 7-day activity matrix with SMIL column-by-column sweep animation on GitHub README load.',
  },
];

export const FrameAnatomy: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('greeting');
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const active = MODULES.find((m) => m.id === selectedId) ?? MODULES[0];
  const isSelected = (id: string) => selectedId === id;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    let ctx: gsap.Context | null = null;
    const cancel = scheduleAfterPaint(() => {
      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
      // Section label
      gsap.from('[data-anat-label]', {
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

      // Kinetic masked headline
      gsap.from('[data-anat-heading]', {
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
      gsap.from('[data-anat-meta]', {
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

      // Blueprint frame reveal — vertical clip-path
      gsap.from('[data-anat-blueprint]', {
        clipPath: 'inset(100% 0 0 0)',
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '[data-anat-grid]',
          start: 'top 80%',
          once: true,
        },
      });

      // Inspector panel
      gsap.from('[data-anat-inspector]', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.75,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '[data-anat-grid]',
          start: 'top 78%',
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
            <div data-anat-label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0044FF] mb-5">
              03 // Anatomy of the Frame
            </div>
            <div className="overflow-hidden">
              <h2
                data-anat-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                Every tile,
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-anat-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                backed by{' '}
                <span className="text-[#0044FF]">real</span>
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-anat-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                GitHub data.
              </h2>
            </div>
          </div>

          {/* Col 4: Editorial metadata */}
          <div className="lg:col-span-1 flex flex-col justify-end gap-4 lg:pl-6 lg:border-l lg:border-[#0E1015]/10">
            <div data-anat-meta className="flex items-center gap-2" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#0E1015]" />
              <span className="w-2 h-2 rounded-full bg-[#0044FF]" />
              <span className="w-2 h-2 rounded-full border border-[#0E1015]/40" />
            </div>
            <div data-anat-meta className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1015] tabular-nums">
                5 modules
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#474C59]">
                Blueprint Anatomy
              </div>
            </div>
            <p data-anat-meta className="text-xs sm:text-sm text-[#474C59] leading-relaxed">
              Select any module in the blueprint below to inspect its data source and rendering behavior.
            </p>
          </div>
        </div>

        {/* Interactive Blueprint */}
        <div
          data-anat-grid
          className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-12"
        >
          {/* Obsidian Blueprint Frame */}
          <div
            data-anat-blueprint
            className="lg:col-span-7 rounded-3xl border border-[#0E1015]/15 bg-[#0E1015] p-4 sm:p-6 shadow-[0_28px_70px_rgba(14,16,21,0.16)] relative overflow-hidden"
            style={{ clipPath: 'inset(0 0% 0 0)' }}
          >
            <div className="studio-dot-grid absolute inset-0 opacity-25 pointer-events-none" aria-hidden="true" />

            {/* Blueprint top bar */}
            <div className="relative z-10 flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] text-white/60">
                <span className="w-2 h-2 rounded-full bg-[#059669]" />
                <span>BENTO.SVG // MODULE MAP</span>
              </div>
              <span className="font-mono text-[10px] text-white/40">840 × 520</span>
            </div>

            <div className="relative z-10 grid grid-cols-12 gap-3">
              {/* 01 Greeting */}
              <button
                type="button"
                onClick={() => setSelectedId('greeting')}
                className={`col-span-12 sm:col-span-5 text-left rounded-2xl border p-4 transition-all focus-ring cursor-pointer group ${
                  isSelected('greeting')
                    ? 'border-[#0044FF] bg-[#1E1B4B]/70 ring-2 ring-[#0044FF]/40'
                    : 'border-white/10 bg-[#151821] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${isSelected('greeting') ? 'text-[#0044FF]' : 'text-white/20 group-hover:text-white/40'} transition-colors`}>01</span>
                  <User className="w-4 h-4 text-indigo-300" aria-hidden="true" />
                </div>
                <div className="font-display font-bold text-sm text-white">Hey I&apos;m Developer</div>
                <div className="text-xs text-white/60 mt-1 font-mono">Greeting & Role Tags</div>
              </button>

              {/* 02 Portrait */}
              <button
                type="button"
                onClick={() => setSelectedId('portrait')}
                className={`col-span-6 sm:col-span-4 text-left rounded-2xl border p-4 transition-all focus-ring cursor-pointer group ${
                  isSelected('portrait')
                    ? 'border-[#0044FF] bg-[#1F2433] ring-2 ring-[#0044FF]/40'
                    : 'border-white/10 bg-[#151821] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${isSelected('portrait') ? 'text-[#0044FF]' : 'text-white/20 group-hover:text-white/40'} transition-colors`}>02</span>
                  <span className="font-mono text-[10px] text-white/55">BASE64</span>
                </div>
                <div className="font-display font-bold text-sm text-white">Portrait</div>
                <div className="text-xs text-white/60 mt-1 font-mono">Embedded Avatar</div>
              </button>

              {/* 03 Socials */}
              <button
                type="button"
                onClick={() => setSelectedId('socials')}
                className={`col-span-6 sm:col-span-3 text-left rounded-2xl border p-4 transition-all focus-ring cursor-pointer group ${
                  isSelected('socials')
                    ? 'border-[#0044FF] bg-[#1F2433] ring-2 ring-[#0044FF]/40'
                    : 'border-white/10 bg-[#151821] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${isSelected('socials') ? 'text-[#0044FF]' : 'text-white/20 group-hover:text-white/40'} transition-colors`}>03</span>
                  <Globe className="w-4 h-4 text-sky-300" aria-hidden="true" />
                </div>
                <div className="font-display font-bold text-sm text-white">Links</div>
                <div className="text-xs text-white/60 mt-1 font-mono">X / IN / Web</div>
              </button>

              {/* 04 Stats Cluster */}
              <button
                type="button"
                onClick={() => setSelectedId('stats')}
                className={`col-span-12 text-left rounded-2xl border p-4 transition-all focus-ring cursor-pointer group ${
                  isSelected('stats')
                    ? 'border-[#0044FF] bg-[#1F2433] ring-2 ring-[#0044FF]/40'
                    : 'border-white/10 bg-[#151821] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${isSelected('stats') ? 'text-[#0044FF]' : 'text-white/20 group-hover:text-white/40'} transition-colors`}>04</span>
                  <div className="flex items-center gap-3 text-xs text-white/65">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" /> Stars
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" /> Followers
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" /> Streak
                    </span>
                  </div>
                </div>
                <div className="font-mono text-xs text-white/60 mb-2">TELEMETRY CLUSTER</div>
                <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                  <div className="rounded-lg bg-[#0E1015] border border-white/10 p-2.5 text-white">Stars & Repos</div>
                  <div className="rounded-lg bg-[#0E1015] border border-white/10 p-2.5 text-white">PRs & Commits</div>
                  <div className="rounded-lg bg-[#0E1015] border border-white/10 p-2.5 text-white">Daily Streak</div>
                </div>
              </button>

              {/* 05 Heatmap */}
              <button
                type="button"
                onClick={() => setSelectedId('heatmap')}
                className={`col-span-12 text-left rounded-2xl border p-4 transition-all focus-ring cursor-pointer group ${
                  isSelected('heatmap')
                    ? 'border-[#0044FF] bg-[#0B132B] ring-2 ring-[#0044FF]/40'
                    : 'border-white/10 bg-[#151821] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${isSelected('heatmap') ? 'text-[#0044FF]' : 'text-white/20 group-hover:text-white/40'} transition-colors`}>05</span>
                  <Calendar className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                </div>
                <div className="font-mono text-xs text-white/60 mb-2">52-WEEK HEATMAP</div>
                <div className="grid grid-cols-12 gap-1">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-2.5 rounded-[2px] ${
                        i % 5 === 0
                          ? 'bg-[#39D353]'
                          : i % 3 === 0
                          ? 'bg-[#26A641]'
                          : i % 2 === 0
                          ? 'bg-[#0E4429]'
                          : 'bg-[#1D222D]'
                      }`}
                    />
                  ))}
                </div>
              </button>
            </div>
          </div>

          {/* Module Inspector Panel */}
          <div
            data-anat-inspector
            className="lg:col-span-5 rounded-3xl border border-[#0E1015]/12 bg-white p-6 sm:p-8 flex flex-col justify-between min-h-[320px] shadow-[0_20px_50px_rgba(14,16,21,0.06)]"
            style={{ clipPath: 'inset(0 0% 0 0)' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.18 }}
              >
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#0E1015]/10">
                  <span className="font-mono text-xs font-semibold text-[#0044FF]">
                    MODULE {active.number}
                  </span>
                  <span className="font-mono text-[11px] text-[#474C59]">
                    SVG COMPONENT
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#0E1015] tracking-tight mb-3">
                  {active.label}
                </h3>

                <p className="text-sm sm:text-base text-[#474C59] leading-relaxed mb-6">
                  {active.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#0E1015]/10 bg-[#F4F3EE] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#474C59] mb-1">
                  Data Binding
                </div>
                <div className="font-mono text-xs font-semibold text-[#0044FF]">
                  {active.source}
                </div>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Select module">
                {MODULES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className={`min-h-[38px] px-3.5 rounded-full font-mono text-xs font-semibold border transition-colors focus-ring cursor-pointer ${
                      m.id === selectedId
                        ? 'border-[#0044FF] bg-[#0044FF] text-white'
                        : 'border-[#0E1015]/15 bg-white text-[#474C59] hover:text-[#0E1015]'
                    }`}
                  >
                    {m.number}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
