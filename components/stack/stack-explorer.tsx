'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { Layer, StackItem } from '@/lib/evidence';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);
const EASE = [0.16, 1, 0.3, 1] as const;

function Inspector({ item, layer }: { item: StackItem; layer: string }) {
  const n = item.evidence.length;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={item.name}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <p className="meta">{layer}</p>
        <h3 className="h3 mt-2">{item.name}</h3>
        <p className="meta mt-3 text-paper-2">
          {item.exploring
            ? 'Currently learning. Not part of the shipped work on this site.'
            : n > 0
              ? `Used in ${n} ${n === 1 ? 'place' : 'places'} on this site`
              : 'Used in work that has no case study on this site'}
        </p>
        {n > 0 && (
          <ul className="mt-6 border-t border-rule">
            {item.evidence.map((e) => (
              <li key={e.href} className="border-b border-rule">
                <Link href={e.href} className="group flex items-center justify-between gap-4 py-3.5">
                  <span className="min-w-0">
                    <span className="meta block">{e.kind}</span>
                    <span className="mt-1 block truncate text-[0.95rem] text-paper transition-colors group-hover:text-ember">
                      {e.label}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-paper-3 transition-[color,transform] duration-[var(--dur-2)] group-hover:translate-x-0.5 group-hover:text-ember"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </m.div>
    </AnimatePresence>
  );
}

export default function StackExplorer({ layers, initial }: { layers: Layer[]; initial: string }) {
  const [selected, setSelected] = useState(initial);
  const current = layers.flatMap((l) => l.items.map((item) => ({ item, layer: l.label }))).find((x) => x.item.name === selected)!;

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Layers, drawn top to bottom like a system: interface → services → data → infrastructure */}
          <div className="relative min-w-0 lg:col-span-7">
            <span className="absolute bottom-8 left-[3px] top-8 hidden w-px bg-rule sm:block" aria-hidden />
            <ol>
              {layers.map((layer, li) => {
                const hasSelected = layer.items.some((i) => i.name === selected);
                return (
                  <li key={layer.label} className="relative border-b border-rule py-6 last:border-b-0 sm:pl-8">
                    <span
                      className={`absolute left-0 top-[calc(1.5rem+0.3rem)] hidden size-[7px] rounded-full sm:block ${hasSelected ? 'bg-ember' : layer.exploring ? 'border border-dashed border-paper-3 bg-ink-0' : 'bg-ink-3'}`}
                      aria-hidden
                    />
                    <p className="meta flex items-center gap-3">
                      <span className="text-paper-3">L{li + 1}</span>
                      <span className={layer.exploring ? 'text-paper-3' : 'text-paper-2'}>{layer.label}</span>
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {layer.items.map((item) => {
                        const active = item.name === selected;
                        const linked = item.evidence.length > 0;
                        return (
                          <li key={item.name}>
                            <button
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelected(item.name)}
                              onPointerEnter={(e) => e.pointerType === 'mouse' && setSelected(item.name)}
                              onFocus={() => setSelected(item.name)}
                              className={`inline-flex h-10 items-center gap-2 border px-3.5 text-[0.95rem] transition-colors duration-[var(--dur-1)] ${
                                active
                                  ? 'border-ember bg-ember-dim text-paper'
                                  : item.exploring
                                    ? 'border-dashed border-rule-strong text-paper-3 hover:text-paper-2'
                                    : linked
                                      ? 'border-rule-strong text-paper hover:border-paper-3'
                                      : 'border-rule text-paper-2 hover:border-rule-strong hover:text-paper'
                              }`}
                            >
                              {item.name}
                              {linked && (
                                <span className={`font-mono text-[0.7rem] ${active ? 'text-ember' : 'text-paper-3'}`}>
                                  {item.evidence.length}
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    {/* Mobile: the inspector opens inline under the layer that holds the selection */}
                    {hasSelected && (
                      <div className="mt-6 border border-rule bg-ink-1/50 p-5 lg:hidden" aria-live="polite">
                        <Inspector item={current.item} layer={current.layer} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="meta mt-8 flex flex-wrap gap-x-6 gap-y-2 sm:pl-8">
              <span className="flex items-center gap-2">
                <span className="font-mono text-paper-3">n</span> places it appears on this site
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-4 border border-dashed border-rule-strong" aria-hidden /> exploring
              </span>
            </p>
          </div>

          {/* Desktop: sticky inspector */}
          <aside className="hidden lg:col-span-5 lg:block" aria-live="polite">
            <div className="sticky top-[calc(var(--nav-h)+2rem)] border border-rule bg-ink-1/50">
              <div className="meta flex h-10 items-center justify-between border-b border-rule px-4">
                <span className="flex items-center gap-3">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="size-2 rounded-full bg-ink-3" />
                    <span className="size-2 rounded-full bg-ink-3" />
                    <span className="size-2 rounded-full bg-ink-3" />
                  </span>
                  <span className="normal-case tracking-normal">stack.inspect</span>
                </span>
                <span>Evidence</span>
              </div>
              <div className="min-h-[22rem] p-6">
                <Inspector item={current.item} layer={current.layer} />
              </div>
            </div>
          </aside>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
