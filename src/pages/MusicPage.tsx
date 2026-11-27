import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST, FEATURED_TRACK, TRACKS, VISUAL_ASSETS } from '../data/artist';
import { WaveformGraphic } from '../components/WaveformGraphic';

export function MusicPage() {
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [featuredArtFailed, setFeaturedArtFailed] = useState(false);

  return (
    <section className="border-b border-white/15 bg-[#08080A] mosh-grid-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12 lg:py-16">
        {/* Page Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#00FF66]">
              02 MUSIC
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              CATALOG // TRACKS
            </h1>
          </div>
          <p className="border border-[#EF4444]/50 bg-black px-4 py-2 font-mono text-xs font-bold tracking-wider text-[#EF4444]">
            {ARTIST.catalogNote}
          </p>
        </div>

        {/* Featured 'in my zone' Card */}
        <div className="mb-12 grid grid-cols-1 items-stretch border border-[#00FF66]/45 bg-black lg:grid-cols-12">
          <div className="relative overflow-hidden border-b border-white/15 bg-black lg:col-span-5 lg:border-b-0 lg:border-r">
            {!backdropFailed ? (
              <img
                src={VISUAL_ASSETS.frequencyBackdrop}
                alt="Dark abstract neon oscilloscope waveform for in my zone"
                referrerPolicy="no-referrer"
                onError={() => setBackdropFailed(true)}
                className="h-64 w-full object-cover opacity-90 lg:h-full"
              />
            ) : (
              <div className="flex h-64 w-full items-center justify-center bg-gradient-to-br from-[#08080A] via-[#1B0B2E] to-black p-6 lg:h-full">
                <WaveformGraphic variant="hero" className="w-full" />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 font-mono text-xs tracking-wider">
                <span className="text-[#8B5CF6]">FEATURED // {FEATURED_TRACK.number}</span>
                <span className="text-white/75 tabular-nums">
                  {FEATURED_TRACK.date}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <div className="h-20 w-20 shrink-0 overflow-hidden border border-white/15 bg-[#08080A] sm:h-24 sm:w-24">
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

                <div>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {FEATURED_TRACK.title}
                  </h2>
                  <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs tracking-wider tabular-nums">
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

              <div className="mt-8 border border-white/10 bg-[#08080A] p-4">
                <WaveformGraphic variant="track" className="h-12 w-full" />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <span className="font-mono text-xs text-white/65">
                {ARTIST.catalogNote}
              </span>
              <a
                href={FEATURED_TRACK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="green-glow-btn inline-flex items-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap"
              >
                <span>LISTEN ON BANDLAB</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* All 6 Tracks — Numbered Rows/Cards */}
        <div className="border border-white/15 bg-black">
          <div className="hidden grid-cols-12 border-b border-white/15 bg-[#08080A] px-6 py-3.5 font-mono text-[11px] uppercase tracking-wider text-white/55 lg:grid">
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
                className="group grid grid-cols-1 items-center gap-4 px-6 py-6 transition-colors duration-150 hover:bg-white/[0.03] lg:grid-cols-12"
              >
                {/* Track Number + Title */}
                <div className="flex items-center gap-5 lg:col-span-5">
                  <span
                    className="w-8 shrink-0 font-mono text-base font-bold tabular-nums"
                    style={{ color: track.accentColor }}
                  >
                    {track.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66]">
                      {track.title}
                    </h3>
                  </div>
                </div>

                {/* Plays + Waveform */}
                <div className="flex items-center gap-3 lg:col-span-2">
                  <WaveformGraphic
                    variant="compact"
                    accentColor={track.accentColor}
                    className="h-5 w-14 shrink-0 opacity-75 transition-opacity group-hover:opacity-100 lg:hidden xl:block"
                  />
                  <span className="font-mono text-xs font-bold text-[#00FF66] tabular-nums sm:text-sm">
                    {track.plays}
                  </span>
                </div>

                {/* Date */}
                <div className="font-mono text-xs text-white/80 tabular-nums sm:text-sm lg:col-span-2">
                  <span className="mr-2 text-white/40 lg:hidden">Date:</span>
                  {track.date}
                </div>

                {/* Duration */}
                <div className="font-mono text-xs text-white/80 tabular-nums sm:text-sm lg:col-span-1">
                  <span className="mr-2 text-white/40 lg:hidden">Duration:</span>
                  {track.duration}
                </div>

                {/* BandLab Link */}
                <div className="flex lg:col-span-2 lg:justify-end">
                  <a
                    href={track.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 bg-[#08080A] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all duration-150 hover:border-[#00FF66] hover:bg-[#00FF66] hover:text-black hover:shadow-[0_0_20px_rgba(0,255,102,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0"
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
