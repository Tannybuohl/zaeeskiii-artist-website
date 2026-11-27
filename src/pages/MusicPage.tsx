import type { MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ARTIST,
  FEATURED_TRACK,
  LATEST_NOV_TRACKS,
  TRACKS,
  TRACK_NOTES,
  type RoutePath,
} from '../data/artist';
import { CountUpValue } from '../components/CountUpValue';
import { TrackCoverTile } from '../components/TrackCoverTile';
import { WaveformGraphic } from '../components/WaveformGraphic';

interface MusicPageProps {
  onNavigate: (route: RoutePath) => void;
}

export function MusicPage({ onNavigate }: MusicPageProps) {
  const topSix = TRACKS.slice(0, 6);

  const handleConnectClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/connect');
  };

  return (
    <div className="w-full overflow-hidden">
      {/* 1) HEADER + STATS */}
      <section className="border-b border-white/15 bg-[#08080A] mosh-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
          <div className="mb-8 flex flex-col items-start gap-4 border-b border-white/15 pb-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <div data-reveal-heading className="min-w-0">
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

          <div className="grid grid-cols-1 border border-white/15 bg-black sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-white/15 p-5 sm:border-r lg:border-b-0">
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Catalog Size
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#00FF66] tabular-nums">
                <CountUpValue value={ARTIST.trackCount} suffix=" tracks" />
              </p>
            </div>
            <div className="border-b border-white/15 p-5 lg:border-b-0 lg:border-r">
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Total Plays
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
                <CountUpValue value={ARTIST.totalPlays} suffix=" plays" />
              </p>
            </div>
            <div className="border-b border-white/15 p-5 sm:border-b-0 sm:border-r">
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Followers
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#8B5CF6] tabular-nums">
                <CountUpValue value={ARTIST.followers} suffix=" followers" />
              </p>
            </div>
            <div className="p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                Format
              </p>
              <p className="mt-2 font-mono text-sm font-bold text-[#EF4444]">
                {ARTIST.catalogNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2) TOP 6 TABLE */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#8B5CF6]">
              MOST PLAYED
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              TOP 6 TRACKS
            </h2>
          </div>

          <div className="border border-white/15 bg-[#08080A]">
            <div className="hidden grid-cols-12 border-b border-white/15 bg-black px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-white/55 lg:grid">
              <span className="col-span-5">Track</span>
              <span className="col-span-2">Genre</span>
              <span className="col-span-1">Plays</span>
              <span className="col-span-2">Date</span>
              <span className="col-span-2 text-right">BandLab</span>
            </div>

            <ol data-stagger-group className="divide-y divide-white/15">
              {topSix.map((track) => (
                <li
                  key={track.number}
                  data-stagger-item
                  className="track-row-lift group grid grid-cols-1 items-start gap-4 px-4 py-5 hover:bg-white/[0.04] sm:px-6 lg:grid-cols-12 lg:items-center"
                >
                  <div className="flex min-w-0 items-center gap-4 lg:col-span-5">
                    <TrackCoverTile
                      number={track.number}
                      title={track.title}
                      coverUrl={track.coverUrl}
                      accentColor={track.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] [overflow-wrap:normal] [word-break:normal]">
                        {track.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-white/60 tabular-nums lg:hidden">
                        {track.genre} / <CountUpValue value={track.plays} suffix=" plays" /> /{' '}
                        {track.date} / {track.duration}
                      </p>
                    </div>
                  </div>

                  <div className="hidden font-mono text-xs text-white/75 lg:col-span-2 lg:block">
                    {track.genre}
                  </div>
                  <div className="hidden font-mono text-sm font-bold text-[#00FF66] tabular-nums lg:col-span-1 lg:block">
                    <CountUpValue value={track.plays} />
                  </div>
                  <div className="hidden font-mono text-xs text-white/75 tabular-nums lg:col-span-2 lg:block">
                    {track.date} / {track.duration}
                  </div>
                  <div className="flex w-full lg:col-span-2 lg:justify-end">
                    <a
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 bg-black px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#00FF66] hover:bg-[#00FF66] hover:text-black lg:w-auto whitespace-nowrap"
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

      {/* 3) FULL CATALOG — ALL 20 TRACKS */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div data-reveal-heading>
              <p className="font-mono text-xs tracking-wider text-[#00FF66]">
                COMPLETE ARCHIVE
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                FULL CATALOG — 20 TRACKS
              </h2>
            </div>
            <span className="font-mono text-xs text-white/70 tabular-nums">
              {ARTIST.trackCountLabel} / {ARTIST.totalPlaysLabel}
            </span>
          </div>

          <div className="border border-white/15 bg-black">
            <div className="hidden grid-cols-12 border-b border-white/15 bg-[#08080A] px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-white/55 lg:grid">
              <span className="col-span-4">No. / Title</span>
              <span className="col-span-2">Genre</span>
              <span className="col-span-1">Plays</span>
              <span className="col-span-2">Date</span>
              <span className="col-span-1">Duration</span>
              <span className="col-span-2 text-right">BandLab</span>
            </div>

            <ol data-stagger-group className="divide-y divide-white/15">
              {TRACKS.map((track) => (
                <li
                  key={track.number}
                  data-stagger-item
                  className="track-row-lift group grid grid-cols-1 items-start gap-4 px-4 py-5 hover:bg-white/[0.04] sm:px-6 lg:grid-cols-12 lg:items-center"
                >
                  <div className="flex min-w-0 items-center gap-4 lg:col-span-4">
                    <TrackCoverTile
                      number={track.number}
                      title={track.title}
                      coverUrl={track.coverUrl}
                      accentColor={track.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#00FF66] [overflow-wrap:normal] [word-break:normal]">
                        {track.title}
                      </h3>
                    </div>
                  </div>

                  {/* Mobile stacked metadata */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs lg:hidden">
                    <span className="text-[#EC4899]">{track.genre}</span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span className="font-bold text-[#00FF66] tabular-nums">
                      <CountUpValue value={track.plays} />
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span className="text-white/80 tabular-nums">{track.date}</span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span className="text-white/80 tabular-nums">{track.duration}</span>
                  </div>

                  {/* Desktop columns */}
                  <div className="hidden font-mono text-xs text-white/80 lg:col-span-2 lg:block">
                    {track.genre}
                  </div>
                  <div className="hidden font-mono text-sm font-bold text-[#00FF66] tabular-nums lg:col-span-1 lg:block">
                    <CountUpValue value={track.plays} />
                  </div>
                  <div className="hidden font-mono text-xs text-white/80 tabular-nums lg:col-span-2 lg:block">
                    {track.date}
                  </div>
                  <div className="hidden font-mono text-xs text-white/80 tabular-nums lg:col-span-1 lg:block">
                    {track.duration}
                  </div>

                  <div className="flex w-full lg:col-span-2 lg:justify-end">
                    <a
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 bg-[#08080A] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#00FF66] hover:bg-[#00FF66] hover:text-black lg:w-auto whitespace-nowrap"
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

      {/* 4) LATEST SECTION (NOV 2026 RELEASES) */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#EC4899]">
              NOV 2026 RELEASES
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              LATEST DROPS
            </h2>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {LATEST_NOV_TRACKS.map((track) => (
              <div
                key={track.number}
                data-stagger-item
                className="track-row-lift group flex min-w-0 flex-col justify-between border border-white/15 bg-[#08080A] p-5 hover:border-[#EC4899]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 font-mono text-xs tabular-nums">
                    <span style={{ color: track.accentColor }} className="font-bold">
                      {track.number} / {track.genre}
                    </span>
                    <span className="text-white/70">{track.date}</span>
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <TrackCoverTile
                      number={track.number}
                      title={track.title}
                      coverUrl={track.coverUrl}
                      accentColor={track.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-extrabold text-white transition-colors group-hover:text-[#00FF66] [overflow-wrap:normal] [word-break:normal]">
                        {track.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#00FF66] tabular-nums">
                        <CountUpValue value={track.plays} suffix=" plays" /> / {track.duration}
                      </p>
                    </div>
                  </div>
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

      {/* 5) TRACK NOTES (REAL DESCRIPTIONS ONLY) */}
      <section
        data-reveal-section
        className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div data-reveal-heading className="mb-8 border-b border-white/15 pb-5">
            <p className="font-mono text-xs tracking-wider text-[#00FF66]">
              TRACK NOTES
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
              ARTIST NOTES
            </h2>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {TRACK_NOTES.map((note) => (
              <div
                key={note.number}
                data-stagger-item
                className="flex min-w-0 flex-col justify-between border border-white/15 bg-black p-6 lg:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 font-mono text-xs tabular-nums">
                    <span style={{ color: note.accentColor }} className="font-bold">
                      {note.number} / {note.genre}
                    </span>
                    <span className="text-white/75">
                      {note.plays} / {note.date} / {note.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold text-white [overflow-wrap:normal] [word-break:normal]">
                    {note.title}
                  </h3>

                  <blockquote className="mt-4 border border-white/10 bg-[#08080A] p-4 font-mono text-base text-white">
                    &ldquo;{note.description}&rdquo;
                  </blockquote>

                  {'reactions' in note && (
                    <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs text-white/75 tabular-nums">
                      <span className="text-[#EC4899]">{note.reactions}</span>
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                      <span className="text-[#8B5CF6]">{note.comments}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <a
                    href={note.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 bg-[#08080A] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#00FF66] hover:bg-[#00FF66] hover:text-black sm:w-auto whitespace-nowrap"
                  >
                    <span>Listen on BandLab</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6) LISTEN ON BANDLAB CALL-TO-ACTION */}
      <section data-reveal-section className="border-b border-white/15 bg-black">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <div className="border border-[#00FF66]/45 bg-[#08080A] p-6 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div data-reveal-heading className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
                  BANDLAB
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.65rem,6vw,2.75rem)] font-extrabold tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
                  STREAM {FEATURED_TRACK.title}
                </h2>
                <p className="mt-2 font-mono text-xs text-white/70 tabular-nums">
                  {FEATURED_TRACK.playsLabel} / {FEATURED_TRACK.date} / {FEATURED_TRACK.duration}
                </p>
                <div className="mt-5 border border-white/10 bg-black p-4">
                  <WaveformGraphic variant="track" animated className="h-10 w-full" />
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <a
                  href={FEATURED_TRACK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="green-glow-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider lg:w-auto whitespace-nowrap"
                >
                  <span>LISTEN ON BANDLAB</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#/connect"
                  onClick={handleConnectClick}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 bg-black px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#8B5CF6] hover:text-[#8B5CF6] lg:w-auto whitespace-nowrap"
                >
                  <span>Direct Connect</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
