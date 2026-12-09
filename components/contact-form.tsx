'use client';

import { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string };

const field =
  'w-full border border-rule bg-ink-2/60 px-4 py-3 text-[0.95rem] text-paper outline-none transition-colors duration-[var(--dur-1)] placeholder:text-paper-3 hover:border-rule-strong focus:border-ember focus-visible:outline-none';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === 'sending') return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus({ kind: 'error', message: body.error ?? 'Something went wrong. Please try again.' });
        return;
      }
      form.reset();
      setStatus({ kind: 'sent' });
    } catch {
      setStatus({ kind: 'error', message: 'Network error. Please check your connection and try again.' });
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5">
      <div className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="contact-hp">Company</label>
        <input id="contact-hp" name="_hp" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="meta mb-2 block">Name</span>
          <input name="name" required maxLength={120} autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="meta mb-2 block">Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="meta mb-2 block">Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={8000}
          rows={6}
          className={`${field} resize-y`}
          placeholder="What are you building?"
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
        <button
          type="submit"
          disabled={status.kind === 'sending'}
          className="group inline-flex h-12 items-center gap-3 bg-paper pl-6 pr-5 text-[0.95rem] font-medium text-ink-0 transition-colors duration-[var(--dur-1)] hover:bg-ember disabled:cursor-wait disabled:opacity-70"
        >
          {status.kind === 'sending' ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              Send message
              <ArrowRight className="size-4 transition-transform duration-[var(--dur-2)] group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
        <p role="status" aria-live="polite" className="text-[0.95rem]">
          {status.kind === 'sent' && (
            <span className="inline-flex items-center gap-2 text-paper">
              <span className="signal-dot" aria-hidden /> Thanks, your message was sent.
            </span>
          )}
          {status.kind === 'error' && <span className="text-[oklch(0.72_0.16_25)]">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}
