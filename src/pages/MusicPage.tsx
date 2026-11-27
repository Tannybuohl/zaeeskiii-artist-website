import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST, FEATURED_TRACK, TRACKS, VISUAL_ASSETS } from '../data/artist';
import { WaveformGraphic } from '../components/WaveformGraphic';

export function MusicPage() {
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [featuredArtFailed, setFeaturedArtFailed] = useState(false);

  return (
    <section className="w-full overflow-hidden border-b border-white/15 bg-[#08080A] mosh-grid-bg">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
        {/* Page Header */}
        <div className="mb-8 flex flex-col items-start gap-4 border-b border-white/15 pb-6 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-wider text-[#00FF66]">
              02 MUSIC
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.75rem,7.2vw,3.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              CATALOG // TRACKS
            </h1>
          </div>
          <p className="border border-[#EF4444]/50 bg-black px-4 py-2 font-mono text-xs font-bold tracking-wider text-[#EF4444]">
            {ARTIST.catalogNote}
          </p>
        </div>

        {/* Featured 'in my zone' Card */}
        <div className="mb-8 grid grid-cols-1 items-stretch border border-[#00FF66]/45 bg-black sm:mb-12 lg:grid-cols-12">
          <div className="relative min-w-0 overflow-hidden border-b border-white/15 bg-black lg:col-span-5 lg:border-b-0 lg:border-r">
            {!backdropFailed ? (
              <img
                src={VISUAL_ASSETS.frequencyBackdrop}
                alt="Dark abstract neon oscilloscope waveform for in my zone"
                referrerPolicy="no-referrer"
                onError={() => setBackdropFailed(true)}
                className="h-52 w-full object-cover opacity-90 sm:h-64 lg:h-full"
              />
            ) : (
              <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-[#08080A] via-[#1B0B2E] to-black p-6 sm:h-64 lg:h-full">
                <WaveformGraphic variant="hero" className="w-full" />
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-6 lg:col-span-7 lg:p-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 font-mono text-xs tracking-wider">
                <span className="text-[#8B5CF6]">FEATURED // {FEATURED_TRACK.number}</span>
                <span className="text-white/75 tabular-nums">
                  {FEATURED_TRACK.date}
                </span>
              </div>

              <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                <div className="h-24 w-24 shrink-0 overflow-hidden border border-white/15 bg-[#08080A]">
                  {!featuredArtFailed ? (
                    <img
                      src={VISUAL_ASSETS.featuredTrackArt}
                      alt="Abstract neon artwork for in my zone"
                      referrerPolicy="no-referrer"
                      onError={() => setFeaturedArtFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-2">
                      <WaveformGraphic variant="compact" accentColor="#00FF66" />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <h2 className="font-display text-[clamp(1.65rem,7vw,3rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                    {FEATURED_TRACK.title}
                  </h2>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wider tabular-nums">
                    <span className="font-bold text-[#00FF66]">
                      {FEATURED_TRACK.plays}
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span className="text-white/80">{FEATURED_TRACK.date}</span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span className="text-white/80">{FEATURED_TRACK.duration}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border border-white/10 bg-[#08080A] p-4 sm:mt-8">
                <WaveformGraphic variant="track" className="h-12 w-full" />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-4 border-t border-white/15 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
              <span className="font-mono text-xs text-white/65">
                {ARTIST.catalogNote}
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

        {/* All 6 Tracks — Stacked on Mobile, Tabular Grid on Desktop */}
        <div className="border border-white/15 bg-black">
          <div className="hidden grid-cols-12 border-b border-white/15 bg-[#08080A] px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-white/55 lg:grid">
            <span className="col-span-1">No.</span>
            <span className="col-span-4">Title</span>
            <span className="col-span-2">Plays</span>
            <span className="col-span-2">Date</span>
            <span className="col-span-1">Duration</span>
            <span className="col-span-2 text-right">BandLab</span>
          </div>

          <ol className="divide-y divide-white/15">
            {TRACKS.map((track) => (
              <li
                key={track.number}
                className="group grid grid-cols-1 items-start gap-4 px-4 py-5 transition-colors duration-150 hover:bg-white/[0.03] sm:px-6 sm:py-6 lg:grid-cols-12 lg:items-center"
              >
                {/* Track Number + Title */}
                <div className="flex min-w-0 items-center gap-4 lg:col-span-5">
                  <span
                    className="w-7 shrink-0 font-mono text-base font-bold tabular-nums"
                    style={{ color: track.accentColor }}
                  >
                    {track.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[clamp(1.35rem,5.5vw,1.5rem)] font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] [overflow-wrap:normal] [word-break:normal]">
                      {track.title}
                    </h3>
                  </div>
                </div>

                {/* Mobile Stacked Metadata Row (Plays / Date / Duration) */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:hidden">
                  <span className="font-mono text-sm font-bold text-[#00FF66] tabular-nums">
                    {track.plays}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                  <span className="font-mono text-xs text-white/80 tabular-nums">
                    {track.date}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                  <span className="font-mono text-xs text-white/80 tabular-nums">
                    {track.duration}
                  </span>
                </div>

                {/* Desktop Columns for Plays, Date, Duration */}
                <div className="hidden min-w-0 items-center gap-3 lg:col-span-2 lg:flex">
                  <WaveformGraphic
                    variant="compact"
                    accentColor={track.accentColor}
                    className="hidden h-5 w-14 shrink-0 opacity-75 transition-opacity group-hover:opacity-100 xl:block"
                  />
                  <span className="font-mono text-sm font-bold text-[#00FF66] tabular-nums">
                    {track.plays}
                  </span>
                </div>

                <div className="hidden font-mono text-sm text-white/80 tabular-nums lg:col-span-2 lg:block">
                  {track.date}
                </div>

                <div className="hidden font-mono text-sm text-white/80 tabular-nums lg:col-span-1 lg:block">
                  {track.duration}
                </div>

                {/* BandLab Link */}
                <div className="flex w-full lg:col-span-2 lg:justify-end">
                  <a
                    href={track.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 bg-[#08080A] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all duration-150 hover:border-[#00FF66] hover:bg-[#00FF66] hover:text-black hover:shadow-[0_0_20px_rgba(0,255,102,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] sm:w-auto whitespace-nowrap shrink-0"
                  >
                    <span>Listen on BandLab</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
