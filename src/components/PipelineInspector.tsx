import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, FileCode2, GitCommitHorizontal } from 'lucide-react';
import { scheduleAfterPaint } from '../utils/deferIdle';

gsap.registerPlugin(ScrollTrigger);

interface PipelineStage {
  id: string;
  index: string;
  title: string;
  file: string;
  summary: string;
  icon: React.ReactNode;
  code: string;
}

const STAGES: PipelineStage[] = [
  {
    id: 'config',
    index: '01',
    title: 'Configure Profile',
    file: 'config.json',
    summary:
      'Your Builder inputs are serialized into a clean JSON manifest defining your GitHub login, display name, social handles, website, and portrait source.',
    icon: <FileCode2 className="w-4 h-4" />,
    code: `{
  "github_login": "moin-dbud",
  "display_name": "Moin Sheikh",
  "tags": ["Developer", "Problem Solver", "Lifelong Learner"],
  "photo_url": "https://example.com/avatar.webp",
  "photo_path": "assets/photo.webp",
  "output_svg_path": "bento.svg",
  "readme_path": "README.md"
}`,
  },
  {
    id: 'fetch',
    index: '02',
    title: 'Fetch Live Telemetry',
    file: 'scripts/fetch_stats.py',
    summary:
      'On every workflow run, Python queries the GitHub GraphQL API for repositories, stargazers, merged PRs, commits, and 52 weeks of contribution intensity.',
    icon: <Database className="w-4 h-4" />,
    code: `# scripts/fetch_stats.py
# Uses GITHUB_TOKEN or optional BENTO_TOKEN for private stats
metrics = fetch_github_graphql_stats(
    login=config["github_login"],
    token=os.environ.get("GH_TOKEN")
)
# Returns: total_stars, merged_prs, current_streak, weeks[52][7]`,
  },
  {
    id: 'render',
    index: '03',
    title: 'Render SMIL SVG',
    file: 'scripts/render_svg.py',
    summary:
      'Renders a crisp vector Bento grid with base64-embedded portrait, diagonal gradients, and native SMIL <animate> elements that survive GitHub sanitization.',
    icon: <Code2 className="w-4 h-4" />,
    code: `<svg viewBox="0 0 840 520" xmlns="http://www.w3.org/2000/svg">
  <rect class="bento-card" width="840" height="520" rx="24" />
  <g class="contribution-heatmap">
    <rect width="10" height="10" rx="2" fill="#39D353">
      <animate attributeName="opacity" from="0" to="1" dur="0.4s" fill="freeze" />
    </rect>
  </g>
</svg>`,
  },
  {
    id: 'commit',
    index: '04',
    title: 'Auto-Update README',
    file: '.github/workflows/update-readme.yml',
    summary:
      'GitHub Actions runs daily at 05:17 UTC, updates content between <!--BENTO:START--> and <!--BENTO:END-->, and commits only if bento.svg or README.md changed.',
    icon: <GitCommitHorizontal className="w-4 h-4" />,
    code: `on:
  schedule:
    - cron: '17 5 * * *'
  workflow_dispatch: {}

- name: Generate bento card and update README
  env:
    GH_TOKEN: \${{ secrets.BENTO_TOKEN || secrets.GITHUB_TOKEN }}
  run: python scripts/generate_bento.py`,
  },
];

