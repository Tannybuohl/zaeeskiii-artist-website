import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePageMotion(
  containerRef: RefObject<HTMLElement | null>,
  routeKey: string
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    let ctx: gsap.Context | undefined;

    try {
      ctx = gsap.context(() => {
        // 1) Hero staggered letter slam/fade entrance
        const letters = root.querySelectorAll('[data-hero-letter]');
        if (letters.length > 0) {
          gsap.from(letters, {
            y: 36,
            opacity: 0,
            scale: 1.12,
            duration: 0.45,
            stagger: 0.035,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        // 2) Hero featured 'in my zone' cover scale-in
        const heroCovers = root.querySelectorAll('[data-hero-cover]');
        if (heroCovers.length > 0) {
          gsap.from(heroCovers, {
            scale: 0.88,
            opacity: 0,
            duration: 0.55,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        // 3) Scroll-triggered sections fade/slide up
        const sections = root.querySelectorAll('[data-reveal-section]');
        sections.forEach((section) => {
          gsap.from(section, {
            y: 28,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              once: true,
            },
          });
        });

        // 4) Scroll-triggered section headings slide in
        const headings = root.querySelectorAll('[data-reveal-heading]');
        headings.forEach((heading) => {
          gsap.from(heading, {
            x: -24,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              once: true,
            },
          });
        });

        // 5) Staggered group items (Top 6, 20-track catalog rows, cards)
        const groups = root.querySelectorAll('[data-stagger-group]');
        groups.forEach((group) => {
          const items = group.querySelectorAll('[data-stagger-item]');
          if (items.length === 0) return;
          gsap.from(items, {
            y: 20,
            opacity: 0,
            duration: 0.42,
            stagger: 0.03,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 92%',
              once: true,
            },
          });
        });
      }, root);

      ScrollTrigger.refresh();
    } catch {
      // Never block content if GSAP or ScrollTrigger encounters an error
    }

    return () => {
      ctx?.revert();
    };
  }, [containerRef, routeKey]);
}
