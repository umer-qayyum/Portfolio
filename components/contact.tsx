import Image from 'next/image';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { site } from '@/content/site';
import portrait from '@/public/portrait.jpg';
import ContactForm from './contact-form';
import CopyEmail from './copy-email';

export default function Contact() {
  const links = [
    { label: 'LinkedIn', href: site.links.linkedin, Icon: ArrowUpRight, external: true },
    { label: 'GitHub', href: site.links.github, Icon: ArrowUpRight, external: true },
    { label: 'Résumé (PDF)', href: site.links.resume, Icon: ArrowDownToLine, download: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-rule py-[var(--section-y)]">
      <div className="frame">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="meta flex items-center gap-3">
              <span className="text-ember">05</span> Contact
            </p>
            <h2 id="contact-title" className="display mt-8">
              Let&apos;s talk<span className="text-ember">.</span>
            </h2>
            <p className="mt-6 max-w-[30rem] text-lead text-paper-2">
              Email is the fastest way to reach me. The form sends straight to my inbox.
            </p>

            <div className="mt-10">
              <CopyEmail email={site.links.email} />
            </div>

            <ul className="mt-10 border-t border-rule">
              {links.map(({ label, href, Icon, external, download }) => (
                <li key={label} className="border-b border-rule">
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    download={download || undefined}
                    className="group flex items-center justify-between py-4 text-paper-2 transition-colors hover:text-paper"
                  >
                    <span>{label}</span>
                    <Icon
                      className="size-4 transition-[color,transform] duration-[var(--dur-2)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-5">
              <div className="relative size-24 shrink-0 overflow-hidden border border-rule bg-ink-1">
                <Image
                  src={portrait}
                  alt={`Portrait of ${site.name}`}
                  placeholder="blur"
                  sizes="96px"
                  className="size-full origin-[50%_30%] scale-[1.65] object-cover saturate-[0.9]"
                />
              </div>
              <div>
                <p className="text-paper">{site.name}</p>
                <p className="meta mt-1">
                  {site.location} · {site.timezone}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-rule bg-ink-1/50">
              <div className="meta flex h-10 items-center justify-between border-b border-rule px-4">
                <span className="flex items-center gap-3">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="size-2 rounded-full bg-ink-3" />
                    <span className="size-2 rounded-full bg-ink-3" />
                    <span className="size-2 rounded-full bg-ink-3" />
                  </span>
                  <span className="normal-case tracking-normal">message.new</span>
                </span>
                <span>To: {site.shortName}</span>
              </div>
              <div className="p-5 sm:p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