export const PipelineInspector: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('config');
  const sectionRef = useRef<HTMLElement | null>(null);
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    let ctx: gsap.Context | null = null;
    const cancel = scheduleAfterPaint(() => {
      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
      // Section label
      gsap.from('[data-pipe-label]', {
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

      // Kinetic masked headline — same as hero
      gsap.from('[data-pipe-heading]', {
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
      gsap.from('[data-pipe-meta]', {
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

      // Stage buttons stagger in
      gsap.from('[data-pipe-stage]', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-pipe-grid]',
          start: 'top 80%',
          once: true,
        },
      });

      // Inspector panel clip-path reveal
      gsap.from('[data-pipe-inspector]', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.75,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '[data-pipe-grid]',
          start: 'top 78%',
          once: true,
        },
      });

      // SVG connector draw
      gsap.from('[data-pipeline-draw]', {
        strokeDashoffset: 320,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);
    });

    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 border-b border-[#0E1015]/12 bg-white relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative">

        {/* Editorial 4-col header — exact hero pattern */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-8 pb-14 border-b border-[#0E1015]/10">
          {/* Cols 1–3: Monumental masked display heading */}
          <div className="lg:col-span-3">
            <div data-pipe-label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0044FF] mb-5">
              02 // Execution Pipeline
            </div>
            <div className="overflow-hidden">
              <h2
                data-pipe-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                Browser to
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-pipe-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                daily{' '}
                <span className="text-[#0044FF]">automated</span>
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2
                data-pipe-heading
                className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,8vw,6.5rem)] text-[#0E1015]"
              >
                commits.
              </h2>
            </div>
          </div>

          {/* Col 4: Editorial metadata */}
          <div className="lg:col-span-1 flex flex-col justify-end gap-4 lg:pl-6 lg:border-l lg:border-[#0E1015]/10">
            {/* Animated SVG Connector Mark */}
            <svg
              data-pipe-meta
              className="hidden lg:block w-32 h-8 text-[#0044FF]"
              viewBox="0 0 200 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                data-pipeline-draw
                d="M 4 20 L 190 20"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="320"
                strokeDashoffset="0"
              />
              <circle cx="4" cy="20" r="3" fill="currentColor" />
              <circle cx="68" cy="20" r="3" fill="currentColor" />
              <circle cx="132" cy="20" r="3" fill="currentColor" />
              <circle cx="192" cy="20" r="4" fill="#059669" />
            </svg>
            <div data-pipe-meta className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1015] tabular-nums">
                4 stages
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#474C59]">
                Config → Deploy
              </div>
            </div>
            <p data-pipe-meta className="text-xs sm:text-sm text-[#474C59] leading-relaxed">
              Configure in browser. Python fetches live telemetry. SMIL SVG committed automatically.
            </p>
          </div>
        </div>

        {/* Stage Explorer */}
        <div
          data-pipe-grid
          className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-12"
        >
          {/* Stage Selector — editorial numbered buttons */}
          <div
            className="lg:col-span-5 flex flex-col gap-3"
            role="tablist"
            aria-label="GitFrame Pipeline Stages"
          >
            {STAGES.map((stage) => {
              const isActive = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  id={`tab-${stage.id}`}
                  data-pipe-stage
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${stage.id}`}
                  onClick={() => setActiveId(stage.id)}
                  className={`relative text-left rounded-2xl border p-4 sm:p-5 transition-all focus-ring cursor-pointer group ${
                    isActive
                      ? 'border-[#0044FF] bg-[#F4F3EE] text-[#0E1015]'
                      : 'border-[#0E1015]/10 bg-[#F4F3EE]/30 text-[#474C59] hover:border-[#0E1015]/30 hover:bg-[#F4F3EE] hover:text-[#0E1015]'
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-4 bottom-4 w-1.5 rounded-r-full bg-[#0044FF] transition-opacity duration-200"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-[-0.03em] leading-none ${
                          isActive ? 'text-[#0044FF]' : 'text-[#0E1015]/20 group-hover:text-[#0044FF]/40'
                        } transition-colors`}
                      >
                        {stage.index}
                      </span>
                      <div>
                        <div className="font-display font-bold text-sm sm:text-base leading-tight">
                          {stage.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#474C59] mt-0.5">
                          {stage.file}
                        </div>
                      </div>
                    </div>
                    <span className={isActive ? 'text-[#0044FF]' : 'text-[#545966]'}>
                      {stage.icon}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Obsidian Inspector */}
          <div data-pipe-inspector className="lg:col-span-7" style={{ clipPath: 'inset(0 0% 0 0)' }}>
            <div
              key={activeStage.id}
              id={`panel-${activeStage.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeStage.id}`}
              className="panel-reveal h-full rounded-3xl border border-[#0E1015]/15 bg-[#0E1015] p-6 sm:p-8 flex flex-col justify-between shadow-[0_28px_70px_rgba(14,16,21,0.16)] relative overflow-hidden"
            >
                <div className="studio-dot-grid absolute inset-0 opacity-30 pointer-events-none" aria-hidden="true" />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                      <span>STAGE {activeStage.index}</span>
                      <span className="text-white/25">/</span>
                      <span className="text-white">{activeStage.file}</span>
                    </div>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#059669]/20 text-[#34D399]">
                      INCLUDED IN ZIP
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                    {activeStage.summary}
                  </p>
                </div>

                <div className="relative z-10 rounded-2xl border border-white/10 bg-[#151821] p-4 sm:p-5 overflow-x-auto thin-scrollbar">
                  <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-[#E2E8F0]">
                    <code>{activeStage.code}</code>
                  </pre>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
