import { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { Home } from './pages/Home';
import { GitFrameLoader } from './components/ui/GitFrameLoader';
import { IntroLoader, INTRO_STORAGE_KEY } from './components/ui/IntroLoader';
import { useLenis } from './hooks/useLenis';
import type { AppRoute } from './components/Navbar';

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
      <Suspense fallback={<GitFrameLoader variant="fullscreen" label="Loading Builder..." />}>
        <Builder onNavigateHome={() => navigate('home')} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (currentRoute === 'docs') {
    return (
      <Suspense fallback={<GitFrameLoader variant="fullscreen" label="Loading Documentation..." />}>
        <Docs onNavigate={navigate} />
      </Suspense>
    );
  }

  if (currentRoute === 'not-found') {
    return (
      <Suspense fallback={<GitFrameLoader variant="fullscreen" label="Resolving Route..." />}>
        <NotFound onNavigate={navigate} />
      </Suspense>
    );
  }

  return (
    <>
      {showIntro && <IntroLoader onComplete={handleIntroComplete} />}
      <Home onNavigate={navigate} introComplete={!showIntro} />
    </>
  );
}

export default App;
