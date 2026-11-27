import { useEffect, useState } from 'react';

interface TrackCoverTileProps {
  number: string;
  title: string;
  genre?: string;
  coverUrl?: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TrackCoverTile({
  number,
  title,
  genre,
  coverUrl,
  accentColor = '#00FF66',
  size = 'md',
}: TrackCoverTileProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [coverUrl]);

  const showImage = Boolean(coverUrl) && !imgFailed;

  if (size === 'sm') {
    if (showImage) {
      return (
        <div
          className="track-cover-tile h-16 w-16 shrink-0 overflow-hidden border bg-[#08080A]"
          style={{ borderColor: `${accentColor}66` }}
        >
          <img
            src={coverUrl}
            alt={`${title} cover art`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="track-cover-img h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <div
        className="track-cover-tile flex h-16 w-16 shrink-0 flex-col justify-between border bg-[#08080A] p-2"
        style={{ borderColor: `${accentColor}66` }}
        aria-hidden="true"
      >
        <span
          className="font-mono text-xs font-bold leading-none tabular-nums"
          style={{ color: accentColor }}
        >
          {number}
        </span>
        <span className="truncate font-display text-[11px] font-extrabold uppercase leading-none text-white">
          {title}
        </span>
      </div>
    );
  }

  if (size === 'lg') {
    if (showImage) {
      return (
        <div
          className="track-cover-tile relative aspect-square min-h-[240px] w-full overflow-hidden border bg-black lg:aspect-auto lg:h-full"
          style={{ borderColor: `${accentColor}66` }}
        >
          <img
            src={coverUrl}
            alt={`${title} cover art`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="track-cover-img h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <div
        className="track-cover-tile relative flex min-h-[240px] w-full flex-col justify-between overflow-hidden border bg-black p-6 sm:p-8 lg:h-full"
        style={{ borderColor: `${accentColor}66` }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mosh-grid-bg opacity-65"
        />
        <div className="relative flex items-center justify-between gap-4 border-b border-white/15 pb-4 font-mono text-xs tracking-wider">
          <span style={{ color: accentColor }} className="font-bold tabular-nums">
            TRACK {number}
          </span>
          {genre && <span className="text-white/75">{genre}</span>}
        </div>

        <div className="relative my-6">
          <p
            className="font-mono text-[clamp(3rem,8vw,5.5rem)] font-bold leading-none tabular-nums"
            style={{ color: accentColor }}
          >
            {number}
          </p>
          <p className="mt-3 font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-white [overflow-wrap:normal] [word-break:normal]">
            {title}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="relative h-1 w-full"
          style={{
            background: `linear-gradient(90deg, ${accentColor}, #8B5CF6, #EC4899)`,
          }}
        />
      </div>
    );
  }

  if (showImage) {
    return (
      <div
        className="track-cover-tile h-28 w-28 shrink-0 overflow-hidden border bg-[#08080A]"
        style={{ borderColor: `${accentColor}77` }}
      >
        <img
          src={coverUrl}
          alt={`${title} cover art`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="track-cover-img h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="track-cover-tile flex h-28 w-28 shrink-0 flex-col justify-between border bg-[#08080A] p-3"
      style={{ borderColor: `${accentColor}77` }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-xs font-bold tabular-nums">
        <span style={{ color: accentColor }}>{number}</span>
        <span className="h-1.5 w-4" style={{ backgroundColor: accentColor }} />
      </div>
      <div>
        {genre && (
          <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
            {genre}
          </p>
        )}
        <p className="mt-1 line-clamp-2 font-display text-sm font-extrabold leading-tight text-white">
          {title}
        </p>
      </div>
    </div>
  );
}
