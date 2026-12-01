import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Footer } from '../components/Footer';

const DiagnosticContrast = lazy(() => import('../components/DiagnosticContrast').then((m) => ({ default: m.DiagnosticContrast })));
const PipelineInspector = lazy(() => import('../components/PipelineInspector').then((m) => ({ default: m.PipelineInspector })));
const FrameAnatomy = lazy(() => import('../components/FrameAnatomy').then((m) => ({ default: m.FrameAnatomy })));
const EditorialSection = lazy(() => import('../components/EditorialSection').then((m) => ({ default: m.EditorialSection })));
const FAQ = lazy(() => import('../components/FAQ').then((m) => ({ default: m.FAQ })));
const FinalCTA = lazy(() => import('../components/FinalCTA').then((m) => ({ default: m.FinalCTA })));

const DeferredSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {visible ? (
        <Suspense fallback={null}>{children}</Suspense>
      ) : null}
    </div>
  );
};

interface HomeProps {
  onNavigate?: (route: 'home' | 'builder' | 'docs') => void;
  introComplete?: boolean;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, introComplete = true }) => {
  return (
    <div className="relative min-h-screen bg-[#F4F3EE] text-[#0E1015] overflow-x-hidden">
      <Navbar currentRoute="home" onNavigate={onNavigate} />

      <main id="main-content" className="relative z-10">
        <Hero onNavigate={onNavigate} introComplete={introComplete} />
        <DeferredSection><DiagnosticContrast /></DeferredSection>
        <DeferredSection><PipelineInspector /></DeferredSection>
        <DeferredSection><FrameAnatomy /></DeferredSection>
        <DeferredSection><EditorialSection /></DeferredSection>
        <DeferredSection><FAQ /></DeferredSection>
        <DeferredSection><FinalCTA onNavigate={onNavigate} /></DeferredSection>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
