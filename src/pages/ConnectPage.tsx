import { Fragment, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';
import { ARTIST, CONNECT_LINKS, type RoutePath } from '../data/artist';
import { CountUpValue } from '../components/CountUpValue';
import { TrackCoverTile } from '../components/TrackCoverTile';
import { WaveformGraphic } from '../components/WaveformGraphic';

function WrapAtSlashUrl({ url }: { url: string }) {
  const parts = url.split('/');
  return (
    <>
      {parts.map((part, idx) => (
        <Fragment key={idx}>
          {part}
          {idx < parts.length - 1 ? (
            <>
              /<wbr />
            </>
          ) : null}
        </Fragment>
      ))}
    </>
  );
}

interface ConnectPageProps {
  onNavigate: (route: RoutePath) => void;
}

export function ConnectPage({ onNavigate }: ConnectPageProps) {
  const soundcloud = CONNECT_LINKS.find((c) => c.platform === 'SoundCloud')!;
  const spotify = CONNECT_LINKS.find((c) => c.platform === 'Spotify')!;
  const tiktok = CONNECT_LINKS.find((c) => c.platform === 'TikTok')!;

  const handleCatalogClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/music');
  };

  return (
    <div className="w-full overflow-hidden">
      {/* 1) HEADER + 4 DIRECT CONNECT CARDS */}
      <section className="border-b border-white/15 bg-[#08080A] mosh-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-6 sm:mb-10 sm:flex-row sm:items-end">
            <div data-reveal-heading>
              <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
                04 CONNECT
              </p>
              <h1 className="mt-2 font-display text-[clamp(1.9rem,8.5vw,3.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                DIRECT CONNECT
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-white/75 tabular-nums">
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

          {/* ONLY 4 Link Cards */}
          <div data-stagger-group className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {CONNECT_LINKS.map((item) => (
              <a
                key={item.platform}
                data-stagger-item
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="track-row-lift group flex min-h-[340px] min-w-0 flex-col justify-between border border-white/15 bg-black p-5 transition-all duration-150 hover:border-[#00FF66] hover:bg-[#0B0B10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] sm:p-8 lg:p-10"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span
                        className="font-mono text-xs font-bold tabular-nums"
                        style={{ color: item.accent }}
                      >
                        {item.number}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                      <span
                        className="font-mono text-xs font-bold uppercase tracking-wider"
                        style={{ color: item.accent }}
                      >
                        {item.platform}
                      </span>
                      {item.verified && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#00FF66]">
                          <BadgeCheck className="h-4 w-4" aria-label="Verified" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>

                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-white/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00FF66]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6 flex min-w-0 items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                        {item.platform}
                      </p>
                      <h2 className="mt-2 font-display text-[clamp(1.35rem,6.2vw,2.75rem)] font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] [overflow-wrap:normal] [word-break:normal]">
                        {item.handle}
                      </h2>
                    </div>
                    {item.artworkUrl && (
                      <TrackCoverTile
                        number={item.number}
                        title="activeee"
                        coverUrl={item.artworkUrl}
                        accentColor={item.accent}
                        size="sm"
                      />
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-white/85 tabular-nums">
                    {item.stats.map((stat, idx) => (
                      <Fragment key={stat}>
                        <span>{stat}</span>
                        {idx < item.stats.length - 1 && (
                          <span aria-hidden="true" className="text-white/25">
                            /
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </div>

                  {item.bio && (
                    <p className="mt-3 font-mono text-xs text-white/70 [overflow-wrap:normal] [word-break:normal]">
                      Bio: {item.bio}
                    </p>
                  )}

                  {item.single && (
                    <p className="mt-3 font-mono text-xs font-bold text-[#00FF66]">
                      {item.single}
                    </p>
                  )}

                  {item.spotlight && (
                    <p className="mt-3 font-mono text-xs leading-relaxed text-white/70">
                      Spotlight: {item.spotlight.join(', ')}
                    </p>
                  )}
                </div>

                <div className="mt-8 min-w-0">
                  <div className="mb-5 border border-white/10 bg-[#08080A] p-4">
                    <WaveformGraphic variant="track" animated className="h-9 w-full" />
                  </div>

                  <div className="flex flex-col items-stretch gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="min-w-0 font-mono text-xs leading-relaxed text-white/60 [overflow-wrap:normal] [word-break:normal] sm:truncate">
                      <WrapAtSlashUrl url={item.url} />
                    </span>
                    <span className="green-glow-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider sm:w-auto whitespace-nowrap shrink-0">
                      <span>Open {item.platform}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2) SOUNDCLOUD SPOTLIGHT BREAKDOWN */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div data-reveal-heading>
              <p className="font-mono text-xs tracking-wider text-[#00FF66]">
                SOUNDCLOUD SPOTLIGHT
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.5rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                {soundcloud.handle}
              </h2>
            </div>
            <span className="font-mono text-xs text-white/75 tabular-nums">
              <CountUpValue value="26" suffix=" followers" /> /{' '}
              <CountUpValue value="14" suffix=" tracks" />
            </span>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {soundcloud.spotlight?.map((trackTitle, idx) => (
              <div
                key={trackTitle}
                data-stagger-item
                className="track-row-lift border border-white/15 bg-[#08080A] p-5"
              >
                <p className="font-mono text-xs text-[#00FF66] tabular-nums">
                  0{idx + 1}
                </p>
                <p className="mt-3 font-display text-xl font-extrabold text-white [overflow-wrap:normal] [word-break:normal]">
                  {trackTitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3) SPOTIFY & TIKTOK PROFILE DETAILS */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-stagger-group className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div data-stagger-item className="border border-white/15 bg-black p-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                Spotify
              </p>
              <h3 className="mt-3 font-display text-3xl font-extrabold text-white">
                {spotify.handle}
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-white/15 bg-[#08080A] p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Listeners
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-white tabular-nums">
                    1 monthly listener
                  </p>
                </div>
                <div className="border border-white/15 bg-[#08080A] p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Single
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-[#00FF66] tabular-nums">
                    &ldquo;activeee&rdquo; / 2:01
                  </p>
                </div>
              </div>
            </div>

            <div data-stagger-item className="border border-white/15 bg-black p-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#EF4444]">
                TikTok
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.5rem,6vw,1.875rem)] font-extrabold text-white [overflow-wrap:normal] [word-break:normal]">
                {tiktok.handle}
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-white/15 bg-[#08080A] p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Followers
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-white tabular-nums">
                    <CountUpValue value="2,726" suffix=" followers" />
                  </p>
                </div>
                <div className="border border-white/15 bg-[#08080A] p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Likes
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-[#EC4899] tabular-nums">
                    <CountUpValue value="22.1K" suffix=" likes" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4) VERBATIM PROFILE BIOS */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#EC4899]">
              PROFILE BIOS
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.5rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              BIOS ACROSS PROFILES
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div data-stagger-item className="border border-white/15 bg-[#08080A] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
                BandLab Bio
              </p>
              <p className="mt-3 font-mono text-sm leading-relaxed text-white [overflow-wrap:normal] [word-break:normal]">
                {ARTIST.bioVerbatim}
              </p>
            </div>
            <div data-stagger-item className="border border-white/15 bg-[#08080A] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
                SoundCloud Bio
              </p>
              <p className="mt-3 font-mono text-sm leading-relaxed text-white [overflow-wrap:normal] [word-break:normal]">
                {soundcloud.bio}
              </p>
            </div>
            <div data-stagger-item className="border border-white/15 bg-[#08080A] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#EF4444]">
                TikTok Bio
              </p>
              <p className="mt-3 font-mono text-sm leading-relaxed text-white [overflow-wrap:normal] [word-break:normal]">
                {tiktok.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5) BANDLAB CATALOG CALLOUT (INTERNAL ROUTE) */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div className="flex flex-col items-stretch justify-between gap-6 border border-white/15 bg-black p-6 sm:flex-row sm:items-center lg:p-10">
            <div data-reveal-heading>
              <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
                02 MUSIC
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,6vw,2.5rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                {ARTIST.trackCountLabel} / {ARTIST.totalPlaysLabel}
              </h2>
              <p className="mt-1 font-mono text-xs text-white/65">
                {ARTIST.catalogNote}
              </p>
            </div>

            <a
              href="#/music"
              onClick={handleCatalogClick}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#00FF66] bg-[#08080A] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#00FF66] transition-colors hover:bg-[#00FF66] hover:text-black sm:w-auto whitespace-nowrap"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
