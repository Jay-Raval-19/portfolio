'use client';

import { useState, type ReactNode } from 'react';
import { ACCENT, MONO } from './ui';

export const BLUE = '#3b82f6';
export const RED = '#ef4444';
export const GRAY = '#9ca3af';

export type Scale = (v: number) => number;

function ticks(lo: number, hi: number, n = 5) {
  const span = hi - lo;
  const raw = span / n;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= n) ?? raw;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

function fmt(v: number) {
  if (Math.abs(v) >= 100) return v.toFixed(0);
  if (Math.abs(v) >= 10) return v.toFixed(0);
  return Number(v.toFixed(2)).toString();
}

export function Plot({
  x,
  y,
  xLabel,
  yLabel,
  height = 240,
  children,
  xTicks,
  hover
}: {
  x: [number, number];
  y: [number, number];
  xLabel: string;
  yLabel: string;
  height?: number;
  children: (sx: Scale, sy: Scale) => ReactNode;
  xTicks?: number[];
  hover?: (xv: number) => ReactNode;
}) {
  const W = 420;
  const H = height;
  const m = { l: 46, r: 12, t: 10, b: 38 };
  const sx: Scale = (v) => m.l + ((v - x[0]) / (x[1] - x[0])) * (W - m.l - m.r);
  const sy: Scale = (v) => H - m.b - ((v - y[0]) / (y[1] - y[0])) * (H - m.t - m.b);
  const [hx, setHx] = useState<number | null>(null);
  const xt = xTicks ?? ticks(x[0], x[1]);
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full overflow-visible text-[var(--fg-muted)]"
        role="img"
        aria-label={`${yLabel} against ${xLabel}`}
        onMouseMove={
          hover
            ? (e) => {
                const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
                const px = ((e.clientX - r.left) / r.width) * W;
                if (px < m.l || px > W - m.r) return setHx(null);
                setHx(x[0] + ((px - m.l) / (W - m.l - m.r)) * (x[1] - x[0]));
              }
            : undefined
        }
        onMouseLeave={() => setHx(null)}
      >
        {ticks(y[0], y[1]).map((t) => (
          <g key={`y${t}`}>
            <line x1={m.l} x2={W - m.r} y1={sy(t)} y2={sy(t)} stroke="currentColor" strokeOpacity={0.12} />
            <text x={m.l - 6} y={sy(t) + 3} textAnchor="end" fontSize={10} fill="currentColor">
              {fmt(t)}
            </text>
          </g>
        ))}
        {xt.map((t) => (
          <text key={`x${t}`} x={sx(t)} y={H - m.b + 14} textAnchor="middle" fontSize={10} fill="currentColor">
            {fmt(t)}
          </text>
        ))}
        <line x1={m.l} x2={W - m.r} y1={H - m.b} y2={H - m.b} stroke="currentColor" strokeOpacity={0.4} />
        <text x={(m.l + W - m.r) / 2} y={H - 6} textAnchor="middle" fontSize={10.5} fill="currentColor">
          {xLabel}
        </text>
        <text
          x={11}
          y={(m.t + H - m.b) / 2}
          textAnchor="middle"
          fontSize={10.5}
          fill="currentColor"
          transform={`rotate(-90 11 ${(m.t + H - m.b) / 2})`}
        >
          {yLabel}
        </text>
        {children(sx, sy)}
        {hover && hx !== null && (
          <line x1={sx(hx)} x2={sx(hx)} y1={m.t} y2={H - m.b} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="3 3" />
        )}
      </svg>
      {hover && hx !== null && (
        <div className="pointer-events-none absolute right-2 top-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--fg)] shadow">
          {hover(hx)}
        </div>
      )}
    </div>
  );
}

export function path(pts: [number, number][], sx: Scale, sy: Scale) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('');
}

export function band(lo: [number, number][], hi: [number, number][], sx: Scale, sy: Scale) {
  const top = hi.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('');
  const bot = [...lo].reverse().map(([a, b]) => `L${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('');
  return `${top}${bot}Z`;
}

export function Legend({ items }: { items: { color: string; label: string; dash?: boolean }[] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
          <svg width="18" height="8" aria-hidden>
            <line x1="1" x2="17" y1="4" y2="4" stroke={it.color} strokeWidth="2" strokeDasharray={it.dash ? '3 2' : undefined} />
          </svg>
          {it.label}
        </span>
      ))}
    </div>
  );
}

export function HBars({
  data,
  highlight,
  unit = ''
}: {
  data: { label: string; value: number; note?: string }[];
  highlight?: (label: string) => boolean;
  unit?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-1.5">
      {data.map((d) => (
        <div key={d.label} className="grid grid-cols-[9.5rem_1fr_3rem] items-center gap-3 text-sm" title={`${d.label}: ${d.value}${unit}`}>
          <span className="truncate text-[var(--fg-muted)]">{d.label}</span>
          <div className="h-3.5 rounded-sm bg-[var(--border)]/40">
            <div
              className="h-full rounded-r-[4px]"
              style={{
                width: `${(d.value / max) * 100}%`,
                minWidth: d.value > 0 ? 3 : 0,
                background: highlight?.(d.label) === false ? GRAY : ACCENT
              }}
            />
          </div>
          <span className="text-right tabular-nums text-[var(--fg)]">
            {d.value}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
      <p className="font-display text-3xl tracking-tight" style={{ color: ACCENT }}>
        {value}
      </p>
      <p className={`${MONO} mt-1.5 leading-snug text-[var(--fg-muted)]`}>{label}</p>
    </div>
  );
}

export function divColor(v: number, lim = 2.5) {
  const t = Math.max(-1, Math.min(1, v / lim));
  const a = Math.abs(t);
  return t >= 0 ? `rgba(220,38,38,${(0.08 + 0.85 * a).toFixed(3)})` : `rgba(37,99,235,${(0.08 + 0.85 * a).toFixed(3)})`;
}

export function Grid14({ values, label }: { values: number[]; label: string }) {
  return (
    <div>
      <div
        className="grid aspect-square w-full overflow-hidden rounded-md border border-[var(--border)] bg-white"
        style={{ gridTemplateColumns: 'repeat(14, 1fr)' }}
        role="img"
        aria-label={label}
      >
        {values.map((v, i) => (
          <div key={i} style={{ background: divColor(v) }} title={`row ${Math.floor(i / 14)}, col ${i % 14}: ${v.toFixed(2)} sd`} />
        ))}
      </div>
    </div>
  );
}
