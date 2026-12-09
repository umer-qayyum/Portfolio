import Link from 'next/link';
import { ArrowDownRight, ArrowDownToLine } from 'lucide-react';
import { site, yearsOfExperience } from '@/content/site';
import SystemCanvas from './system-canvas';
import SystemPoster from './system-poster';

export default function Hero() {
  const { hero, links } = site;
  const years = yearsOfExperience();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* The system: WebGL on capable desktops, the same graph as a still everywhere else */}
      <div
        className="absolute inset-x-0 bottom-[-4%] -z-10 h-[52%] [mask-image:linear-gradient(to_bottom,transparent,black_40%)] md:top-0 md:bottom-0 md:left-auto md:right-[-22%] md:h-auto md:w-[70%] lg:right-[-10%] lg:w-[72%] md:[mask-image:linear-gradient(to_right,transparent,black_32%)]"
        aria-hidden
      >
        <SystemCanvas>
          <SystemPoster />
        </SystemCanvas>
      </div>

      <div className="frame flex flex-1 flex-col pt-[calc(var(--nav-h)+clamp(2.5rem,9vh,6.5rem))]">
        <p className="meta enter flex items-center gap-3" style={{ '--d': '0ms' } as React.CSSProperties}>
          <span className="signal-dot" aria-hidden />
          <span className="text-paper-2">{hero.eyebrow}</span>
        </p>

        <h1 id="hero-title" className="display lines-enter mt-7 md:mt-9 md:whitespace-nowrap">
          {hero.headline.map((line, i) => (
            <span key={line} className="line-mask">
              <span style={{ '--i': i } as React.CSSProperties}>
                {line}
                {i === hero.headline.length - 1 ? <span className="text-ember">.</span> : ' '}
              </span>
            </span>
          ))}
        </h1>

        <p
          className="enter mt-8 max-w-[34rem] text-lead text-paper-2"
          style={{ '--d': '380ms' } as React.CSSProperties}
        >
          {hero.intro}
        </p>

        <div className="enter mt-10 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ '--d': '480ms' } as React.CSSProperties}>
          <Link
            href="/#work"
            className="group inline-flex h-12 items-center gap-3 bg-paper pl-6 pr-5 text-[0.95rem] font-medium text-ink-0 transition-colors duration-[var(--dur-1)] hover:bg-ember"
          >
            View case studies
            <ArrowDownRight
              className="size-4 transition-transform duration-[var(--dur-2)] ease-out group-hover:rotate-[-45deg]"
              aria-hidden
            />
          </Link>
          <a
            href={links.resume}
            download
            className="group inline-flex items-center gap-2 text-[0.95rem] text-paper-2 transition-colors hover:text-paper"
          >
            <span className="underline decoration-rule-strong underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-ember">
              Download résumé
            </span>
            <ArrowDownToLine className="size-4" aria-hidden />
          </a>
        </div>

        {/* Readout strip: the hard facts, set like a system status bar */}
        <div className="min-h-16 flex-1" aria-hidden />
        <dl
          className="enter grid grid-cols-1 border-t border-rule pt-6 pb-8 sm:grid-cols-3 sm:pb-10"
          style={{ '--d': '620ms' } as React.CSSProperties}
        >
          {hero.facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex items-baseline gap-4 py-2 sm:flex-col sm:gap-2 sm:py-0 ${i > 0 ? 'sm:border-l sm:border-rule sm:pl-6' : ''}`}
            >
              <dt className="meta order-2">{f.label}</dt>
              <dd className="h3 order-1 min-w-[6.5rem] text-paper sm:min-w-0">{f.value.replace('{years}', years)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
