const MARQUEE_ITEMS = [
  'ZAEESKIII • DALLAS • MOSHPIT •',
  'ZAEESKIII • DALLAS • MOSHPIT •',
  'ZAEESKIII • DALLAS • MOSHPIT •',
  'ZAEESKIII • DALLAS • MOSHPIT •',
  'ZAEESKIII • DALLAS • MOSHPIT •',
  'ZAEESKIII • DALLAS • MOSHPIT •',
];

export function MarqueeStrip() {
  return (
    <div
      className="marquee-container w-full overflow-hidden border-b border-white/15 bg-black py-3.5"
      aria-label="Zaeeskiii Dallas Moshpit"
    >
      <div className="marquee-track flex items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-6 pr-6 font-mono text-xs font-bold uppercase tracking-[0.22em] sm:text-sm"
          >
            {MARQUEE_ITEMS.map((text, idx) => (
              <span
                key={`${dup}-${idx}`}
                className={`whitespace-nowrap ${
                  idx % 3 === 0
                    ? 'text-[#00FF66]'
                    : idx % 3 === 1
                      ? 'text-[#8B5CF6]'
                      : 'text-[#EC4899]'
                }`}
              >
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
