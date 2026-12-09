import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { awards } from '@/content/site';

export default function Recognition() {
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="border-t border-rule py-[var(--section-y)]">
      <div className="frame">
        <header className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <p className="meta flex items-center gap-3 self-start lg:col-span-4 lg:pt-4">
            <span className="text-ember">04</span> Recognition
          </p>
          <h2 id="recognition-title" className="h2 max-w-[14ch] lg:col-span-8">
            Along the way
          </h2>
        </header>

        <ul className="mt-[clamp(3rem,6vw,5rem)] grid border-t border-rule md:grid-cols-2">
          {awards.map((a, i) => (
            <li
              key={a.title}
              className={`flex flex-col border-b border-rule py-10 md:py-12 ${
                i % 2 === 1 ? 'md:border-l md:pl-10' : 'md:pr-10'
              }`}
            >
              <p className="meta flex items-center gap-3">
                <span className={i === 0 ? 'signal-dot' : 'size-1.5 rounded-full bg-paper-3'} aria-hidden />
                {a.kind}
                {a.year && <span className="text-paper-3">· {a.year}</span>}
              </p>
              <p
                className={`display mt-8 text-[length:clamp(3.5rem,2rem+5vw,6.5rem)] ${i === 0 ? 'text-ember' : 'text-paper'}`}
                aria-hidden
              >
                {a.mark}
              </p>
              <h3 className="h3 mt-6">{a.title}</h3>
              <p className="mt-2 max-w-[28rem] text-paper-2">{a.detail}</p>
              {a.href && (
                <Link href={a.href} className="group mt-6 inline-flex items-center gap-2 self-start text-[0.95rem] text-paper">
                  <span className="underline decoration-rule-strong underline-offset-[6px] group-hover:decoration-ember">
                    See the case study
                  </span>
                  <ArrowRight className="size-4 transition-transform duration-[var(--dur-2)] group-hover:translate-x-0.5" aria-hidden />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
