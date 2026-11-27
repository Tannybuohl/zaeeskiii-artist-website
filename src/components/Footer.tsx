import { ARTIST } from '../data/artist';

export function Footer() {
  return (
    <footer className="bg-[#08080A]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-8 font-mono text-xs tracking-wider text-white/75 lg:px-12">
        <span className="font-display text-base font-extrabold tracking-tight text-white">
          {ARTIST.name}
        </span>

        <div className="flex flex-wrap items-center gap-3 tabular-nums">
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
    </footer>
  );
}
