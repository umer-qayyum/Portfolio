import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Diagram from '@/components/diagrams';
import RichText from '@/components/rich-text';
import { caseStudies, site } from '@/content/site';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.title} | ${site.name}`,
      description: study.summary,
      type: 'article',
      url: `/work/${study.slug}`,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${site.name}, ${site.title}` }],
    },
    twitter: { card: 'summary_large_image', title: `${study.title} | ${site.name}`, description: study.summary },
  };
}

function Block({ label, index, children }: { label: string; index: number; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-rule py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <h2 className="meta flex items-center gap-3 self-start lg:col-span-4 lg:pt-1">
        <span className="text-ember">{String(index).padStart(2, '0')}</span>
        {label}
      </h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((t) => (
        <li key={t} className="flex gap-4 text-lead leading-relaxed">
          <span className="mt-[0.85em] h-px w-3 shrink-0 bg-ember" aria-hidden />
          <span>
            <RichText text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const prev = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];

  const meta = [
    { label: 'Client', value: study.client },
    { label: 'Company', value: study.company },
    { label: 'Role', value: study.role },
    { label: 'Architecture', value: study.architectureStyle },
    ...(study.period ? [{ label: 'Timeline', value: study.period }] : []),
  ];

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: study.title,
    description: study.summary,
    url: `${site.url}/work/${study.slug}`,
    author: { '@type': 'Person', name: site.name, url: site.url },
    keywords: study.stack.join(', '),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <header className="frame pt-[calc(var(--nav-h)+clamp(2rem,6vh,4.5rem))]">
        <Link
          href="/#work"
          className="meta inline-flex items-center gap-2 transition-colors hover:text-paper"
        >
          <ArrowLeft className="size-3.5" aria-hidden /> All work
        </Link>

        <p className="meta enter mt-12 flex items-center gap-3">
          <span className="text-ember">{String(index + 1).padStart(2, '0')}</span>
          {study.sector}
        </p>
        <h1 className="h2 enter mt-5 max-w-[20ch]" style={{ '--d': '60ms' } as React.CSSProperties}>
          {study.title}
        </h1>
        <p className="enter mt-6 max-w-[42rem] text-lead text-paper-2" style={{ '--d': '140ms' } as React.CSSProperties}>
          {study.summary}
        </p>

        <dl
          className="enter mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-rule pt-6 lg:grid-cols-5"
          style={{ '--d': '220ms' } as React.CSSProperties}
        >
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="meta">{m.label}</dt>
              <dd className="mt-1.5 text-[0.95rem] leading-snug">{m.value}</dd>
            </div>
          ))}
        </dl>
        <p className="meta mt-6 text-paper-2">{study.stack.join(' · ')}</p>
      </header>

      {study.diagram && (
        <div className="frame mt-14">
          <figure className="border border-rule bg-ink-1/50">
            <figcaption className="meta flex h-10 items-center justify-between gap-4 border-b border-rule px-4">
              <span className="truncate normal-case tracking-normal">{study.slug}.arch</span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="signal-dot" aria-hidden /> Simplified overview
              </span>
            </figcaption>
            <div className="overflow-x-auto p-5 sm:p-10" tabIndex={0} role="region" aria-label={`${study.title} architecture diagram`}>
              <div className="mx-auto min-w-[540px] max-w-[60rem]">
                <Diagram id={study.diagram} />
              </div>
            </div>
          </figure>
        </div>
      )}

      <div className="frame mt-10 lg:mt-16">
        <Block label="The problem" index={1}>
          <p className="max-w-[40rem] text-[length:clamp(1.25rem,1rem+0.8vw,1.625rem)] leading-snug">
            <RichText text={study.problem} />
          </p>
        </Block>
        <Block label="My role" index={2}>
          <List items={study.myRole} />
        </Block>
        <Block label="Architecture" index={3}>
          <List items={study.architecture} />
        </Block>
        <Block label="Key features" index={4}>
          <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {study.features.map((f) => (
              <li key={f} className="bg-ink-0 px-5 py-4 text-paper-2">
                <RichText text={f} />
              </li>
            ))}
          </ul>
        </Block>
        <Block label="Outcome" index={5}>
          <List items={study.outcome} />
          {study.link && (
            <a
              href={study.link.href}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-paper"
            >
              <span className="underline decoration-rule-strong underline-offset-[6px] group-hover:decoration-ember">
                Visit {study.link.label}
              </span>
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
        </Block>
      </div>

      <nav aria-label="More case studies" className="mt-10 border-t border-rule">
        <div className="frame grid sm:grid-cols-2">
          <Link href={`/work/${prev.slug}`} className="group py-10 sm:pr-8">
            <span className="meta inline-flex items-center gap-2">
              <ArrowLeft className="size-3.5" aria-hidden /> Previous
            </span>
            <span className="h3 mt-3 block transition-colors group-hover:text-ember">{prev.title}</span>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group border-t border-rule py-10 sm:border-l sm:border-t-0 sm:pl-8 sm:text-right"
          >
            <span className="meta inline-flex items-center gap-2">
              Next <ArrowRight className="size-3.5" aria-hidden />
            </span>
            <span className="h3 mt-3 block transition-colors group-hover:text-ember">{next.title}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
