import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/content/site';
import Chapter from './chapter';
import WorkStory from './work-story';

export default function Work() {
  const systems = caseStudies.filter((c) => c.diagram);
  const products = caseStudies.filter((c) => !c.diagram);

  return (
    <section id="work" aria-labelledby="work-title" className="py-[var(--section-y)]">
      <div className="frame">
        <header className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <p className="meta flex items-center gap-3 self-start lg:col-span-4 lg:pt-4">
            <span className="text-ember">01</span> Selected work
          </p>
          <div className="lg:col-span-8">
            <h2 id="work-title" className="h2 max-w-[14ch]">
              Systems I&apos;ve led and built
            </h2>
            <p className="mt-6 max-w-[38rem] text-lead text-paper-2">
              Enterprise and government platforms, told the way they were built: the problem, the architecture, and
              what it delivered. Clients are described, not named.
            </p>
          </div>
        </header>

        <WorkStory>
          <div className="mt-[clamp(4rem,8vw,7rem)] space-y-[clamp(5rem,10vw,9rem)]">
            {systems.map((study) => (
              <Chapter key={study.slug} study={study} index={caseStudies.indexOf(study)} />
            ))}
          </div>
        </WorkStory>

        {products.length > 0 && (
          <div className="mt-[clamp(5rem,10vw,9rem)]">
            <p className="meta mb-6">Also shipped · products</p>
            <ul className="border-t border-rule">
              {products.map((p) => (
                <li key={p.slug} className="border-b border-rule">
                  <Link
                    href={`/work/${p.slug}`}
                    className="group grid gap-3 py-7 transition-colors duration-[var(--dur-2)] hover:bg-ink-1/60 md:grid-cols-12 md:items-baseline md:gap-8 md:px-4"
                  >
                    <span className="meta md:col-span-1">
                      <span className="text-ember">{String(caseStudies.indexOf(p) + 1).padStart(2, '0')}</span>
                    </span>
                    <span className="md:col-span-6">
                      <span className="h3 block transition-transform duration-[var(--dur-2)] ease-out group-hover:translate-x-1">
                        {p.title}
                      </span>
                      <span className="mt-2 block text-paper-2">{p.summary}</span>
                    </span>
                    <span className="meta md:col-span-4">{p.stack.join(' · ')}</span>
                    <ArrowUpRight
                      className="hidden size-5 justify-self-end text-paper-3 transition-[color,transform] duration-[var(--dur-2)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember md:col-span-1 md:block"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
