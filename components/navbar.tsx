'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, LazyMotion, m, useMotionValueEvent, useScroll } from 'motion/react';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);
import { nav, site } from '@/content/site';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(!open && y > 160 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <LazyMotion features={loadFeatures} strict>
      <m.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-[var(--dur-2)] ${
          scrolled || open ? 'border-rule bg-ink-0/75 backdrop-blur-xl' : 'border-transparent'
        }`}
      >
        <div className="frame flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="signal-dot transition-transform duration-[var(--dur-2)] group-hover:scale-125" aria-hidden />
            <span className="text-[0.95rem] font-medium tracking-[-0.01em]">{site.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative text-[0.9rem] text-paper-2 transition-colors hover:text-paper after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-[var(--dur-2)] after:ease-out hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={site.links.resume}
                  download
                  className="inline-flex h-9 items-center border border-rule-strong px-4 text-[0.85rem] text-paper transition-colors hover:border-paper"
                >
                  Résumé
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="relative -mr-2 grid size-10 place-items-center md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-px w-5 bg-paper transition-transform duration-[var(--dur-2)] ease-out ${open ? 'rotate-45' : '-translate-y-[4px]'}`}
            />
            <span
              className={`absolute h-px w-5 bg-paper transition-transform duration-[var(--dur-2)] ease-out ${open ? '-rotate-45' : 'translate-y-[4px]'}`}
            />
          </button>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink-0 pt-[var(--nav-h)] md:hidden"
          >
            <ul className="frame mt-10 flex flex-col">
              {[...nav, { label: 'Résumé', href: site.links.resume }].map((item, i) => (
                <m.li
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.05 + i * 0.05 }}
                  className="border-b border-rule"
                >
                  {item.href.endsWith('.pdf') ? (
                    <a href={item.href} download className="flex items-baseline justify-between py-5">
                      <span className="h3">{item.label}</span>
                      <span className="meta">PDF</span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5"
                    >
                      <span className="h3">{item.label}</span>
                      <span className="meta">{String(i + 1).padStart(2, '0')}</span>
                    </Link>
                  )}
                </m.li>
              ))}
            </ul>
            <p className="frame meta mt-auto pb-8">
              {site.location} · {site.timezone}
            </p>
          </m.nav>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
