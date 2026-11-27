import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST, FEATURED_TRACK, VISUAL_ASSETS } from '../data/artist';
import { WaveformGraphic } from './WaveformGraphic';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [trackImgFailed, setTrackImgFailed] = useState(false);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/15 bg-[#08080A] mosh-grid-bg"
    >
      {/* Subtle Neon Edge Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#8B5CF6]/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-72 w-72 rounded-full bg-[#00FF66]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 py-12 lg:px-12 lg:py-16">
        {/* Top Metadata Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 font-mono text-xs tracking-wider text-white/75">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#00FF66]">01 HERO</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span className="text-white">{ARTIST.location}</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span className="text-[#EC4899]">{ARTIST.genre}</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span>{ARTIST.totalPlaysLabel}</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>{ARTIST.followersLabel}</span>
          </div>
        </div>

        {/* Giant Brutalist Artist Headline */}
        <div className="mb-10">
          <h1 className="brutalist-headline break-words text-[clamp(3.25rem,10.5vw,9.25rem)] uppercase text-white">
            {ARTIST.name}
          </h1>
        </div>

        {/* Split Visual + Featured Track Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Dark Abstract Neon Waveform Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden border border-white/15 bg-black lg:col-span-7">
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
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#08080A] via-[#120A1E] to-black p-8">
                  <WaveformGraphic variant="hero" className="w-full max-w-lg" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
              />
            </div>

            {/* Structural Stats Row inside Visual Frame */}
            <div className="grid grid-cols-2 border-t border-white/15 bg-[#08080A] sm:grid-cols-4">
              <div className="border-b border-r border-white/15 p-4 sm:border-b-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {ARTIST.location}
                </p>
              </div>
              <div className="border-b border-white/15 p-4 sm:border-b-0 sm:border-r">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Genre
                </p>
                <p className="mt-1 text-sm font-medium text-[#EC4899]">
                  {ARTIST.genre}
                </p>
              </div>
              <div className="border-r border-white/15 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Total Plays
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-[#00FF66] tabular-nums">
                  {ARTIST.totalPlaysLabel}
                </p>
              </div>
              <div className="p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Followers
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-white tabular-nums">
                  {ARTIST.followersLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Featured Track Card — 'in my zone' */}
          <div className="flex flex-col justify-between border border-[#00FF66]/45 bg-black p-6 lg:col-span-5 lg:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs tracking-wider">
                <span className="text-[#00FF66]">FEATURED TRACK</span>
                <span className="text-white/60 tabular-nums">
                  {FEATURED_TRACK.number}
                </span>
              </div>

              <div className="mt-6 flex items-start gap-5">
                <div className="h-24 w-24 shrink-0 overflow-hidden border border-white/15 bg-[#08080A] sm:h-28 sm:w-28">
                  {!trackImgFailed ? (
                    <img
                      src={VISUAL_ASSETS.featuredTrackArt}
                      alt="Abstract geometric neon artwork for in my zone"
                      referrerPolicy="no-referrer"
                      onError={() => setTrackImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-black p-3">
                      <WaveformGraphic variant="compact" accentColor="#00FF66" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {FEATURED_TRACK.title}
                  </h2>
                  <p className="mt-2 font-mono text-sm font-bold text-[#00FF66] tabular-nums">
                    {FEATURED_TRACK.plays}
                  </p>
                </div>
              </div>

              <div className="mt-8 border border-white/10 bg-[#08080A] p-4">
                <WaveformGraphic variant="hero" className="h-12 w-full" />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">
              <a
                href={FEATURED_TRACK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="green-glow-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap"
              >
                <span>Listen on BandLab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
