import { useEffect, useRef, useState } from 'react';

interface CountUpValueProps {
  value: string;
  suffix?: string;
  className?: string;
}

function parseNumericToken(raw: string): {
  target: number;
  decimals: number;
  hasComma: boolean;
  unitSuffix: string;
} | null {
  const match = raw.trim().match(/^([\d,]+(?:\.(\d+))?)(.*)$/);
  if (!match) return null;
  const numStr = match[1].replace(/,/g, '');
  const target = Number.parseFloat(numStr);
  if (Number.isNaN(target)) return null;
  const decimals = match[2] ? match[2].length : 0;
  const hasComma = match[1].includes(',');
  const unitSuffix = match[3] || '';
  return { target, decimals, hasComma, unitSuffix };
}

function formatTickValue(
  current: number,
  decimals: number,
  hasComma: boolean,
  unitSuffix: string
): string {
  const fixed = current.toFixed(decimals);
  if (!hasComma) return `${fixed}${unitSuffix}`;
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart !== undefined
    ? `${withCommas}.${decPart}${unitSuffix}`
    : `${withCommas}${unitSuffix}`;
}

export function CountUpValue({
  value,
  suffix = '',
  className = '',
}: CountUpValueProps) {
  const elRef = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplay(value);
    hasAnimatedRef.current = false;

    const el = elRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const parsed = parseNumericToken(value);
    if (!parsed) return;

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const duration = 680;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;
        if (progress < 1) {
          setDisplay(
            formatTickValue(
              current,
              parsed.decimals,
              parsed.hasComma,
              parsed.unitSuffix
            )
          );
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span ref={elRef} className={className}>
      {display}
      {suffix}
    </span>
  );
}
