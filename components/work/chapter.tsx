import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Diagram from '@/components/diagrams';
import RichText from '@/components/rich-text';
import type { CaseStudy } from '@/content/site';

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-4 leading-relaxed">
          <span className="mt-[0.8em] h-px w-3 shrink-0 bg-ember" aria-hidden />
          <span>
            <RichText text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

const STEP_LABELS = ['The problem', 'Architecture', 'Outcome'] as const;
const PANEL_LABELS = ['Before', 'Building', 'Running'] as const;

export default function Chapter({ study, index }: { study: CaseStudy; index: number }) {
  const num = String(index + 1).padStart(2, '0');

  const steps = [
    {
      body: (
        <>
          <p className="text-lead text-paper">
            <RichText text={study.problem} />
          </p>
          <p className="meta mt-8">My role</p>
          <div className="mt-4 text-paper-2">
            <Bullets items={study.myRole} />
          </div>
        </>
      ),
    },
    {
      body: (
        <>
          <p className="meta text-paper-2">{study.architectureStyle}</p>
          <div className="mt-5 text-paper">
            <Bullets items={study.architecture} />
          </div>
        </>
      ),
    },
    {
      body: (
        <>
          <div className="text-paper">
            <Bullets items={study.outcome} />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              href={`/work/${study.slug}`}
              className="group inline-flex items-center gap-2 text-[0.95rem] text-paper"
            >
              <span className="underline decoration-rule-strong underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-ember">
                Read the full case study
              </span>
              <ArrowRight className="size-4 transition-transform duration-[var(--dur-2)] group-hover:translate-x-0.5" aria-hidden />
            </Link>
            {study.link && (
              <a
                href={study.link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[0.95rem] text-paper-2 transition-colors hover:text-paper"
              >
                {study.link.label} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
          </div>
        </>
      ),
    },
  ];

  return (
    <article data-chapter className="story border-t border-rule pt-8 md:pt-10" aria-labelledby={`cs-${study.slug}`}>
      {/* Chapter header */}
      <header className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <p className="meta flex items-center gap-3 self-start lg:col-span-4 lg:pt-3">
          <span className="text-ember">{num}</span>
          <span>{study.sector}</span>
        </p>
        <div className="lg:col-span-8">
          <h3 id={`cs-${study.slug}`} className="h2 max-w-[18ch] text-[length:clamp(2rem,1.2rem+2.4vw,3.5rem)]">
            <Link href={`/work/${study.slug}`} className="transition-colors hover:text-paper-2">
              {study.title}
            </Link>
          </h3>
          <p className="mt-5 max-w-[42rem] text-lead text-paper-2">{study.summary}</p>
          <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-rule pt-5 sm:grid-cols-3">
            {[
              { label: 'Client', value: study.client },
              { label: 'Role', value: study.role },
              { label: 'Stack', value: study.stack.join(' · ') },
            ].map((m) => (
              <div key={m.label}>
                <dt className="meta">{m.label}</dt>
                <dd className="mt-1.5 text-[0.95rem] leading-snug text-paper">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Story: steps scroll normally on the left, the diagram stays in view on the right */}
      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
        {study.diagram && (
          <div className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <figure className="border border-rule bg-ink-1/50 lg:sticky lg:top-[max(calc(var(--nav-h)+2rem),calc(50vh-13rem))]">
              <figcaption className="meta flex h-10 items-center justify-between gap-4 border-b border-rule px-4">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="size-2 rounded-full bg-ink-3" />
                    <span className="size-2 rounded-full bg-ink-3" />
                    <span className="size-2 rounded-full bg-ink-3" />
                  </span>
                  <span className="truncate normal-case tracking-normal">{study.slug}.arch</span>
                </span>
                <span aria-hidden className="shrink-0">
                  {PANEL_LABELS.map((label, i) => (
                    <span key={label} className="step-label items-center gap-2" data-for={i + 1}>
                      {i === 2 && <span className="signal-dot" />}
                      {String(i + 1).padStart(2, '0')} / {label}
                    </span>
                  ))}
                </span>
              </figcaption>
              <div className="overflow-x-auto p-4 sm:p-6" tabIndex={0} role="region" aria-label={`${study.title} architecture diagram`}>
                <div className="min-w-[540px]">
                  <Diagram id={study.diagram} />
                </div>
              </div>
            </figure>
          </div>
        )}

        <div className="relative min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <div className="absolute inset-y-0 left-0 hidden w-px bg-rule lg:block" aria-hidden>
            <div data-rail className="h-full w-full origin-top bg-ember" />
          </div>
          <ol className="lg:pl-8">
            {steps.map((s, i) => (
              <li
                key={i}
                data-step-trigger={i + 1}
                className="border-b border-rule py-8 last:border-b-0 lg:flex lg:min-h-[48vh] lg:flex-col lg:justify-center lg:border-b-0 lg:py-12"
              >
                <p className="meta mb-5 flex items-center gap-3">
                  <span className="text-ember">{String(i + 1).padStart(2, '0')}</span>
                  {STEP_LABELS[i]}
                </p>
                {s.body}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}
