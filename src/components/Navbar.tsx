import { useState, type MouseEvent } from 'react';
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
    <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-[#08080A]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 md:gap-8 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex min-h-[44px] items-center font-display text-lg font-extrabold tracking-tight text-white transition-colors hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FF66] sm:text-xl whitespace-nowrap shrink-0"
        >
          {ARTIST.name}
        </a>

        {/* Zone 2: Desktop Page Navigation */}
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

        {/* Zone 3: Desktop Artist Stats & Location */}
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

        {/* Mobile Hamburger Button (< 768px) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center border border-white/20 bg-black font-mono text-lg leading-none text-white transition-colors hover:border-[#00FF66] hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] md:hidden shrink-0"
        >
          <span aria-hidden="true">{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Full-Width Mobile Dropdown Panel (< 768px) */}
      {mobileOpen && (
        <div className="w-full border-t border-white/15 bg-black px-4 py-4 md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-white/10 border border-white/15 bg-[#08080A]"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`flex min-h-[48px] w-full items-center justify-between px-4 py-3 font-mono text-sm tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#00FF66]/10 font-bold text-[#00FF66]'
                      : 'text-white/85 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-white/10 pt-3 font-mono text-[11px] leading-relaxed text-white/75 tabular-nums sm:text-xs">
            <span className="text-[#00FF66] whitespace-nowrap">{ARTIST.navPlaysLabel}</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span className="whitespace-nowrap">{ARTIST.navFollowersLabel}</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span className="whitespace-nowrap">{ARTIST.shortLocation}</span>
          </div>
        </div>
      )}
    </header>
  );
}
