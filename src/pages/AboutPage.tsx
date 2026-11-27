import { ARTIST } from '../data/artist';
import { WaveformGraphic } from '../components/WaveformGraphic';

export function AboutPage() {
  return (
    <section className="w-full overflow-hidden border-b border-white/15 bg-[#08080A] mosh-grid-bg">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
        {/* Page Header */}
        <div className="mb-8 flex flex-col items-start gap-4 border-b border-white/15 pb-6 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="min-w-0">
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

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Verbatim Bio Quote Box + Sound + Stats */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
            {/* Quote Box — Bio Word for Word */}
            <div className="min-w-0 border border-[#00FF66]/45 bg-black p-5 sm:p-6 lg:p-10">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
                Bio
              </p>
              <blockquote className="mt-4 font-mono text-[clamp(1rem,4.5vw,1.875rem)] leading-relaxed text-white [overflow-wrap:normal] [word-break:normal] sm:mt-5">
                {ARTIST.bioVerbatim}
              </blockquote>
            </div>

            {/* Sound Panel */}
            <div className="min-w-0 border border-white/15 bg-black p-5 sm:p-6 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                  Sound
                </p>
                <WaveformGraphic
                  variant="compact"
                  accentColor="#8B5CF6"
                  className="h-5 w-20 shrink-0"
                />
              </div>
              <p className="mt-4 text-xl font-semibold leading-snug text-white [overflow-wrap:normal] [word-break:normal] sm:mt-5 sm:text-2xl lg:text-3xl">
                {ARTIST.soundDescription}
              </p>
            </div>

            {/* Origin & Stats Panel */}
            <div className="grid grid-cols-1 border border-white/15 bg-black sm:grid-cols-3">
              <div className="min-w-0 border-b border-white/15 p-5 sm:border-b-0 sm:border-r sm:p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                  Origin
                </p>
                <p className="mt-2 font-display text-xl font-bold text-white">
                  {ARTIST.location}
                </p>
              </div>
              <div className="min-w-0 border-b border-white/15 p-5 sm:border-b-0 sm:border-r sm:p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                  Total Plays
                </p>
                <p className="mt-2 font-mono text-xl font-bold text-[#00FF66] tabular-nums">
                  {ARTIST.totalPlaysLabel}
                </p>
              </div>
              <div className="min-w-0 p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-white/55">
                  Followers
                </p>
                <p className="mt-2 font-mono text-xl font-bold text-white tabular-nums">
                  {ARTIST.followersLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Influences, Favourite Genres, Talents */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            {/* Influences (01–04 ONLY) */}
            <div className="min-w-0 border border-white/15 bg-black p-5 sm:p-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#EF4444]">
                Influences
              </p>
              <ol className="mt-5 divide-y divide-white/15 border-y border-white/15">
                {ARTIST.influences.map((influence) => (
                  <li
                    key={influence.number}
                    className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#00FF66]"
                  >
                    <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {influence.name}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#EC4899] tabular-nums shrink-0">
                      {influence.number}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Favourite Genres */}
            <div className="min-w-0 border border-white/15 bg-black p-5 sm:p-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#EC4899]">
                Favourite Genres
              </p>
              <div className="mt-5 grid grid-cols-1 border border-white/15 sm:grid-cols-2">
                {ARTIST.favouriteGenres.map((genre, idx) => (
                  <div
                    key={genre}
                    className={`p-4 font-display text-lg font-bold text-white ${
                      idx < 3 ? 'border-b border-white/15' : ''
                    } ${idx % 2 === 0 ? 'sm:border-r sm:border-white/15' : ''} ${
                      idx >= 2 ? 'sm:border-b-0' : ''
                    }`}
                  >
                    {genre}
                  </div>
                ))}
              </div>
            </div>

            {/* Talents */}
            <div className="min-w-0 border border-white/15 bg-black p-5 sm:p-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00FF66]">
                Talents
              </p>
              <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
                {ARTIST.talents.map((talent, idx) => (
                  <li
                    key={talent}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="font-display text-xl font-bold text-white">
                      {talent}
                    </span>
                    <span className="font-mono text-xs text-white/50 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
