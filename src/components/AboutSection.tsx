import { ARTIST } from '../data/artist';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/15 bg-[#08080A] mosh-grid-bg"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#EC4899]">
              03 ABOUT
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {ARTIST.name}
            </h2>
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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Verbatim Bio Quote Box & Sound */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Quote Box — Verbatim Bio */}
            <div className="border border-[#00FF66]/40 bg-black p-6 lg:p-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#00FF66]">
                Bio
              </p>
              <blockquote className="mt-4 font-mono text-lg leading-relaxed text-white sm:text-2xl">
                {ARTIST.bioVerbatim}
              </blockquote>
            </div>

            {/* Sound Description */}
            <div className="border border-white/15 bg-black p-6 lg:p-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#8B5CF6]">
                Sound
              </p>
              <p className="mt-4 text-xl font-medium leading-relaxed text-white/95 sm:text-2xl">
                {ARTIST.soundDescription}
              </p>
            </div>
          </div>

          {/* Right Column: Influences (4 exact names) + Artist Facts */}
          <div className="flex flex-col justify-between border border-white/15 bg-black p-6 lg:col-span-5 lg:p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#EF4444]">
                Influences
              </p>
              <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
                {ARTIST.influences.map((influence, index) => (
                  <li
                    key={influence}
                    className="flex items-center justify-between py-4 transition-colors hover:text-[#00FF66]"
                  >
                    <span className="font-display text-2xl font-bold tracking-tight">
                      {influence}
                    </span>
                    <span className="font-mono text-xs text-white/45 tabular-nums">
                      0{index + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Origin
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {ARTIST.location}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Total Plays
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-[#00FF66] tabular-nums">
                  {ARTIST.totalPlaysLabel}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Followers
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-white tabular-nums">
                  {ARTIST.followersLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
