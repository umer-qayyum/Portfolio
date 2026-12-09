import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { caseStudies, education, experience } from '@/content/site';
import { duration, monthIndex } from '@/lib/dates';
import { roleId } from '@/lib/evidence';
import Trace, { type Lane, type Tick } from './trace';



export default function Experience() {
  const now = new Date();
  const first = experience[experience.length - 1];
  const min = monthIndex(first.start, now);
  const max = monthIndex('Present', now) + 1;
  const pos = (label: string) => (monthIndex(label, now) - min) / (max - min);

  // Oldest at the top, so the trace cascades down and to the right like a waterfall
  const lanes: Lane[] = [...experience].reverse().map((r) => ({
    id: roleId(r),
    company: r.company,
    title: r.title,
    range: `${r.start} — ${r.end}`,
    duration: duration(r.start, r.end, now),
    from: pos(r.start),
    to: r.end.toLowerCase() === 'present' ? 1 : pos(r.end),
    current: r.end.toLowerCase() === 'present',
  }));

  const ticks: Tick[] = [{ label: first.start, at: 0 }];
  for (let y = Math.floor(min / 12) + 1; y * 12 < max; y++) {
    ticks.push({ label: String(y), at: (y * 12 - min) / (max - min) });
  }

  const titleOf = (slug: string) => caseStudies.find((c) => c.slug === slug)?.title ?? slug;

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-rule py-[var(--section-y)]">
      <div className="frame">
        <header className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <p className="meta flex items-center gap-3 self-start lg:col-span-4 lg:pt-4">
            <span className="text-ember">02</span> Experience
          </p>
          <div className="lg:col-span-8">
            <h2 id="experience-title" className="h2 max-w-[14ch]">
              Where I&apos;ve built
            </h2>
            <p className="mt-6 max-w-[38rem] text-lead text-paper-2">
              Four teams. Growing ownership. Systems built to scale.
            </p>
          </div>
        </header>

        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <Trace lanes={lanes} ticks={ticks} span={`${first.start} → Now`} total={`${duration(first.start, 'Present', now)}`} />
        </div>

        <ol className="mt-[clamp(3rem,6vw,5rem)]">
          {experience.map((role) => {
            const current = role.end.toLowerCase() === 'present';
            const stack = role.stack ?? [];
            return (
              <li
                key={role.company}
                id={roleId(role)}
                className="grid scroll-mt-[calc(var(--nav-h)+2rem)] gap-5 border-t border-rule py-10 lg:grid-cols-12 lg:gap-8 lg:py-14"
              >
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                    <p className="meta flex items-center gap-3 text-paper-2">
                      {current && <span className="signal-dot" aria-hidden />}
                      {role.start} — {role.end}
                    </p>
                    <p className="meta mt-2">
                      {duration(role.start, role.end, now)} · {role.location}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="h3">
                    {role.title}
                    <span className="text-paper-3"> · {role.company}</span>
                  </h3>
                  <p className="mt-3 max-w-[40rem] text-paper-2">{role.summary}</p>

                  <ul className="mt-7 space-y-3">
                    {role.highlights.map((h) => (
                      <li key={h} className="flex gap-4 leading-relaxed">
                        <span className="mt-[0.8em] h-px w-3 shrink-0 bg-ember" aria-hidden />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {stack.length > 0 && (
                    <p className="meta mt-7 leading-relaxed">
                      <span className="sr-only">Technologies: </span>
                      {stack.join(' · ')}
                    </p>
                  )}

                  {role.caseStudies && (
                    <ul className="mt-8 border-t border-rule">
                      {role.caseStudies.map((slug) => {
                        const study = caseStudies.find((c) => c.slug === slug);
                        return (
                          <li key={slug} className="border-b border-rule">
                            <Link
                              href={`/work/${slug}`}
                              className="group grid gap-1 py-3.5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
                            >
                              <span className="inline-flex items-center gap-1.5 text-[0.95rem] text-paper transition-colors group-hover:text-ember">
                                {titleOf(slug)}
                                <ArrowRight
                                  className="size-3.5 transition-transform duration-[var(--dur-2)] group-hover:translate-x-0.5"
                                  aria-hidden
                                />
                              </span>
                              {study && (
                                <span className="meta">
                                  <span className="sr-only">Technologies: </span>
                                  {study.stack.join(' · ')}
                                </span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}

          <li className="grid gap-5 border-y border-rule py-10 lg:grid-cols-12 lg:gap-8">
            <p className="meta self-start text-paper-2 lg:col-span-4">{education.years} · Education</p>
            <h3 className="h3 lg:col-span-8">
              {education.degree}
              <span className="text-paper-3"> · {education.school}</span>
            </h3>
          </li>
        </ol>
      </div>
    </section>
  );
}
