import React, { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Flame, GitCommit, Sparkles, Star, Terminal } from 'lucide-react';

interface HeroProps {
  onNavigate?: (route: 'home' | 'builder' | 'docs') => void;
  introComplete?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, introComplete: _introComplete = true }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [manualState, setManualState] = useState<'auto' | 'shadow' | 'illuminated'>('auto');

  const handleRoute = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: 'builder' | 'docs'
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  const manualFilterStyle =
    manualState === 'illuminated'
      ? { filter: 'brightness(1) saturate(1) contrast(1)' }
      : manualState === 'shadow'
      ? { filter: 'brightness(0.32) saturate(0.4) contrast(1.12)' }
      : undefined;

  return (
    <section
      ref={heroRef}
      className="relative border-b border-[#0E1015]/12 bg-[#F4F3EE] overflow-hidden"
    >
      {/* 4-column persistent Swiss hairline grid */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative">
        <div className="swiss-grid-lines absolute inset-y-0 inset-x-4 sm:inset-x-8 pointer-events-none" aria-hidden="true" />

        {/* Top Editorial Composition */}
        <div className="relative z-10 pt-10 sm:pt-14 pb-8 sm:pb-12 grid grid-cols-1 lg:grid-cols-4 gap-8 items-end">
          {/* Columns 1–3: Monumental Masked Display Typography */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden">
              <h1
                data-hero-line
                className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3.4rem,11.5vw,9.25rem)] text-[#0E1015]"
              >
                GITFRAME
              </h1>
            </div>
            <div className="overflow-hidden mt-3 sm:mt-4">
              <p
                data-hero-line
                className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(1.35rem,3.1vw,2.65rem)] text-[#0E1015] max-w-3xl"
              >
                Your GitHub profile,{' '}
                <span className="text-[#0044FF]">engineered</span> to update itself every day.
              </p>
            </div>
          </div>

          {/* Column 4: Distributed Editorial Telemetry */}
          <div className="lg:col-span-1 flex flex-col justify-between gap-4 lg:pl-6 lg:border-l lg:border-[#0E1015]/10">
            <div data-hero-meta className="flex items-center gap-2" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#0E1015]" />
              <span className="w-2 h-2 rounded-full bg-[#0044FF]" />
              <span className="w-2 h-2 rounded-full border border-[#0E1015]/40" />
            </div>
            <div data-hero-meta className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1015] tabular-nums">
                17 5 * * *
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#474C59]">
                Daily UTC Actions Cron
              </div>
            </div>
            <p data-hero-meta className="text-xs sm:text-sm text-[#474C59] leading-relaxed">
              Configure in browser. Export Python + SVG bundle. Self-host in your profile repo.
            </p>
          </div>
        </div>

        {/* Full-Width Two-State Illuminated Centerpiece */}
        <div ref={frameRef} className="relative z-10 pb-12 sm:pb-16">
          <div className="relative rounded-3xl border border-[#0E1015]/15 bg-[#0E1015] overflow-hidden shadow-[0_32px_90px_rgba(14,16,21,0.18)]">
            <div className="studio-dot-grid absolute inset-0 opacity-45 pointer-events-none" aria-hidden="true" />

            {/* Top Studio Bar inside Frame */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/10 bg-[#0E1015]/90">
              <div className="flex items-center gap-2.5 font-mono text-[11px] text-white/80">
                <span className="w-2 h-2 rounded-full bg-[#059669]" />
                <span>OUTPUT // BENTO.SVG</span>
                <span className="hidden sm:inline text-white/35">•</span>
                <span className="hidden sm:inline text-white/55">840 × 520 VECTOR</span>
              </div>

              {/* Interactive State Toggle (Shadowed vs Illuminated) */}
              <div className="flex items-center gap-1.5" role="group" aria-label="Preview illumination state">
                <button
                  type="button"
                  onClick={() => setManualState('shadow')}
                  className={`min-h-[32px] px-3 rounded-full font-mono text-[11px] transition-colors focus-ring cursor-pointer ${
                    manualState === 'shadow'
                      ? 'bg-white text-[#0E1015] font-semibold'
                      : 'bg-white/10 text-white/75 hover:bg-white/20'
                  }`}
                >
                  Silhouette
                </button>
                <button
                  type="button"
                  onClick={() => setManualState('illuminated')}
                  className={`min-h-[32px] px-3 rounded-full font-mono text-[11px] transition-colors focus-ring cursor-pointer ${
                    manualState === 'illuminated'
                      ? 'bg-[#0044FF] text-white font-semibold'
                      : 'bg-white/10 text-white/75 hover:bg-white/20'
                  }`}
                >
                  Illuminate
                </button>
              </div>
            </div>

            {/* Two-State Product Composition */}
            <div
              data-hero-illuminate
              style={manualFilterStyle}
              className="relative z-10 p-5 sm:p-8 lg:p-10 transition-[filter] duration-500"
            >
              {/* Blueprint overlay tag visible in shadowed state */}
              {manualState !== 'illuminated' && (
                <div
                  data-hero-blueprint-tag
                  className={`pointer-events-none absolute top-6 right-8 z-30 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-black/70 font-mono text-[11px] text-white/85 ${
                    manualState === 'shadow' ? '!opacity-100' : ''
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>SCROLL OR CLICK ILLUMINATE TO REVEAL</span>
                </div>
              )}

              {/* Authentic GitFrame Bento SVG Modular Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4 max-w-[1060px] mx-auto pb-16 sm:pb-14">
                {/* Greeting Tile */}
                <div className="md:col-span-5 rounded-2xl p-5 bg-gradient-to-br from-[#3730A3] via-[#1E1B4B] to-[#0F172A] border border-indigo-400/25 flex flex-col justify-between min-h-[168px]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-200/80">
                      01 // IDENTITY
                    </span>
                    <div className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      Hey I&apos;m Moin Sheikh
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-indigo-100/75">
                      Building open-source developer tools.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/10 text-white">
                      Developer
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-sky-400/20 text-sky-200">
                      Problem Solver
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-400/20 text-emerald-200">
                      Open Source
                    </span>
                  </div>
                </div>

                {/* Portrait + Socials */}
                <div className="md:col-span-4 rounded-2xl p-5 bg-[#151821] border border-white/10 flex flex-col justify-between min-h-[168px]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                    02 // BASE64 PORTRAIT
                  </span>
                  <div className="my-auto flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0044FF] to-[#10B981] p-[2px]">
                      <div className="w-full h-full rounded-[14px] bg-[#0E1015] flex items-center justify-center font-display font-bold text-xl text-white">
                        GF
                      </div>
                    </div>
                    <div className="font-mono text-xs text-white/80 space-y-1">
                      <div>assets/photo.webp</div>
                      <div className="text-[#10B981]">embedded in SVG</div>
                    </div>
                  </div>
                </div>

                {/* Telemetry Snapshot */}
                <div className="md:col-span-3 rounded-2xl p-5 bg-[#151821] border border-white/10 flex flex-col justify-between min-h-[168px]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                      03 // STARS
                    </span>
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
                    1,284
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-white/65 pt-2 border-t border-white/10">
                    <span className="inline-flex items-center gap-1">
                      <GitCommit className="w-3.5 h-3.5 text-emerald-400" /> 42 PRs
                    </span>
                    <span className="inline-flex items-center gap-1 text-rose-300">
                      <Flame className="w-3.5 h-3.5 text-rose-400" /> 14d
                    </span>
                  </div>
                </div>

                {/* 52-Week Contribution Heatmap Row */}
                <div className="md:col-span-12 rounded-2xl p-4 sm:p-5 bg-[#11141C] border border-white/10">
                  <div className="flex items-center justify-between mb-3 font-mono text-[11px]">
                    <span className="text-white/80">52-WEEK CONTRIBUTION HEATMAP (SMIL ANIMATED)</span>
                    <span className="text-[#10B981]">LIVE GRAPHQL TELEMETRY</span>
                  </div>
                  <div className="grid grid-cols-16 sm:grid-cols-26 gap-1">
                    {Array.from({ length: 78 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-2.5 sm:h-3 rounded-[2px] ${
                          i % 11 === 0
                            ? 'bg-[#39D353]'
                            : i % 5 === 0
                            ? 'bg-[#26A641]'
                            : i % 3 === 0
                            ? 'bg-[#0E4429]'
                            : 'bg-[#1D222D]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Anchored Floating Pill CTAs inside Bottom-Left of Frame (NEXOLA pattern) */}
            <div className="relative sm:absolute sm:bottom-6 sm:left-8 z-30 px-5 pb-6 sm:p-0 flex flex-wrap items-center gap-3">
              <a
                href="#builder"
                onClick={(e) => handleRoute(e, 'builder')}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full bg-[#0044FF] text-white font-bold text-sm shadow-[0_12px_32px_rgba(0,68,255,0.45)] hover:bg-[#0036CC] hover:-translate-y-0.5 transition-all focus-ring cursor-pointer"
              >
                <Terminal className="w-4 h-4" aria-hidden="true" />
                <span>Start Building</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#docs"
                onClick={(e) => handleRoute(e, 'docs')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-white text-[#0E1015] font-semibold text-sm shadow-[0_12px_30px_rgba(0,0,0,0.28)] hover:bg-[#EAE8E0] hover:-translate-y-0.5 transition-all focus-ring cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#0044FF]" aria-hidden="true" />
                <span>Read Setup Docs</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
