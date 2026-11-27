interface WaveformGraphicProps {
  variant?: 'hero' | 'track' | 'compact';
  accentColor?: string;
  animated?: boolean;
  className?: string;
}

const COMPACT_BARS = [24, 58, 42, 86, 64, 34, 92, 48, 76, 30, 68, 52, 84, 38];
const WIDE_BARS = [
  18, 44, 30, 76, 52, 92, 36, 68, 84, 28, 60, 96, 42, 74, 34, 88, 56, 26, 70, 90,
  48, 62, 32, 80, 44, 66, 22, 54,
];

export function WaveformGraphic({
  variant = 'compact',
  accentColor = '#00FF66',
  animated = false,
  className = '',
}: WaveformGraphicProps) {
  if (variant === 'compact') {
    return (
      <svg
        viewBox="0 0 112 32"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {COMPACT_BARS.map((height, idx) => {
          const barHeight = Math.max(4, Math.round((height / 100) * 28));
          const y = (32 - barHeight) / 2;
          return (
            <rect
              key={idx}
              x={idx * 8}
              y={y}
              width="3"
              height={barHeight}
              fill={idx % 4 === 0 ? accentColor : 'rgba(255,255,255,0.28)'}
              className={animated ? 'wave-bar-animated' : undefined}
              style={animated ? { animationDelay: `${idx * 90}ms` } : undefined}
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 392 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <line
        x1="0"
        y1="32"
        x2="392"
        y2="32"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1"
      />
      {WIDE_BARS.map((height, idx) => {
        const barHeight = Math.max(6, Math.round((height / 100) * 56));
        const y = (64 - barHeight) / 2;
        const color =
          idx % 5 === 0
            ? '#00FF66'
            : idx % 5 === 2
              ? '#8B5CF6'
              : idx % 5 === 4
                ? '#EC4899'
                : 'rgba(255,255,255,0.24)';
        return (
          <rect
            key={idx}
            x={idx * 14}
            y={y}
            width="4"
            height={barHeight}
            fill={color}
            className={animated ? 'wave-bar-animated' : undefined}
            style={animated ? { animationDelay: `${idx * 55}ms` } : undefined}
          />
        );
      })}
    </svg>
  );
}
