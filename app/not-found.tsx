import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { caseStudies } from '@/content/site';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="frame flex min-h-[80svh] flex-col justify-center pb-16 pt-[calc(var(--nav-h)+4rem)]">
      <p className="meta flex items-center gap-3">
        <span className="signal-dot" aria-hidden />
        404 · No route matched
      </p>
      <h1 className="display mt-8 max-w-[14ch]">
        This page doesn&apos;t exist<span className="text-ember">.</span>
      </h1>
      <p className="mt-6 max-w-[34rem] text-lead text-paper-2">
        The link may be old or mistyped. Here are some places to go instead.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link
          href="/"
          className="group inline-flex h-12 items-center gap-3 bg-paper pl-5 pr-6 text-[0.95rem] font-medium text-ink-0 transition-colors duration-[var(--dur-1)] hover:bg-ember"
        >
          <ArrowLeft className="size-4 transition-transform duration-[var(--dur-2)] group-hover:-translate-x-0.5" aria-hidden />
          Back home
        </Link>
        <Link
          href="/#work"
          className="text-[0.95rem] text-paper-2 underline decoration-rule-strong underline-offset-[6px] transition-colors hover:text-paper hover:decoration-ember"
        >
          Browse the work
        </Link>
      </div>

      <ul className="mt-16 max-w-[40rem] border-t border-rule">
        {caseStudies
          .filter((c) => c.featured)
          .map((c) => (
            <li key={c.slug} className="border-b border-rule">
              <Link
                href={`/work/${c.slug}`}
                className="flex items-baseline justify-between gap-6 py-3.5 text-paper-2 transition-colors hover:text-paper"
              >
                <span>{c.title}</span>
                <span className="meta shrink-0">{c.sector}</span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
