'use client';

import { useEffect, useRef } from 'react';

/**
 * Scroll storytelling for case study chapters. No pinning, no scroll-jacking:
 * the page scrolls normally, the diagram panel is CSS-sticky, and GSAP's ScrollTrigger
 * only decides which story step is active and scrubs the progress rail.
 * Desktop with motion allowed only; everywhere else every diagram is shown complete.
 */
export default function WorkStory({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    let revert: (() => void) | undefined;
    let cancelled = false;

    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        el.querySelectorAll<HTMLElement>('[data-chapter]').forEach((chapter) => {
          const steps = Array.from(chapter.querySelectorAll<HTMLElement>('[data-step-trigger]'));
          if (!steps.length) return;
          const set = (n: number) => {
            chapter.dataset.step = String(n);
          };

          const triggers = steps.map((step, i) =>
            ScrollTrigger.create({
              trigger: step,
              start: 'top 62%',
              end: 'bottom 62%',
              onEnter: () => set(i + 1),
              onEnterBack: () => set(i + 1),
            }),
          );

          // Initial state: respect where the reader already is (e.g. after a reload mid-page)
          const last = triggers[triggers.length - 1];
          const active = triggers.findIndex((t) => t.isActive);
          set(active !== -1 ? active + 1 : last.progress >= 1 ? steps.length : 1);

          const rail = chapter.querySelector('[data-rail]');
          if (rail) {
            gsap.fromTo(
              rail,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: { trigger: steps[0].parentElement, start: 'top 62%', end: 'bottom 62%', scrub: 0.4 },
              },
            );
          }
        });
      }, el);

      revert = () => {
        ctx.revert();
        el.querySelectorAll<HTMLElement>('[data-chapter]').forEach((c) => delete c.dataset.step);
      };
    };

    const onChange = () => {
      revert?.();
      revert = undefined;
      if (mq.matches) void setup();
    };

    if (mq.matches) void setup();
    mq.addEventListener('change', onChange);
    return () => {
      cancelled = true;
      mq.removeEventListener('change', onChange);
      revert?.();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
