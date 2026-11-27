import { useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';
import {
  ARTIST,
  FEATURED_TRACK,
  PLATFORMS,
  TRACKS,
  VISUAL_ASSETS,
  type RoutePath,
} from '../data/artist';
import { CountUpValue } from '../components/CountUpValue';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { TrackCoverTile } from '../components/TrackCoverTile';
import { WaveformGraphic } from '../components/WaveformGraphic';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleRouteClick = (e: MouseEvent<HTMLAnchorElement>, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  const topSix = TRACKS.slice(0, 6);

  return (
    <div className="w-full overflow-hidden">
      {/* 1) HERO SECTION */}
      <section className="relative w-full overflow-hidden border-b border-white/15 bg-[#08080A] mosh-grid-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#8B5CF6]/15 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/5 h-80 w-80 rounded-full bg-[#00FF66]/12 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
          {/* Top Metadata Strip */}
          <div className="mb-6 flex flex-col gap-2 border-b border-white/15 pb-4 font-mono text-[11px] tracking-wider text-white/75 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:text-xs">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="text-[#00FF66]">01 HOME</span>
              <span aria-hidden="true" className="text-white/25">
                /
              </span>
              <span className="text-white">{ARTIST.location}</span>
              <span aria-hidden="true" className="text-white/25">
                /
              </span>
              <span className="text-[#EC4899]">{ARTIST.genre}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
              <span className="text-[#00FF66]">{ARTIST.totalPlaysLabel}</span>
              <span aria-hidden="true" className="text-white/25">
                /
              </span>
              <span>{ARTIST.followersLabel}</span>
            </div>
          </div>

          {/* Giant Brutalist Artist Headline — Staggered Letter Entrance */}
          <div className="mb-8 min-w-0 sm:mb-10">
            <h1
              aria-label={ARTIST.name}
              className="brutalist-headline max-w-full whitespace-nowrap text-[clamp(2rem,9.4vw,9.25rem)] uppercase text-white [overflow-wrap:normal] [word-break:normal]"
            >
              {ARTIST.name.split('').map((char, idx) => (
                <span key={idx} data-hero-letter className="inline-block">
                  {char}
                </span>
              ))}
            </h1>
          </div>

          {/* Split Visual + Featured Track Grid */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left: Dark Abstract Neon Waveform Panel + Stat Panels */}
            <div className="relative flex min-w-0 flex-col justify-between overflow-hidden border border-white/15 bg-black lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                {!heroImgFailed ? (
                  <img
                    src={VISUAL_ASSETS.heroWaveform}
                    alt="Abstract dark neon audio frequency waves"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-300 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#08080A] via-[#120A1E] to-black p-6 sm:p-8">
                    <WaveformGraphic variant="hero" animated className="w-full max-w-lg" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
                />
              </div>

              <div className="grid grid-cols-1 border-t border-white/15 bg-[#08080A] sm:grid-cols-2 lg:grid-cols-4">
                <div className="min-w-0 border-b border-white/15 p-4 sm:border-r sm:p-5 lg:border-b-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Location
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {ARTIST.location}
                  </p>
                </div>
                <div className="min-w-0 border-b border-white/15 p-4 sm:p-5 lg:border-b-0 lg:border-r">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Genre
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-[#EC4899]">
                    {ARTIST.genre}
                  </p>
                </div>
                <div className="min-w-0 border-b border-white/15 p-4 sm:border-b-0 sm:border-r sm:p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Plays
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-[#00FF66] tabular-nums">
                    <CountUpValue value={ARTIST.totalPlays} suffix=" plays" />
                  </p>
                </div>
                <div className="min-w-0 p-4 sm:p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Followers
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-white tabular-nums">
                    <CountUpValue value={ARTIST.followers} suffix=" followers" />
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Featured Track Card — 'in my zone' */}
            <div className="group flex min-w-0 flex-col justify-between border border-[#00FF66]/45 bg-black p-5 sm:p-6 lg:col-span-5 lg:p-8">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-4 font-mono text-xs tracking-wider">
                  <span className="text-[#00FF66]">FEATURED TRACK</span>
                  <span className="text-white/60 tabular-nums">
                    {FEATURED_TRACK.number}
                  </span>
                </div>

                <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
                  <div data-hero-cover className="shrink-0">
                    <TrackCoverTile
                      number={FEATURED_TRACK.number}
                      title={FEATURED_TRACK.title}
                      genre={FEATURED_TRACK.genre}
                      coverUrl={FEATURED_TRACK.coverUrl}
                      accentColor={FEATURED_TRACK.accentColor}
                      size="md"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-[clamp(1.65rem,7vw,2.25rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                      {FEATURED_TRACK.title}
                    </h2>
                    <p className="mt-2 font-mono text-sm font-bold text-[#00FF66] tabular-nums">
                      <CountUpValue value={FEATURED_TRACK.plays} suffix=" plays" />
                    </p>
                    <p className="mt-1 font-mono text-xs text-white/65 tabular-nums">
                      {FEATURED_TRACK.date} / {FEATURED_TRACK.duration}
                    </p>
                  </div>
                </div>

                <div className="hero-waveform-pulse mt-6 border border-white/10 bg-[#08080A] p-4 sm:mt-8">
                  <WaveformGraphic variant="hero" animated className="h-12 w-full sm:h-14" />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5 sm:mt-8 sm:pt-6">
                <a
                  href={FEATURED_TRACK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="green-glow-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                >
                  <span>LISTEN ON BANDLAB</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEON MARQUEE STRIP */}
      <MarqueeStrip />

      {/* 2) STATS STRIP */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-12 lg:py-12">
          <div
            data-stagger-group
            className="grid grid-cols-1 border border-white/15 bg-[#08080A] sm:grid-cols-2 lg:grid-cols-5"
          >
            <div
              data-stagger-item
              className="min-w-0 border-b border-white/15 p-5 sm:border-r lg:border-b-0"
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
              className="min-w-0 border-b border-white/15 p-5 lg:border-b-0 lg:border-r"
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
              className="min-w-0 border-b border-white/15 p-5 sm:border-r lg:border-b-0"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Following
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#8B5CF6] tabular-nums">
                <CountUpValue value={ARTIST.following} suffix=" following" />
              </p>
            </div>
            <div
              data-stagger-item
              className="min-w-0 border-b border-white/15 p-5 sm:border-b-0 lg:border-r"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Catalog
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#EC4899] tabular-nums">
                <CountUpValue value={ARTIST.trackCount} suffix=" tracks" />
              </p>
            </div>
            <div data-stagger-item className="min-w-0 p-5 sm:col-span-2 lg:col-span-1">
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Origin
              </p>
              <p className="mt-2 font-display text-xl font-bold text-white">
                {ARTIST.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3) FEATURED "IN MY ZONE" DEEP SPOTLIGHT */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div data-reveal-heading>
              <p className="font-mono text-xs tracking-wider text-[#00FF66]">
                FEATURED SPOTLIGHT
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,6vw,3rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                {FEATURED_TRACK.title}
              </h2>
            </div>
            <span className="font-mono text-xs tracking-wider text-white/65 tabular-nums">
              {FEATURED_TRACK.date} / {FEATURED_TRACK.duration}
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="group lg:col-span-5">
              <TrackCoverTile
                number={FEATURED_TRACK.number}
                title={FEATURED_TRACK.title}
                genre={FEATURED_TRACK.genre}
                coverUrl={FEATURED_TRACK.coverUrl}
                accentColor={FEATURED_TRACK.accentColor}
                size="lg"
              />
            </div>

            <div className="flex min-w-0 flex-col justify-between border border-white/15 bg-black p-5 sm:p-8 lg:col-span-7">
              <div className="min-w-0">
                <div className="border-b border-white/15 pb-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                    Description
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    &ldquo;{FEATURED_TRACK.description}&rdquo;
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="border border-white/15 bg-[#08080A] p-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                      Plays
                    </p>
                    <p className="mt-1.5 font-mono text-lg font-bold text-[#00FF66] tabular-nums">
                      <CountUpValue value={FEATURED_TRACK.plays} suffix=" plays" />
                    </p>
                  </div>
                  <div className="border border-white/15 bg-[#08080A] p-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                      Duration
                    </p>
                    <p className="mt-1.5 font-mono text-lg font-bold text-white tabular-nums">
                      {FEATURED_TRACK.duration}
                    </p>
                  </div>
                  <div className="border border-white/15 bg-[#08080A] p-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                      Reactions
                    </p>
                    <p className="mt-1.5 font-mono text-lg font-bold text-[#EC4899] tabular-nums">
                      <CountUpValue value="1.72K" suffix=" reactions" />
                    </p>
                  </div>
                  <div className="border border-white/15 bg-[#08080A] p-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                      Comments
                    </p>
                    <p className="mt-1.5 font-mono text-lg font-bold text-[#8B5CF6] tabular-nums">
                      <CountUpValue value="217" suffix=" comments" />
                    </p>
                  </div>
                </div>

                <div className="mt-6 border border-white/10 bg-[#08080A] p-4">
                  <WaveformGraphic variant="track" animated className="h-12 w-full" />
                </div>
              </div>

              <div className="mt-6 flex flex-col items-stretch gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs text-white/65 tabular-nums">
                  {FEATURED_TRACK.date} / {FEATURED_TRACK.genre}
                </span>
                <a
                  href={FEATURED_TRACK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="green-glow-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider sm:w-auto whitespace-nowrap"
                >
                  <span>LISTEN ON BANDLAB</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4) TOP TRACKS PREVIEW (TOP 6) */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-end">
            <div data-reveal-heading>
              <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
                TOP TRACKS PREVIEW
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                TOP 6 TRACKS
              </h2>
            </div>
            <a
              href="#/music"
              onClick={(e) => handleRouteClick(e, '/music')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#00FF66] bg-[#08080A] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#00FF66] transition-colors hover:bg-[#00FF66] hover:text-black sm:w-auto whitespace-nowrap"
            >
              <span>View All 20 Tracks</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {topSix.map((track) => (
              <div
                key={track.number}
                data-stagger-item
                className="track-row-lift group flex min-w-0 flex-col justify-between border border-white/15 bg-[#08080A] p-5 hover:border-[#00FF66]/60"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <TrackCoverTile
                      number={track.number}
                      title={track.title}
                      coverUrl={track.coverUrl}
                      accentColor={track.accentColor}
                      size="sm"
                    />
                    <div className="text-right font-mono text-xs tabular-nums">
                      <p className="font-bold text-[#00FF66]">
                        <CountUpValue value={track.plays} suffix=" plays" />
                      </p>
                      <p className="mt-1 text-white/60">{track.genre}</p>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] [overflow-wrap:normal] [word-break:normal]">
                    {track.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-white/65 tabular-nums">
                    {track.date} / {track.duration}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <a
                    href={track.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/20 bg-black px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#00FF66] hover:bg-[#00FF66] hover:text-black whitespace-nowrap"
                  >
                    <span>Listen on BandLab</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) ABOUT TEASER */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-end">
            <div data-reveal-heading>
              <p className="font-mono text-xs tracking-wider text-[#EC4899]">
                03 ABOUT
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                SOUND &amp; BIO
              </h2>
            </div>
            <a
              href="#/about"
              onClick={(e) => handleRouteClick(e, '/about')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 bg-black px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#EC4899] hover:text-[#EC4899] sm:w-auto whitespace-nowrap"
            >
              <span>Full About Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-[#00FF66]/45 bg-black p-6 lg:col-span-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
                Bio
              </p>
              <blockquote className="mt-4 font-mono text-[clamp(1rem,4.2vw,1.6rem)] leading-relaxed text-white [overflow-wrap:normal] [word-break:normal]">
                {ARTIST.bioVerbatim}
              </blockquote>
            </div>

            <div className="border border-white/15 bg-black p-6 lg:col-span-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                Sound
              </p>
              <p className="mt-4 text-xl font-semibold leading-relaxed text-white [overflow-wrap:normal] [word-break:normal] sm:text-2xl">
                {ARTIST.soundDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6) PLATFORMS STRIP */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#00FF66]">
              PLATFORMS
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.5rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              WHERE TO LISTEN &amp; FOLLOW
            </h2>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {PLATFORMS.map((platform) => {
              const cardContent = (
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
                    className="track-row-lift group flex min-h-[160px] flex-col justify-between border border-white/15 bg-[#08080A] p-5 transition-colors hover:border-[#00FF66]"
                  >
                    {cardContent}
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
                  className="track-row-lift group flex min-h-[160px] flex-col justify-between border border-white/15 bg-[#08080A] p-5 transition-colors hover:border-[#00FF66]"
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7) CONNECT CALL-TO-ACTION */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div className="flex flex-col items-stretch justify-between gap-6 border border-[#00FF66]/45 bg-black p-6 sm:flex-row sm:items-center lg:p-10">
            <div data-reveal-heading className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                04 CONNECT
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.65rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                DIRECT CONNECT
              </h2>
              <p className="mt-2 font-mono text-xs text-white/70">
                Instagram / SoundCloud / Spotify / TikTok
              </p>
            </div>

            <a
              href="#/connect"
              onClick={(e) => handleRouteClick(e, '/connect')}
              className="green-glow-btn inline-flex min-h-[44px] w-full items-center justify-center gap-3 px-7 py-4 font-mono text-xs font-bold uppercase tracking-wider sm:w-auto whitespace-nowrap shrink-0"
            >
              <span>Go to Connect</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
