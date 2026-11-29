import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';

export type AppRoute = 'home' | 'builder' | 'docs' | 'not-found';

interface NavbarProps {
  currentRoute?: AppRoute;
  onNavigate?: (route: 'home' | 'builder' | 'docs') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute = 'home',
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      requestAnimationFrame(() => {
        firstMobileLinkRef.current?.focus();
      });
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      hamburgerRef.current?.focus();
    }
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: 'home' | 'builder' | 'docs'
  ) => {
    if (onNavigate) {
      e.preventDefault();
      setMobileOpen(false);
      onNavigate(route);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#0E1015]/10 bg-[#F4F3EE]/92 backdrop-blur-md">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Editorial Brand Mark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2.5 min-h-[44px] pr-2 rounded-lg focus-ring group"
          aria-label="GitFrame Home"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0E1015] text-white group-hover:bg-[#0044FF] transition-colors">
            <img src="/gitframe-32.webp" alt="" width={16} height={16} decoding="async" className="w-4 h-4 object-contain" />
          </span>
          <span className="font-display font-bold text-base tracking-tight text-[#0E1015]">
            GitFrame<sup className="text-[10px] font-mono text-[#474C59] ml-0.5">®</sup>
          </span>
        </a>

        {/* Right: Editorial Status + Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-[#474C59]">
            <span className="w-2 h-2 rounded-full bg-[#059669]" aria-hidden="true" />
            <span>Open Source • Client-Side Studio</span>
          </div>

          <nav aria-label="Main Navigation" className="flex items-center gap-1">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, 'home')}
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors focus-ring ${
                currentRoute === 'home'
                  ? 'text-[#0E1015] bg-[#0E1015]/[0.07]'
                  : 'text-[#474C59] hover:text-[#0E1015] hover:bg-[#0E1015]/[0.04]'
              }`}
              aria-current={currentRoute === 'home' ? 'page' : undefined}
            >
              Overview
            </a>

            <a
              href="#docs"
              onClick={(e) => handleNavClick(e, 'docs')}
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors focus-ring ${
                currentRoute === 'docs'
                  ? 'text-[#0E1015] bg-[#0E1015]/[0.07]'
                  : 'text-[#474C59] hover:text-[#0E1015] hover:bg-[#0E1015]/[0.04]'
              }`}
              aria-current={currentRoute === 'docs' ? 'page' : undefined}
            >
              Docs
            </a>

            <a
              href="https://github.com/moin-dbud/GitFrame"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium text-[#474C59] hover:text-[#0E1015] hover:bg-[#0E1015]/[0.04] transition-colors focus-ring"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>

            <a
              href="#builder"
              onClick={(e) => handleNavClick(e, 'builder')}
              className={`ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all focus-ring ${
                currentRoute === 'builder'
                  ? 'bg-[#0044FF] text-white ring-2 ring-[#0044FF]/30'
                  : 'bg-[#0E1015] text-white hover:bg-[#0044FF]'
              }`}
              aria-current={currentRoute === 'builder' ? 'page' : undefined}
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open Builder</span>
            </a>
          </nav>
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={hamburgerRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#0E1015]/15 bg-white text-[#0E1015] hover:border-[#0E1015]/35 transition-colors focus-ring cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#0E1015]/10 bg-[#F4F3EE] px-4 py-5 space-y-2 shadow-[0_24px_60px_rgba(14,16,21,0.12)]"
        >
          <a
            ref={firstMobileLinkRef}
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className={`flex items-center justify-between min-h-[44px] px-4 rounded-xl text-sm font-semibold transition-colors focus-ring ${
              currentRoute === 'home'
                ? 'bg-[#0E1015] text-white'
                : 'text-[#0E1015] hover:bg-[#0E1015]/[0.06]'
            }`}
          >
            <span>Overview</span>
            <span className="font-mono text-[11px] opacity-60">/</span>
          </a>

          <a
            href="#docs"
            onClick={(e) => handleNavClick(e, 'docs')}
            className={`flex items-center justify-between min-h-[44px] px-4 rounded-xl text-sm font-semibold transition-colors focus-ring ${
              currentRoute === 'docs'
                ? 'bg-[#0E1015] text-white'
                : 'text-[#0E1015] hover:bg-[#0E1015]/[0.06]'
            }`}
          >
            <span>Documentation</span>
            <span className="font-mono text-[11px] opacity-60">#docs</span>
          </a>

          <a
            href="https://github.com/moin-dbud/GitFrame"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between min-h-[44px] px-4 rounded-xl text-sm font-semibold text-[#0E1015] hover:bg-[#0E1015]/[0.06] transition-colors focus-ring"
          >
            <span>GitHub Repository</span>
            <ArrowUpRight className="w-4 h-4 opacity-70" />
          </a>

          <div className="pt-2">
            <a
              href="#builder"
              onClick={(e) => handleNavClick(e, 'builder')}
              className="flex items-center justify-center gap-2 min-h-[48px] w-full rounded-full bg-[#0044FF] text-white font-bold text-sm hover:bg-[#0036CC] transition-colors focus-ring"
            >
              <Terminal className="w-4 h-4" />
              <span>Open Builder</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
