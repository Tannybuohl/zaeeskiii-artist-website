import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { RoutePath } from './data/artist';
import { usePageMotion } from './hooks/usePageMotion';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';

function parseHashRoute(hash: string): RoutePath {
  const cleaned = hash.replace(/^#/, '').split('?')[0].toLowerCase();
  if (cleaned === '/music') return '/music';
  if (cleaned === '/about') return '/about';
  if (cleaned === '/connect') return '/connect';
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    parseHashRoute(window.location.hash)
  );
  const mainRef = useRef<HTMLElement | null>(null);

  usePageMotion(mainRef, currentRoute);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }

    const handleHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setCurrentRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigate = useCallback((route: RoutePath) => {
    const targetHash = `#${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setCurrentRoute(route);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[#08080A] text-white">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main ref={mainRef} className="min-w-0 flex-1">
        <div key={currentRoute} className="page-transition">
          {currentRoute === '/' && <HomePage onNavigate={navigate} />}
          {currentRoute === '/music' && <MusicPage onNavigate={navigate} />}
          {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
          {currentRoute === '/connect' && <ConnectPage onNavigate={navigate} />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
