import { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { Home } from './pages/Home';
import { GitFrameLoader } from './components/ui/GitFrameLoader';
import { IntroLoader, INTRO_STORAGE_KEY } from './components/ui/IntroLoader';
import { useLenis } from './hooks/useLenis';
import type { AppRoute } from './components/Navbar';
import { CookieConsent } from './components/CookieConsent';

const Builder = lazy(() =>
  import('./pages/Builder').then((m) => ({ default: m.Builder }))
);
const Docs = lazy(() =>
  import('./pages/Docs').then((m) => ({ default: m.Docs }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
);

function resolveRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;

  if (hash === '#builder' || path === '/builder') return 'builder';
  if (hash === '#docs' || path === '/docs') return 'docs';
  if (path === '/' || path === '/index.html') return 'home';
  return 'not-found';
}

function shouldPlayIntroOnMount(initialRoute: AppRoute): boolean {
  if (typeof window === 'undefined' || initialRoute !== 'home') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    return false;
  }
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
  } catch {
    return false;
  }
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(resolveRouteFromLocation);
  const [showIntro, setShowIntro] = useState<boolean>(() =>
    shouldPlayIntroOnMount(resolveRouteFromLocation())
  );

  const lenisRef = useLenis();

  useEffect(() => {
    const metadata: Record<AppRoute, { title: string; description: string; canonical: string }> = {
      home: {
        title: 'GitFrame — Self-Hosted GitHub Profile SVG Studio',
        description: 'Design, preview, and export a self-hosted GitHub profile SVG with live telemetry and GitHub Actions.',
        canonical: 'https://git-frame.vercel.app/',
      },
      builder: {
        title: 'GitFrame Builder — Configure Your GitHub Profile SVG',
        description: 'Configure profile details, preview live GitHub metrics, and export a GitFrame profile archive.',
        canonical: 'https://git-frame.vercel.app/builder',
      },
      docs: {
        title: 'GitFrame Documentation — Deploy Your README SVG',
        description: 'Set up GitFrame in a GitHub profile repository with Python scripts and GitHub Actions.',
        canonical: 'https://git-frame.vercel.app/docs',
      },
      'not-found': {
        title: 'Page Not Found — GitFrame',
        description: 'The requested GitFrame page could not be found.',
        canonical: 'https://git-frame.vercel.app/',
      },
    };

    const page = metadata[currentRoute];
    document.title = page.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    description?.setAttribute('content', page.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', page.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', page.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', page.canonical);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute('content', page.title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute('content', page.description);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', page.canonical);
  }, [currentRoute]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRouteFromLocation());
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigate = (route: 'home' | 'builder' | 'docs') => {
    setCurrentRoute(route);
    if (route === 'home') {
      window.history.pushState(null, '', '/');
    } else if (route === 'builder') {
      window.history.pushState(null, '', '#builder');
    } else if (route === 'docs') {
      window.history.pushState(null, '', '#docs');
    }
    // Use Lenis for instant scroll-to-top if available; fallback to native
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  if (currentRoute === 'builder') {
    return (
      <>
        <Suspense fallback={<GitFrameLoader variant="fullscreen" label="Loading Builder..." />}>
          <Builder onNavigateHome={() => navigate('home')} onNavigate={navigate} />
        </Suspense>
        <CookieConsent />
      </>
    );
  }

  if (currentRoute === 'docs') {
    return (
      <>
        <Suspense fallback={<GitFrameLoader variant="fullscreen" label="Loading Documentation..." />}>
          <Docs onNavigate={navigate} />
        </Suspense>
        <CookieConsent />
      </>
    );
  }

  if (currentRoute === 'not-found') {
    return (
      <>
        <Suspense fallback={<GitFrameLoader variant="fullscreen" label="Resolving Route..." />}>
          <NotFound onNavigate={navigate} />
        </Suspense>
        <CookieConsent />
      </>
    );
  }

  return (
    <>
      {showIntro && <IntroLoader onComplete={handleIntroComplete} />}
      <Home onNavigate={navigate} introComplete={!showIntro} />
      <CookieConsent />
    </>
  );
}

export default App;
