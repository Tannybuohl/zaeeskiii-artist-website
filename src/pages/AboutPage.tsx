import { ARTIST } from '../data/artist';
import { WaveformGraphic } from '../components/WaveformGraphic';

export function AboutPage() {
  return (
    <section className="border-b border-white/15 bg-[#08080A] mosh-grid-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12 lg:py-16">
        {/* Page Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#EC4899]">
              03 ABOUT
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              {ARTIST.name}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider text-white/75 tabular-nums">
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
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Quote Box — Bio Word for Word */}
            <div className="border border-[#00FF66]/45 bg-black p-6 lg:p-10">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#00FF66]">
                Bio
              </p>
              <blockquote className="mt-5 font-mono text-xl leading-relaxed text-white sm:text-3xl">
                {ARTIST.bioVerbatim}
              </blockquote>
            </div>

            {/* Sound Panel */}
            <div className="border border-white/15 bg-black p-6 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#8B5CF6]">
                  Sound
                </p>
                <WaveformGraphic
                  variant="compact"
                  accentColor="#8B5CF6"
                  className="h-5 w-20"
                />
              </div>
              <p className="mt-5 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                {ARTIST.soundDescription}
              </p>
            </div>

            {/* Origin & Stats Panel */}
            <div className="grid grid-cols-1 border border-white/15 bg-black sm:grid-cols-3">
              <div className="border-b border-white/15 p-6 sm:border-b-0 sm:border-r">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Origin
                </p>
                <p className="mt-2 font-display text-xl font-bold text-white">
                  {ARTIST.location}
                </p>
              </div>
              <div className="border-b border-white/15 p-6 sm:border-b-0 sm:border-r">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Total Plays
                </p>
                <p className="mt-2 font-mono text-xl font-bold text-[#00FF66] tabular-nums">
                  {ARTIST.totalPlaysLabel}
                </p>
              </div>
              <div className="p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Followers
                </p>
                <p className="mt-2 font-mono text-xl font-bold text-white tabular-nums">
                  {ARTIST.followersLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Influences, Favourite Genres, Talents */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Influences (01–04 ONLY) */}
            <div className="border border-white/15 bg-black p-6 lg:p-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#EF4444]">
                Influences
              </p>
              <ol className="mt-5 divide-y divide-white/15 border-y border-white/15">
                {ARTIST.influences.map((influence) => (
                  <li
                    key={influence.number}
                    className="flex items-center justify-between py-4 transition-colors hover:text-[#00FF66]"
                  >
                    <span className="font-display text-2xl font-bold tracking-tight">
                      {influence.name}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#EC4899] tabular-nums">
                      {influence.number}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Favourite Genres */}
            <div className="border border-white/15 bg-black p-6 lg:p-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#EC4899]">
                Favourite Genres
              </p>
              <div className="mt-5 grid grid-cols-2 border border-white/15">
                {ARTIST.favouriteGenres.map((genre, idx) => (
                  <div
                    key={genre}
                    className={`p-4 font-display text-lg font-bold text-white ${
                      idx % 2 === 0 ? 'border-r border-white/15' : ''
                    } ${idx < 2 ? 'border-b border-white/15' : ''}`}
                  >
                    {genre}
                  </div>
                ))}
              </div>
            </div>

            {/* Talents */}
            <div className="border border-white/15 bg-black p-6 lg:p-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#00FF66]">
                Talents
              </p>
              <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
                {ARTIST.talents.map((talent, idx) => (
                  <li
                    key={talent}
                    className="flex items-center justify-between py-3.5"
                  >
                    <span className="font-display text-xl font-bold text-white">
                      {talent}
                    </span>
                    <span className="font-mono text-xs text-white/50 tabular-nums">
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
