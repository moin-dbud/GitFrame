import React from 'react';
import { ArrowLeft, BookOpen, Terminal } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface NotFoundProps {
  onNavigate?: (route: 'home' | 'builder' | 'docs') => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate }) => {
  const handleRoute = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: 'home' | 'builder' | 'docs'
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EE] text-[#0E1015] relative overflow-x-hidden">
      <Navbar currentRoute="not-found" onNavigate={onNavigate} />

      <main id="main-content" className="flex-1 relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-8 py-16 sm:py-24 flex items-center">
        <div className="swiss-grid-lines absolute inset-y-0 inset-x-4 sm:inset-x-8 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-4 gap-8 items-end">
          {/* Cols 1–3: Monumental 404 Editorial Display */}
          <div className="lg:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0044FF] font-semibold mb-4">
              404 // FRAME_NOT_FOUND
            </div>

            <h1 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(4.5rem,14vw,11rem)] text-[#0E1015] mb-6">
              404<span className="text-[#E11D48]">.</span>
            </h1>

            <p className="font-display font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(1.35rem,3vw,2.4rem)] text-[#0E1015] max-w-2xl mb-8">
              This route isn&apos;t in the{' '}
              <span className="text-[#0044FF]">frame.</span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/"
                onClick={(e) => handleRoute(e, 'home')}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#0044FF] text-white font-bold text-sm hover:bg-[#0036CC] transition-colors focus-ring cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Overview</span>
              </a>

              <a
                href="#builder"
                onClick={(e) => handleRoute(e, 'builder')}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-full border border-[#0E1015]/15 bg-white text-[#0E1015] font-semibold text-sm hover:bg-[#EAE8E0] transition-colors focus-ring cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-[#0044FF]" aria-hidden="true" />
                <span>Builder</span>
              </a>

              <a
                href="#docs"
                onClick={(e) => handleRoute(e, 'docs')}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-full border border-[#0E1015]/15 bg-white text-[#0E1015] font-semibold text-sm hover:bg-[#EAE8E0] transition-colors focus-ring cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#474C59]" aria-hidden="true" />
                <span>Docs</span>
              </a>
            </div>
          </div>

          {/* Col 4: Telemetry & Broken Frame Mark */}
          <div className="lg:col-span-1 flex flex-col justify-end gap-5 lg:pl-6 lg:border-l lg:border-[#0E1015]/10">
            <div className="w-20 h-20 rounded-2xl border border-[#0E1015]/15 bg-white flex items-center justify-center shadow-[0_14px_35px_rgba(14,16,21,0.06)]">
              <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <rect
                  x="4"
                  y="4"
                  width="40"
                  height="40"
                  rx="8"
                  stroke="#0044FF"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <path
                  d="M17 17L31 31M31 17L17 31"
                  stroke="#E11D48"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold tracking-tight text-[#0E1015]">
                HTTP 404
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#474C59]">
                Unmatched Route
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#474C59] leading-relaxed">
              The page you requested does not exist or has moved. Return to the overview, launch the Builder, or inspect the setup documentation.
            </p>
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
