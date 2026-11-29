import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate?: (route: 'home' | 'builder' | 'docs') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: 'home' | 'builder' | 'docs'
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <footer className="border-t border-[#0E1015]/12 bg-[#EAE8E0] text-sm text-[#474C59] relative overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 pt-14 pb-10 relative">
        <div className="swiss-grid-lines absolute inset-y-0 inset-x-4 sm:inset-x-8 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-8 pb-12 border-b border-[#0E1015]/12">
          <div className="lg:col-span-2 space-y-3">
            <a
              href="/"
              onClick={(e) => handleNav(e, 'home')}
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#0E1015] focus-ring rounded-lg"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0E1015]">
                <img src="/gitframe-32.webp" alt="GitFrame" width={16} height={16} loading="lazy" decoding="async" className="w-4 h-4" />
              </span>
              <span>GitFrame®</span>
            </a>
            <p className="text-sm text-[#474C59] max-w-md leading-relaxed">
              Open-source, self-hosted GitHub profile SVG studio. Designed and engineered by{' '}
              <a
                href="https://github.com/moin-dbud"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0E1015] font-semibold underline decoration-[#0E1015]/30 underline-offset-4 hover:decoration-[#0044FF] transition-colors focus-ring rounded-sm"
              >
                @moin-dbud
              </a>
              .
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="lg:col-span-2 flex flex-col sm:flex-row lg:justify-end gap-x-8 gap-y-2">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 list-none">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, 'home')}
                  className="inline-flex items-center min-h-[44px] font-medium text-[#0E1015] hover:text-[#0044FF] transition-colors focus-ring rounded-md"
                >
                  Overview
                </a>
              </li>
              <li>
                <a
                  href="#builder"
                  onClick={(e) => handleNav(e, 'builder')}
                  className="inline-flex items-center min-h-[44px] font-medium text-[#0E1015] hover:text-[#0044FF] transition-colors focus-ring rounded-md"
                >
                  Builder
                </a>
              </li>
              <li>
                <a
                  href="#docs"
                  onClick={(e) => handleNav(e, 'docs')}
                  className="inline-flex items-center min-h-[44px] font-medium text-[#0E1015] hover:text-[#0044FF] transition-colors focus-ring rounded-md"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/moin-dbud/GitFrame"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] font-medium text-[#0E1015] hover:text-[#0044FF] transition-colors focus-ring rounded-md"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Monumental Editorial Wordmark — echoes Hero display scale */}
        <div className="relative z-10 pt-10 pb-8 border-b border-[#0E1015]/10 overflow-hidden">
          <div
            aria-hidden="true"
            className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.85] text-[clamp(3.2rem,12vw,9.5rem)] text-[#0E1015]/12 select-none"
          >
            GITFRAME<span className="text-[#0044FF]/35">.</span>
          </div>
        </div>

        <div className="relative z-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-[#474C59]">
          <span>CLIENT-SIDE ZIP EXPORT // ZERO BACKEND // FULL SOURCE</span>
          <span>CRON: 17 5 * * * UTC</span>
        </div>
      </div>
    </footer>
  );
};
