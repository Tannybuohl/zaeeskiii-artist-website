import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST, FEATURED_TRACK, TRACKS, VISUAL_ASSETS } from '../data/artist';
import { WaveformGraphic } from './WaveformGraphic';

export function MusicSection() {
  const [backdropFailed, setBackdropFailed] = useState(false);

  return (
    <section
      id="music"
      className="border-b border-white/15 bg-black"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#00FF66]">
              02 MUSIC
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              CATALOG // TRACKS
            </h2>
          </div>
          <p className="font-mono text-xs tracking-wider text-white/75">
            {ARTIST.catalogNote}
          </p>
        </div>

        {/* Featured Track Banner Card: 'in my zone' */}
        <div className="mb-10 grid grid-cols-1 items-stretch border border-[#8B5CF6]/45 bg-[#08080A] lg:grid-cols-12">
          <div className="relative overflow-hidden border-b border-white/15 bg-black lg:col-span-5 lg:border-b-0 lg:border-r">
            {!backdropFailed ? (
              <img
                src={VISUAL_ASSETS.frequencyBackdrop}
                alt="Dark abstract neon oscilloscope waveform for in my zone"
                referrerPolicy="no-referrer"
                onError={() => setBackdropFailed(true)}
                className="h-56 w-full object-cover opacity-90 lg:h-full"
              />
            ) : (
              <div className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-[#08080A] via-[#1B0B2E] to-black p-6 lg:h-full">
                <WaveformGraphic variant="hero" className="w-full" />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex items-center justify-between gap-4 font-mono text-xs tracking-wider">
                <span className="text-[#8B5CF6]">FEATURED // 01</span>
                <span className="text-[#00FF66] tabular-nums">
                  {FEATURED_TRACK.plays}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {FEATURED_TRACK.title}
              </h3>

              <div className="mt-6 border border-white/10 bg-black p-4">
                <WaveformGraphic variant="track" className="h-12 w-full" />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <span className="font-mono text-xs text-white/60">
                {ARTIST.catalogNote}
              </span>
              <a
                href={FEATURED_TRACK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="green-glow-btn inline-flex items-center gap-2 px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap"
              >
                <span>Listen on BandLab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Numbered 6-Track List */}
        <div className="border border-white/15 bg-[#08080A]">
          <div className="hidden grid-cols-12 border-b border-white/15 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-white/50 md:grid">
            <span className="col-span-1">No.</span>
            <span className="col-span-5">Title</span>
            <span className="col-span-3">Plays</span>
            <span className="col-span-3 text-right">BandLab</span>
          </div>

          <ol className="divide-y divide-white/15">
            {TRACKS.map((track) => (
              <li
                key={track.number}
                className="group grid grid-cols-1 items-center gap-4 px-6 py-5 transition-colors duration-150 hover:bg-white/[0.03] md:grid-cols-12"
              >
                <div className="flex items-center gap-4 md:col-span-6">
                  <span
                    className="font-mono text-sm font-bold tabular-nums"
                    style={{ color: track.accentColor }}
                  >
                    {track.number}
                  </span>
                  <span className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#00FF66] sm:text-2xl">
                    {track.title}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-start">
                  <WaveformGraphic
                    variant="compact"
                    accentColor={track.accentColor}
                    className="h-6 w-20 shrink-0 opacity-70 transition-opacity group-hover:opacity-100"
                  />
                  <span className="font-mono text-xs text-white/80 tabular-nums sm:text-sm">
                    {track.plays}
                  </span>
                </div>

                <div className="flex md:col-span-3 md:justify-end">
                  <a
                    href={track.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 bg-black px-4 py-2 font-mono text-xs font-bold text-white transition-all duration-150 hover:border-[#00FF66] hover:bg-[#00FF66] hover:text-black hover:shadow-[0_0_20px_rgba(0,255,102,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0"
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
