import type { MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';
import { ARTIST, PLATFORMS, type RoutePath } from '../data/artist';
import { CountUpValue } from '../components/CountUpValue';
import { WaveformGraphic } from '../components/WaveformGraphic';

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleRouteClick = (e: MouseEvent<HTMLAnchorElement>, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="w-full overflow-hidden">
      {/* 1) HEADER + BIO VERBATIM QUOTE BOX */}
      <section className="border-b border-white/15 bg-[#08080A] mosh-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
          <div className="mb-8 flex flex-col items-start gap-4 border-b border-white/15 pb-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <div data-reveal-heading className="min-w-0">
              <p className="font-mono text-xs tracking-wider text-[#EC4899]">
                03 ABOUT
              </p>
              <h1 className="mt-2 font-display text-[clamp(2rem,9vw,3.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                {ARTIST.name}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wider text-white/75 tabular-nums">
              <span>{ARTIST.location}</span>
              <span aria-hidden="true" className="text-white/25">
                /
              </span>
              <span className="text-[#00FF66]">{ARTIST.totalPlaysLabel}</span>
              <span aria-hidden="true" className="text-white/25">
                /
              </span>
              <span>{ARTIST.followersLabel}</span>
            </div>
          </div>

          <div className="border border-[#00FF66]/45 bg-black p-6 sm:p-8 lg:p-12">
            <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
              Bio
            </p>
            <blockquote className="mt-4 font-mono text-[clamp(1.05rem,4.5vw,2.1rem)] leading-relaxed text-white [overflow-wrap:normal] [word-break:normal]">
              {ARTIST.bioVerbatim}
            </blockquote>
          </div>
        </div>
      </section>

      {/* 2) SOUND + INFLUENCES */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between border border-white/15 bg-[#08080A] p-6 lg:col-span-7 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                    Sound
                  </p>
                  <WaveformGraphic
                    variant="compact"
                    accentColor="#8B5CF6"
                    animated
                    className="h-5 w-20 shrink-0"
                  />
                </div>
                <p className="mt-5 text-xl font-semibold leading-snug text-white [overflow-wrap:normal] [word-break:normal] sm:text-3xl">
                  {ARTIST.soundDescription}
                </p>
              </div>
              <div className="mt-8 border border-white/10 bg-black p-4">
                <WaveformGraphic variant="track" animated className="h-10 w-full" />
              </div>
            </div>

            <div className="border border-white/15 bg-[#08080A] p-6 lg:col-span-5 lg:p-10">
              <p className="font-mono text-xs uppercase tracking-wider text-[#EF4444]">
                Influences
              </p>
              <ul
                data-stagger-group
                className="mt-5 divide-y divide-white/15 border-y border-white/15"
              >
                {ARTIST.influences.map((influence) => (
                  <li
                    key={influence}
                    data-stagger-item
                    className="py-4 font-display text-2xl font-bold tracking-tight text-white transition-colors hover:text-[#00FF66]"
                  >
                    {influence}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3) FAVOURITE GENRES */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#EC4899]">
              FAVOURITE GENRES
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              GENRES
            </h2>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 border border-white/15 bg-black sm:grid-cols-2 lg:grid-cols-4"
          >
            {ARTIST.favouriteGenres.map((genre, idx) => (
              <div
                key={genre}
                data-stagger-item
                className={`p-6 lg:p-8 ${
                  idx < 3 ? 'border-b border-white/15 lg:border-b-0' : ''
                } ${idx % 2 === 0 ? 'sm:border-r sm:border-white/15' : ''} ${
                  idx < 3 ? 'lg:border-r lg:border-white/15' : ''
                } ${idx === 2 ? 'sm:border-b-0' : ''}`}
              >
                <p className="font-mono text-xs text-white/45 tabular-nums">
                  0{idx + 1}
                </p>
                <p className="mt-3 font-display text-2xl font-extrabold text-white">
                  {genre}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4) TALENTS */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#00FF66]">
              ROLES
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              TALENTS
            </h2>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ARTIST.talents.map((talent, idx) => (
              <div
                key={talent}
                data-stagger-item
                className="track-row-lift border border-white/15 bg-[#08080A] p-6 transition-colors hover:border-[#00FF66]/60"
              >
                <p className="font-mono text-xs text-[#00FF66] tabular-nums">
                  0{idx + 1}
                </p>
                <p className="mt-4 font-display text-2xl font-extrabold text-white">
                  {talent}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) STATS + ORIGIN */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
              PROFILE NUMBERS
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              STATS &amp; ORIGIN
            </h2>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 border border-white/15 bg-black sm:grid-cols-2 lg:grid-cols-5"
          >
            <div
              data-stagger-item
              className="border-b border-white/15 p-6 sm:border-r lg:border-b-0"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Origin
              </p>
              <p className="mt-2 font-display text-xl font-bold text-white">
                {ARTIST.location}
              </p>
            </div>
            <div
              data-stagger-item
              className="border-b border-white/15 p-6 lg:border-b-0 lg:border-r"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Plays
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#00FF66] tabular-nums">
                <CountUpValue value={ARTIST.totalPlays} suffix=" plays" />
              </p>
            </div>
            <div
              data-stagger-item
              className="border-b border-white/15 p-6 sm:border-r lg:border-b-0"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Followers
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
                <CountUpValue value={ARTIST.followers} suffix=" followers" />
              </p>
            </div>
            <div
              data-stagger-item
              className="border-b border-white/15 p-6 sm:border-b-0 lg:border-r"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Following
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#8B5CF6] tabular-nums">
                <CountUpValue value={ARTIST.following} suffix=" following" />
              </p>
            </div>
            <div data-stagger-item className="p-6 sm:col-span-2 lg:col-span-1">
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Tracks
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#EC4899] tabular-nums">
                <CountUpValue value={ARTIST.trackCount} suffix=" tracks" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6) RECENT POST QUOTE (24 NOV 2026) */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div className="border border-[#EC4899]/50 bg-[#08080A] p-6 sm:p-8 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 font-mono text-xs tracking-wider">
              <span className="text-[#EC4899]">RECENT POST</span>
              <span className="text-white/75 tabular-nums">
                {ARTIST.recentPost.date}
              </span>
            </div>
            <blockquote className="mt-6 font-display text-[clamp(1.4rem,5vw,2.5rem)] font-extrabold leading-snug text-white [overflow-wrap:normal] [word-break:normal]">
              &ldquo;{ARTIST.recentPost.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* 7) PLATFORMS */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-end">
            <div data-reveal-heading>
              <p className="font-mono text-xs tracking-wider text-[#00FF66]">
                PLATFORMS
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.5rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                CONNECTED PROFILES
              </h2>
            </div>
            <a
              href="#/connect"
              onClick={(e) => handleRouteClick(e, '/connect')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#00FF66] bg-black px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#00FF66] transition-colors hover:bg-[#00FF66] hover:text-black sm:w-auto whitespace-nowrap"
            >
              <span>Direct Connect</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {PLATFORMS.map((platform) => {
              const inner = (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-xs font-bold uppercase tracking-wider"
                        style={{ color: platform.accent }}
                      >
                        {platform.name}
                      </span>
                      {platform.name === 'Instagram' && (
                        <BadgeCheck
                          className="h-4 w-4 text-[#00FF66]"
                          aria-label="Verified"
                        />
                      )}
                    </div>
                    <p className="mt-4 font-mono text-xs leading-relaxed text-white/80">
                      {platform.detail}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 font-mono text-xs font-bold text-white/75 group-hover:text-[#00FF66]">
                    <span>
                      {'internalRoute' in platform ? 'Open Catalog' : `Open ${platform.name}`}
                    </span>
                    {'internalRoute' in platform ? (
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </div>
                </>
              );

              if ('internalRoute' in platform) {
                return (
                  <a
                    key={platform.name}
                    data-stagger-item
                    href={`#${platform.internalRoute}`}
                    onClick={(e) => handleRouteClick(e, platform.internalRoute)}
                    className="track-row-lift group flex min-h-[155px] flex-col justify-between border border-white/15 bg-black p-5 transition-colors hover:border-[#00FF66]"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <a
                  key={platform.name}
                  data-stagger-item
                  href={platform.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="track-row-lift group flex min-h-[155px] flex-col justify-between border border-white/15 bg-black p-5 transition-colors hover:border-[#00FF66]"
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
