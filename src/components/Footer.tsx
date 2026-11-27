import { ARTIST } from '../data/artist';

export function Footer() {
  return (
    <footer className="w-full bg-[#08080A]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-3 px-4 py-8 font-mono text-xs tracking-wider text-white/75 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-12">
        <span className="font-display text-base font-extrabold tracking-tight text-white">
          {ARTIST.name}
        </span>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 tabular-nums">
          <span>{ARTIST.location}</span>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span className="text-[#00FF66]">{ARTIST.totalPlaysLabel}</span>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span>{ARTIST.followersLabel}</span>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span>{ARTIST.trackCountLabel}</span>
        </div>
      </div>
    </footer>
  );
}
