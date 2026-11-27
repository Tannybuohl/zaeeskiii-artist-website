import { useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { ARTIST, type RoutePath } from '../data/artist';

const NAV_LINKS: readonly { path: RoutePath; label: string }[] = [
  { path: '/', label: '01 HOME' },
  { path: '/music', label: '02 MUSIC' },
  { path: '/about', label: '03 ABOUT' },
  { path: '/connect', label: '04 CONNECT' },
];

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-[#08080A]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-xl font-extrabold tracking-tight text-white transition-colors hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0"
        >
          {ARTIST.name}
        </a>

        {/* Zone 2: Page Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 font-mono text-xs tracking-wider"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FF66] ${
                  isActive
                    ? 'font-bold text-[#00FF66]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full transition-opacity duration-150 ${
                    isActive
                      ? 'bg-[#00FF66] opacity-100 shadow-[0_0_10px_rgba(0,255,102,0.8)]'
                      : 'bg-white/40 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Artist Stats & Location */}
        <div className="hidden lg:flex items-center gap-3 font-mono text-xs tracking-wider text-white/75 tabular-nums whitespace-nowrap shrink-0">
          <span className="text-[#00FF66]">{ARTIST.navPlaysLabel}</span>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span>{ARTIST.navFollowersLabel}</span>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span className="text-white/90">{ARTIST.shortLocation}</span>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center border border-white/15 bg-black text-white transition-colors hover:border-[#00FF66] hover:text-[#00FF66] md:hidden whitespace-nowrap shrink-0"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-black px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3 font-mono text-xs tracking-wider">
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`py-2 transition-colors ${
                    isActive ? 'font-bold text-[#00FF66]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-white/70 tabular-nums">
            <span className="text-[#00FF66]">{ARTIST.navPlaysLabel}</span>
            <span aria-hidden="true">/</span>
            <span>{ARTIST.navFollowersLabel}</span>
            <span aria-hidden="true">/</span>
            <span>{ARTIST.shortLocation}</span>
          </div>
        </div>
      )}
    </header>
  );
}
