import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { ARTIST } from '../data/artist';

const FOOTER_PROFILES = [
  {
    label: 'BandLab',
    url: 'https://www.bandlab.com/zaeeskiii',
    accent: '#00FF66',
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/zaeetoven_',
    accent: '#EC4899',
  },
  {
    label: 'SoundCloud',
    url: 'https://soundcloud.com/zaee10k',
    accent: '#00FF66',
  },
  {
    label: 'Spotify',
    url: 'https://open.spotify.com/artist/2ZGsssEwYkfaut3zA0iOYd',
    accent: '#8B5CF6',
  },
  {
    label: 'TikTok',
    url: 'https://www.tiktok.com/@zaeskiii2',
    accent: '#EF4444',
  },
] as const;

export function Footer() {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="w-full border-t border-white/15 bg-black">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-12 lg:py-14">
        {/* Top Row: Big ZAEESKIII Wordmark + Back to top */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="font-display text-[clamp(2rem,8vw,4.25rem)] font-extrabold leading-none tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              {ARTIST.name}
            </p>
            <p className="mt-3 font-mono text-xs tracking-wider text-white/70">
              {ARTIST.location}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 bg-[#08080A] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#00FF66] hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] sm:w-auto whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Middle Row: Real Profile Links Only */}
        <nav
          aria-label="Artist profiles"
          className="grid grid-cols-1 gap-3 border-b border-white/15 py-6 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-4"
        >
          {FOOTER_PROFILES.map((profile) => (
            <a
              key={profile.label}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center justify-between gap-3 border border-white/15 bg-[#08080A] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#00FF66] hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] lg:justify-start whitespace-nowrap"
            >
              <span style={{ color: profile.accent }}>{profile.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-white/55 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00FF66]"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Bottom Row: Copyright + Location */}
        <div className="flex flex-col items-start justify-between gap-2 pt-6 font-mono text-xs tracking-wider text-white/65 sm:flex-row sm:items-center">
          <span>&copy; 2026 Zaeeskiii</span>
          <span>{ARTIST.location}</span>
        </div>
      </div>
    </footer>
  );
}
