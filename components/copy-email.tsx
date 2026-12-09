'use client';

import { useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react';
import { Check, Copy } from 'lucide-react';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);

/** The email as a large mailto link, with a copy button beside it. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href={`mailto:${email}`}
            className="break-all text-[length:clamp(1.25rem,0.9rem+1.4vw,2rem)] font-medium tracking-[-0.02em] text-paper underline decoration-rule-strong decoration-1 underline-offset-[8px] transition-[text-decoration-color] hover:decoration-ember"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="meta inline-flex h-9 items-center gap-2 border border-rule-strong px-3 text-paper-2 transition-colors hover:border-paper-3 hover:text-paper"
            aria-label={copied ? 'Email copied' : 'Copy email address'}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <m.span
                  key="done"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-2 text-ember"
                >
                  <Check className="size-3.5" aria-hidden /> Copied
                </m.span>
              ) : (
                <m.span
                  key="copy"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-2"
                >
                  <Copy className="size-3.5" aria-hidden /> Copy
                </m.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
