'use client';

import { LazyMotion, MotionConfig, m } from 'motion/react';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);

export interface Lane {
  id: string;
  company: string;
  title: string;
  range: string;
  duration: string;
  /** 0–1 positions on the axis */
  from: number;
  to: number;
  current: boolean;
}

export interface Tick {
  label: string;
  at: number;
}

/**
 * Career rendered like a distributed trace: one span per role on a shared time axis.
 * Spans grow in once when the trace scrolls into view; each span links to its role below.
 */
export default function Trace({ lanes, ticks, total, span }: { lanes: Lane[]; ticks: Tick[]; total: string; span: string }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <figure className="border border-rule bg-ink-1/40">
          <figcaption className="meta flex h-10 items-center justify-between gap-4 border-b border-rule px-4">
            <span className="flex min-w-0 items-center gap-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2 rounded-full bg-ink-3" />
                <span className="size-2 rounded-full bg-ink-3" />
                <span className="size-2 rounded-full bg-ink-3" />
              </span>
              <span className="truncate normal-case tracking-normal">career.trace</span>
            </span>
            <span className="shrink-0">
              <span className="hidden sm:inline">{span} · </span>
              {total}
            </span>
          </figcaption>

          <div className="px-4 py-6 sm:px-6 sm:py-8">
            <div className="md:grid md:grid-cols-[13rem_1fr] md:gap-6">
              <div className="hidden md:block" />
              {/* Axis */}
              <div className="relative h-6" aria-hidden>
                {ticks.map((t) => (
                  <span
                    key={t.label}
                    className={`meta absolute top-0 whitespace-nowrap ${t.at === 0 ? 'hidden sm:block' : '-translate-x-1/2'}`}
                    style={{ left: `${t.at * 100}%` }}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
            </div>

            <ol className="relative">
              {lanes.map((lane, i) => (
                <li key={lane.id} className="md:grid md:grid-cols-[13rem_1fr] md:items-center md:gap-6">
                  <a
                    href={`#${lane.id}`}
                    className="group/label flex items-baseline justify-between gap-3 pt-4 md:block md:py-3"
                  >
                    <span className="block truncate text-[0.95rem] text-paper transition-colors group-hover/label:text-ember">
                      {lane.company}
                    </span>
                    <span className="meta block truncate md:mt-0.5">{lane.range}</span>
                  </a>

                  {/* Track with year gridlines */}
                  <div className="relative mt-2 h-9 md:mt-0">
                    {ticks.filter((t) => t.at > 0).map((t) => (
                      <span
                        key={t.label}
                        className="absolute inset-y-0 w-px bg-rule"
                        style={{ left: `${t.at * 100}%` }}
                        aria-hidden
                      />
                    ))}
                    <m.a
                      href={`#${lane.id}`}
                      aria-label={`${lane.title} at ${lane.company}, ${lane.range} (${lane.duration})`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.12 }}
                      className={`group/bar absolute inset-y-1.5 flex origin-left items-center justify-end border px-2.5 transition-colors ${
                        lane.current
                          ? 'border-ember bg-ember-dim hover:bg-ember/25'
                          : 'border-rule-strong bg-ink-2 hover:border-paper-3 hover:bg-ink-3'
                      }`}
                      style={{ left: `${lane.from * 100}%`, width: `${(lane.to - lane.from) * 100}%` }}
                    >
                      <span className="meta whitespace-nowrap text-paper-2 group-hover/bar:text-paper">{lane.duration}</span>
                      {lane.current && (
                        <span className="live-dot absolute -right-[4px] top-1/2 -translate-y-1/2" aria-hidden />
                      )}
                    </m.a>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </figure>
      </MotionConfig>
    </LazyMotion>
  );
}
