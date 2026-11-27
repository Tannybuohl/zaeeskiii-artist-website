import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { RoutePath } from './data/artist';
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
      <main className="min-w-0 flex-1">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {currentRoute === '/music' && <MusicPage onNavigate={navigate} />}
        {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/connect' && <ConnectPage onNavigate={navigate} />}
      </main>
      <Footer />
    </div>
  );
}
