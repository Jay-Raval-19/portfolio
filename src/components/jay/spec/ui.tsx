'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export const ACCENT = '#10b981';
export const MONO = 'font-mono text-[0.65rem] uppercase tracking-wider';
export const IMG = '/images/projects/spectral-index-eo/spec';

export function Tex({ children, block = false }: { children: string; block?: boolean }) {
  const html = useMemo(
    () => katex.renderToString(children, { displayMode: block, throwOnError: false, strict: false }),
    [children, block]
  );
  return block ? (
    <div className="my-3 overflow-x-auto py-1 text-[var(--fg)]" dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <span className="text-[var(--fg)]" dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-base leading-relaxed text-[var(--fg-muted)]">{children}</p>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 mt-10 font-display text-2xl tracking-tight text-[var(--fg)]">{children}</h3>;
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="my-4 space-y-2.5">
      {items.map((b, i) => (
        <li key={i} className="flex gap-3 text-base leading-relaxed text-[var(--fg-muted)]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT }} />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function Section({
  id,
  kicker,
  title,
  children
}: {
  id: string;
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="spec-section scroll-mt-36 border-t border-[var(--border)] py-16 first:border-t-0">
      <p className={`${MONO} mb-3`} style={{ color: ACCENT }}>
        {kicker}
      </p>
      <h2 className="mb-8 max-w-3xl text-balance font-display text-4xl leading-tight tracking-tight text-[var(--fg)] lg:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 ${className}`}>{children}</div>
  );
}

export function Fig({
  src,
  alt,
  caption,
  plate = true,
  narrow = false
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  plate?: boolean;
  narrow?: boolean;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <figure className={`my-6 break-inside-avoid ${narrow ? 'mx-auto max-w-2xl' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge: ${alt}`}
        className={`group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          plate ? 'bg-white p-3 sm:p-4' : 'bg-[var(--bg-subtle)]'
        }`}
        style={{ outlineColor: ACCENT }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="h-auto w-full rounded-lg" />
      </button>
      {caption && (
        <figcaption className="mt-2 text-[0.8rem] leading-relaxed text-[var(--fg-muted)]">{caption}</figcaption>
      )}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-[92vh] max-w-[96vw] rounded-lg bg-white p-2" />
        </div>
      )}
    </figure>
  );
}

export function More({ label, children, defaultOpen = false }: { label: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details
      open={defaultOpen}
      className="spec-more group my-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-mono text-xs uppercase tracking-wider text-[var(--fg)]">
        {label}
        <span className="text-lg leading-none transition-transform group-open:rotate-45" style={{ color: ACCENT }}>
          +
        </span>
      </summary>
      <div className="border-t border-[var(--border)] px-5 pb-5 pt-4">{children}</div>
    </details>
  );
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  label
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="mb-4 flex flex-wrap gap-2">
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChange(o.id)}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
              active
                ? 'border-transparent text-black'
                : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--fg-soft)] hover:text-[var(--fg)]'
            }`}
            style={active ? { background: ACCENT } : undefined}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Table({ head, rows, note }: { head: ReactNode[]; rows: ReactNode[][]; note?: ReactNode }) {
  return (
    <div className="my-6">
      <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
        <table className="w-full min-w-[520px] border-collapse text-sm tabular-nums">
          <thead className="bg-[var(--bg-subtle)]">
            <tr>
              {head.map((h, i) => (
                <th key={i} className={`${MONO} px-4 py-3 text-left font-normal text-[var(--fg-muted)]`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-[var(--border)]">
                {r.map((c, j) => (
                  <td key={j} className={`px-4 py-2.5 ${j === 0 ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]'}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="mt-2 text-[0.8rem] leading-relaxed text-[var(--fg-muted)]">{note}</p>}
    </div>
  );
}

export function Takeaway({ children }: { children: ReactNode }) {
  return (
    <div className="my-8 border-l-2 pl-5" style={{ borderColor: ACCENT }}>
      <p className={`${MONO} mb-1`} style={{ color: ACCENT }}>
        takeaway
      </p>
      <p className="text-lg leading-relaxed text-[var(--fg)]">{children}</p>
    </div>
  );
}
