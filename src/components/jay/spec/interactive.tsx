'use client';

import { useMemo, useState } from 'react';
import five from './data/five.json';
import pos from './data/pos.json';
import { ACCENT, IMG, MONO, Card, Tabs, Tex } from './ui';
import { BLUE, GRAY, RED, Grid14, Legend, Plot, band, divColor, path } from './charts';

const BANDS = ['Blue', 'Green', 'Red', 'NIR', 'SWIR1', 'SWIR2'];

type Scene = 'false' | 'ndvi' | 'ndwi' | 'nbr';
const SCENES: { id: Scene; label: string; text: string }[] = [
  {
    id: 'false',
    label: 'False colour',
    text: 'NIR, Red and Green shown as red, green and blue. Healthy vegetation reflects strongly in the near infrared, so it appears red; water is dark.'
  },
  {
    id: 'ndvi',
    label: 'NDVI',
    text: 'NDVI = (NIR - Red) / (NIR + Red). Higher values (darker green) mark dense, photosynthetically active vegetation; low values mark bare soil, built surfaces and water.'
  },
  {
    id: 'ndwi',
    label: 'NDWI',
    text: 'NDWI = (Green - NIR) / (Green + NIR). Open water stands out at the high end, which is why the river and its meanders separate cleanly from the fields.'
  },
  {
    id: 'nbr',
    label: 'NBR',
    text: 'NBR = (NIR - SWIR2) / (NIR + SWIR2). Used for burn severity and disturbance; healthy vegetation scores high, recently disturbed or bare ground low.'
  }
];

export function SpectralViewer() {
  const [s, setS] = useState<Scene>('false');
  const cur = SCENES.find((x) => x.id === s)!;
  return (
    <Card>
      <Tabs label="Spectral view" options={SCENES} value={s} onChange={setS} />
      <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-black">
        {SCENES.map((x) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={x.id}
            src={`${IMG}/scene_${x.id}.png`}
            alt={`Po Valley HLS scene, ${x.label}`}
            className={`h-auto w-full ${x.id === s ? 'block' : 'hidden'}`}
          />
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">{cur.text}</p>
      <p className="mt-2 text-xs text-[var(--fg-muted)]">HLS scene of the Po Valley, northern Italy. Index maps run from red (low) to green (high).</p>
    </Card>
  );
}

export function RatioDemo() {
  const [a, setA] = useState(0.4);
  const [b, setB] = useState(0.1);
  const [c, setC] = useState(1);
  const diff = c * a - c * b;
  const row = (label: string, val: number, set: (v: number) => void, id: string) => (
    <label htmlFor={id} className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3 text-sm text-[var(--fg-muted)]">
      {label}
      <input id={id} type="range" min={0.02} max={0.6} step={0.01} value={val} onChange={(e) => set(Number(e.target.value))} className="accent-emerald-500" />
      <span className="text-right tabular-nums text-[var(--fg)]">{val.toFixed(2)}</span>
    </label>
  );
  return (
    <Card>
      <p className={`${MONO} mb-4 text-[var(--fg-muted)]`}>Interactive scale invariance</p>
      <div className="space-y-3">
        {row('NIR  xₐ', a, setA, 'rd-a')}
        {row('Red  x_b', b, setB, 'rd-b')}
        <label htmlFor="rd-c" className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3 text-sm text-[var(--fg-muted)]">
          scale c
          <input id="rd-c" type="range" min={0.25} max={2.5} step={0.05} value={c} onChange={(e) => setC(Number(e.target.value))} className="accent-emerald-500" />
          <span className="text-right tabular-nums text-[var(--fg)]">×{c.toFixed(2)}</span>
        </label>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] p-3">
          <p className={`${MONO} text-[var(--fg-muted)]`}>scaled bands</p>
          <p className="mt-1 tabular-nums text-[var(--fg)]">
            {(c * a).toFixed(3)} , {(c * b).toFixed(3)}
          </p>
        </div>
        <div className="rounded-xl border p-3" style={{ borderColor: ACCENT }}>
          <p className={MONO} style={{ color: ACCENT }}>
            normalized difference
          </p>
          <p className="mt-1 font-display text-2xl tabular-nums text-[var(--fg)]">{((c * a - c * b) / (c * a + c * b)).toFixed(4)}</p>
          <p className="text-xs text-[var(--fg-muted)]">unchanged by c</p>
        </div>
        <div className="rounded-xl border border-[var(--border)] p-3">
          <p className={`${MONO} text-[var(--fg-muted)]`}>plain difference</p>
          <p className="mt-1 font-display text-2xl tabular-nums text-[var(--fg)]">{diff.toFixed(4)}</p>
          <p className="text-xs text-[var(--fg-muted)]">moves in proportion to c</p>
        </div>
      </div>
    </Card>
  );
}

type Test = 'P' | 'O' | 'R' | 'Resp';
const TESTS: { id: Test; label: string; title: string; text: string }[] = [
  {
    id: 'P',
    label: 'P · pair scale',
    title: 'Pair-scale invariance',
    text: 'Multiply both assigned bands a and b by k. The normalized difference is unchanged, so a ratio feature should not move.'
  },
  {
    id: 'O',
    label: 'O · other bands',
    title: 'Other-band invariance',
    text: 'Multiply the four unrelated bands by k and leave a and b alone. A feature that depends only on the a-b ratio should not move.'
  },
  {
    id: 'R',
    label: 'R · reciprocal',
    title: 'Reciprocal equivalence',
    text: 'Compare scaling a by k with scaling b by 1/k. Both give the same a/b, hence the same normalized difference, so the two activations should match.'
  },
  {
    id: 'Resp',
    label: 'Resp · responsiveness',
    title: 'Responsiveness',
    text: 'Scale a alone so the ratio really changes. The feature must move by at least 0.25 activation SD.'
  }
];

export function M2Tests() {
  const [t, setT] = useState<Test>('P');
  const [k, setK] = useState(1.25);
  const cur = TESTS.find((x) => x.id === t)!;
  const mult = (i: number): string[] => {
    const isA = i === 4;
    const isB = i === 5;
    const f = (v: number) => `×${Number(v.toFixed(3))}`;
    if (t === 'P') return [isA || isB ? f(k) : '×1'];
    if (t === 'O') return [isA || isB ? '×1' : f(k)];
    if (t === 'R') return [isA ? f(k) : '×1', isB ? f(1 / k) : '×1'];
    return [isA ? f(k) : '×1'];
  };
  const changed = (i: number) => mult(i).some((m) => m !== '×1');
  return (
    <Card>
      <Tabs label="M2 test" options={TESTS} value={t} onChange={setT} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className={`${MONO} mr-1 text-[var(--fg-muted)]`}>k</span>
        {[1.1, 1.25, 1.5, 2].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setK(v)}
            className={`rounded-md border px-2.5 py-1 font-mono text-xs ${k === v ? 'text-black' : 'border-[var(--border)] text-[var(--fg-muted)]'}`}
            style={k === v ? { background: ACCENT, borderColor: ACCENT } : undefined}
          >
            ×{v}
          </button>
        ))}
        <span className="text-xs text-[var(--fg-muted)]">each also run with its reciprocal ×{(1 / k).toFixed(2)}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {BANDS.map((bn, i) => (
          <div
            key={bn}
            className="rounded-xl border p-2.5 text-center"
            style={{ borderColor: i >= 4 ? ACCENT : 'var(--border)', background: changed(i) ? 'rgba(16,185,129,0.12)' : undefined }}
          >
            <p className="text-xs text-[var(--fg-muted)]">
              {bn}
              {i === 4 ? ' (a)' : i === 5 ? ' (b)' : ''}
            </p>
            {mult(i).map((m, j) => (
              <p key={j} className="font-mono text-sm text-[var(--fg)]">
                {t === 'R' && mult(i).length > 1 ? (j === 0 ? 'run 1 ' : 'run 2 ') : ''}
                {m}
              </p>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 font-display text-xl text-[var(--fg)]">{cur.title}</p>
      <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">{cur.text}</p>
      <p className="mt-3 text-xs text-[var(--fg-muted)]">Shown for NBR2 (a = SWIR1, b = SWIR2). Interventions are applied to reflectance before input normalization.</p>
    </Card>
  );
}

type NName = 'L1 n411' | 'L1 n692' | 'L0 n3998' | 'L0 n669' | 'L0 n853';
type NData = {
  fingerprint: number[];
  fp_q25: number[];
  fp_q75: number[];
  fp_res: number;
  heldout: number[][];
  scatter: number[][];
  pre: number[][];
  post: number[][];
  por: Record<string, { P: number; O: number; R: number }>;
  gelu: {
    tail_index_pre: number;
    tail_index_post: number;
    share_pre_below0_flat_half: number;
    heldout_r2_pre: number;
    heldout_r2_post: number;
    active_side: string;
  };
};
const FIVE = five as unknown as Record<NName, NData>;

const META: Record<
  NName,
  {
    pair: string;
    ratio: string;
    pi: [number, number];
    sel: string;
    z125: number;
    r2: number;
    r2b: number;
    r26: number;
    untr: string;
    worst2: string;
    rho: string;
    file: string;
    fires: string;
    read: string;
  }
> = {
  'L1 n411': {
    pair: 'SWIR1-SWIR2 (NBR2)',
    ratio: 'NBR2',
    pi: [4, 5],
    sel: 'Strict M1',
    z125: 0.1,
    r2: 0.51,
    r2b: 0.52,
    r26: 0.5,
    untr: '0.98',
    worst2: 'R (1.68)',
    rho: '-0.05',
    file: 'L1_n411',
    fires: 'Dense vegetation with high NBR2. Top 100 pilot patches: Borneo 43, Amazon 25, Ganges delta 7, Mekong delta 5; median NBR2 0.45 against 0.22 overall.',
    read: 'The most ratio-driven of the five. Brightness and the other bands add nothing to its fit, and at a fixed ratio its activation is independent of brightness. It responds to the high-NBR2 tail and fails the reciprocal test at ×2.'
  },
  'L1 n692': {
    pair: 'SWIR1-SWIR2 (NBR2)',
    ratio: 'NBR2',
    pi: [4, 5],
    sel: 'Strict M1',
    z125: 0.1,
    r2: 0.56,
    r2b: 0.6,
    r26: 0.7,
    untr: '0.57',
    worst2: 'P (0.19)',
    rho: '+0.25',
    file: 'L1_n692',
    fires: 'Arid scenes with low NBR2. Top 100: Central Australia 93, Sonoran Desert 5, Sahel 2; median NBR2 0.07, NDVI 0.14.',
    read: 'Same band pair as n411, different information. Its fit rises from 0.56 to 0.70 with all six bands, it tracks brightness at a fixed ratio, and its residual keeps strong spatial structure.'
  },
  'L0 n3998': {
    pair: 'Red-SWIR2',
    ratio: 'Red-SWIR2',
    pi: [2, 5],
    sel: 'Shared-pair group',
    z125: 0.07,
    r2: 0.75,
    r2b: 0.85,
    r26: 0.87,
    untr: '0.34',
    worst2: 'R (0.53)',
    rho: '-0.32',
    file: 'L0_n3998',
    fires: 'Cropland and grassland with strongly negative Red-SWIR2. Top sites: Cerrado 25, Ukraine 24, Pampas 21, Iowa 14, Saskatchewan 11; median -0.55 against -0.26.',
    read: 'Strong Red-SWIR2 selectivity with a substantial brightness component (0.75 to 0.85). One of the correlated trio ablated jointly in M3.'
  },
  'L0 n669': {
    pair: 'Red-SWIR2',
    ratio: 'Red-SWIR2',
    pi: [2, 5],
    sel: 'Shared-pair group',
    z125: 0.08,
    r2: 0.69,
    r2b: 0.78,
    r26: 0.8,
    untr: '0.50',
    worst2: 'R (0.43)',
    rho: '-0.31',
    file: 'L0_n669',
    fires: 'Cropland and grassland with low Red relative to SWIR2.',
    read: 'Closely tracks n3998: spectrally selective, brightness-dependent and one-tailed.'
  },
  'L0 n853': {
    pair: 'Red-SWIR2',
    ratio: 'Red-SWIR2',
    pi: [2, 5],
    sel: 'Shared-pair group',
    z125: 0.09,
    r2: 0.68,
    r2b: 0.76,
    r26: 0.77,
    untr: '0.36',
    worst2: 'R (0.95)',
    rho: '-0.22',
    file: 'L0_n853',
    fires: 'Cropland and grassland with low Red relative to SWIR2.',
    read: 'The least invariant of the trio at ×2 (reciprocal error 0.95), with the same brightness dependence.'
  }
};
const NAMES = Object.keys(META) as NName[];

function Fingerprint({ d, pi }: { d: NData; pi: [number, number] }) {
  const W = 420;
  const H = 210;
  const m = { l: 40, r: 8, t: 10, b: 28 };
  const lim = 0.6;
  const sy = (v: number) => m.t + ((lim - v) / (2 * lim)) * (H - m.t - m.b);
  const bw = (W - m.l - m.r) / 6;
  const sign = d.fingerprint[pi[0]] >= 0 ? 1 : -1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full text-[var(--fg-muted)]" role="img" aria-label="Six-band elasticity fingerprint">
      {[-0.5, -0.25, 0, 0.25, 0.5].map((t) => (
        <g key={t}>
          <line x1={m.l} x2={W - m.r} y1={sy(t)} y2={sy(t)} stroke="currentColor" strokeOpacity={t === 0 ? 0.5 : 0.12} />
          <text x={m.l - 6} y={sy(t) + 3} fontSize={10} textAnchor="end" fill="currentColor">
            {t}
          </text>
        </g>
      ))}
      {BANDS.map((bn, i) => {
        const v = d.fingerprint[i];
        const x = m.l + i * bw + bw * 0.25;
        const exact = i === pi[0] ? 0.5 * sign : i === pi[1] ? -0.5 * sign : 0;
        return (
          <g key={bn}>
            {exact !== 0 && (
              <rect x={x - 3} width={bw * 0.5 + 6} y={Math.min(sy(exact), sy(0))} height={Math.abs(sy(exact) - sy(0))} fill="none" stroke="currentColor" strokeDasharray="3 3" />
            )}
            <rect
              x={x}
              width={bw * 0.5}
              y={Math.min(sy(v), sy(0))}
              height={Math.max(1, Math.abs(sy(v) - sy(0)))}
              rx={2}
              fill={i === pi[0] || i === pi[1] ? ACCENT : GRAY}
            >
              <title>{`${bn}: median share ${v.toFixed(3)} (IQR ${d.fp_q25[i].toFixed(2)} to ${d.fp_q75[i].toFixed(2)})`}</title>
            </rect>
            <line x1={x + bw * 0.25} x2={x + bw * 0.25} y1={sy(d.fp_q25[i])} y2={sy(d.fp_q75[i])} stroke="currentColor" strokeWidth={1.2} />
            <text x={x + bw * 0.25} y={H - 10} fontSize={10} textAnchor="middle" fill="currentColor">
              {bn}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Curve({ d, name }: { d: NData; name: NName }) {
  const xs = d.scatter.map((p) => p[0]);
  const ys = d.scatter.map((p) => p[1]);
  const x: [number, number] = [Math.min(...xs), Math.max(...xs)];
  const y: [number, number] = [Math.min(...ys, 0) - 0.05, Math.max(...ys) + 0.05];
  const med = d.heldout.map((r) => [r[0], r[1]] as [number, number]);
  const q1 = d.heldout.map((r) => [r[0], r[2]] as [number, number]);
  const q3 = d.heldout.map((r) => [r[0], r[3]] as [number, number]);
  return (
    <Plot
      x={x}
      y={y}
      xLabel={`${META[name].ratio} (held-out patches)`}
      yLabel="activation"
      hover={(hx) => {
        const r = d.heldout.reduce((best, c) => (Math.abs(c[0] - hx) < Math.abs(best[0] - hx) ? c : best));
        return (
          <span>
            {META[name].ratio} {r[0].toFixed(2)}: median {r[1].toFixed(2)}
          </span>
        );
      }}
    >
      {(sx, sy) => (
        <>
          {d.scatter.map((p, i) => (
            <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={1.6} fill={GRAY} fillOpacity={0.35} />
          ))}
          <path d={band(q1, q3, sx, sy)} fill={ACCENT} fillOpacity={0.18} />
          <path d={path(med, sx, sy)} fill="none" stroke={ACCENT} strokeWidth={2} />
        </>
      )}
    </Plot>
  );
}

function PorChart({ d }: { d: NData }) {
  const ks = ['x1.1', 'x1.25', 'x1.5', 'x2'];
  const xv = [1.1, 1.25, 1.5, 2];
  const series: { key: 'P' | 'O' | 'R'; color: string; label: string }[] = [
    { key: 'P', color: ACCENT, label: 'P pair scale' },
    { key: 'O', color: BLUE, label: 'O other bands' },
    { key: 'R', color: RED, label: 'R reciprocal' }
  ];
  const ymax = Math.max(...ks.flatMap((k) => [d.por[k].P, d.por[k].O, d.por[k].R]));
  return (
    <>
      <Plot
        x={[1.05, 2.05]}
        y={[0, Math.max(0.3, ymax * 1.08)]}
        xLabel="scale factor k"
        yLabel="error (activation SD)"
        xTicks={xv}
        hover={(hx) => {
          const i = xv.reduce((b, v, j) => (Math.abs(v - hx) < Math.abs(xv[b] - hx) ? j : b), 0);
          const r = d.por[ks[i]];
          return (
            <span>
              ×{xv[i]}: P {r.P.toFixed(2)} · O {r.O.toFixed(2)} · R {r.R.toFixed(2)}
            </span>
          );
        }}
      >
        {(sx, sy) => (
          <>
            <line x1={sx(1.05)} x2={sx(2.05)} y1={sy(0.1)} y2={sy(0.1)} stroke="currentColor" strokeDasharray="4 3" strokeOpacity={0.7} />
            <text x={sx(2.03)} y={sy(0.1) - 4} fontSize={9.5} textAnchor="end" fill="currentColor">
              pass line 0.10
            </text>
            {series.map((s) => (
              <g key={s.key}>
                <path d={path(xv.map((v, i) => [v, d.por[ks[i]][s.key]] as [number, number]), sx, sy)} fill="none" stroke={s.color} strokeWidth={2} />
                {xv.map((v, i) => (
                  <circle key={v} cx={sx(v)} cy={sy(d.por[ks[i]][s.key])} r={3.5} fill={s.color} stroke="var(--bg-subtle)" strokeWidth={1.5} />
                ))}
              </g>
            ))}
          </>
        )}
      </Plot>
      <Legend items={series.map((s) => ({ color: s.color, label: s.label }))} />
    </>
  );
}

export function FiveExplorer() {
  const [n, setN] = useState<NName>('L1 n411');
  const d = FIVE[n];
  const m = META[n];
  return (
    <Card className="p-4 sm:p-6">
      <Tabs label="Neuron" options={NAMES.map((x) => ({ id: x, label: x }))} value={n} onChange={setN} />
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ['assigned pair', m.pair],
          ['Z at ×1.25', m.z125.toFixed(2)],
          ['held-out ratio R²', m.r2.toFixed(2)],
          ['M1 residual (untrained twin)', `${d.fp_res.toFixed(2)} (${m.untr})`]
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-[var(--border)] p-3">
            <p className={`${MONO} text-[var(--fg-muted)]`}>{k}</p>
            <p className="mt-1 text-[var(--fg)]">{v}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>Six-band fingerprint (median share, IQR)</p>
          <Fingerprint d={d} pi={m.pi} />
          <p className="text-xs text-[var(--fg-muted)]">Dashed boxes: exact ratio (±0.5). 2,382 pilot tokens.</p>
        </div>
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>Activation vs {m.ratio}</p>
          <Curve d={d} name={n} />
          <p className="text-xs text-[var(--fg-muted)]">Grey: 600 held-out patches. Line and band: median and IQR over 20 bins of 18,365 patches.</p>
        </div>
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>Finite-scale errors by k</p>
          <PorChart d={d} />
        </div>
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>How much does the ratio explain?</p>
          <div className="space-y-2.5 pt-2">
            {[
              ['ratio only', m.r2],
              ['ratio + brightness', m.r2b],
              ['all six bands', m.r26]
            ].map(([k, v]) => (
              <div key={k as string} className="grid grid-cols-[9rem_1fr_2.5rem] items-center gap-3 text-sm">
                <span className="text-[var(--fg-muted)]">{k}</span>
                <div className="h-3.5 rounded-sm bg-[var(--border)]/40">
                  <div className="h-full rounded-r-[4px]" style={{ width: `${(v as number) * 100}%`, background: ACCENT }} />
                </div>
                <span className="text-right tabular-nums text-[var(--fg)]">{(v as number).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--fg-muted)]">Held-out R², 75 sites. Fixed-ratio brightness ρ = {m.rho}. Worst test at ×2: {m.worst2}.</p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--fg)]">{m.read}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{m.fires}</p>
        </div>
      </div>
      <figure className="mt-6">
        <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/map_${m.file}.png`} alt={`${n} on four held-out tiles`} className="mx-auto h-auto w-full max-w-xl" loading="lazy" />
        </div>
        <figcaption className="mt-2 text-xs text-[var(--fg-muted)]">
          {n} on held-out tiles at the 10th, 40th, 70th and 95th percentile of mean activation. Rows: false colour, activation, assigned index, log brightness,
          residual after the ratio response.
        </figcaption>
      </figure>
    </Card>
  );
}

export function GeluViewer() {
  const [n, setN] = useState<NName>('L1 n411');
  const d = FIVE[n];
  const g = d.gelu;
  const mk = (rows: number[][], label: string, color: string) => {
    const xs = rows.map((r) => r[0]);
    const lo = Math.min(...rows.map((r) => r[2]));
    const hi = Math.max(...rows.map((r) => r[3]));
    const pad = (hi - lo) * 0.08;
    return (
      <Plot x={[Math.min(...xs), Math.max(...xs)]} y={[lo - pad, hi + pad]} xLabel={`${META[n].ratio} (pilot patches)`} yLabel={label} height={220}>
        {(sx, sy) => (
          <>
            {lo < 0 && hi > 0 && <line x1={sx(Math.min(...xs))} x2={sx(Math.max(...xs))} y1={sy(0)} y2={sy(0)} stroke="currentColor" strokeOpacity={0.45} />}
            <path d={band(rows.map((r) => [r[0], r[2]]), rows.map((r) => [r[0], r[3]]), sx, sy)} fill={color} fillOpacity={0.18} />
            <path d={path(rows.map((r) => [r[0], r[1]]), sx, sy)} fill="none" stroke={color} strokeWidth={2} />
          </>
        )}
      </Plot>
    );
  };
  return (
    <Card className="p-4 sm:p-6">
      <Tabs label="Neuron" options={NAMES.map((x) => ({ id: x, label: x }))} value={n} onChange={setN} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>Before GELU: projection z</p>
          {mk(d.pre, 'pre-activation z', BLUE)}
        </div>
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>After GELU: activation a = GELU(z)</p>
          {mk(d.post, 'activation a', RED)}
        </div>
      </div>
      <p className="mt-2 text-xs text-[var(--fg-muted)]">Median and IQR over 20 bins of 260,978 pilot patches.</p>
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ['tail index T', `${g.tail_index_pre.toFixed(2)} → ${g.tail_index_post.toFixed(2)}`],
          ['flat-half z < 0', `${Math.round(g.share_pre_below0_flat_half * 100)}%`],
          ['held-out ratio R²', `${g.heldout_r2_pre.toFixed(2)} → ${g.heldout_r2_post.toFixed(2)}`],
          ['active tail', g.active_side === 'upper' ? `high ${META[n].ratio}` : `low ${META[n].ratio}`]
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-[var(--border)] p-3">
            <p className={`${MONO} text-[var(--fg-muted)]`}>{k}</p>
            <p className="mt-1 tabular-nums text-[var(--fg)]">{v}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function GeluFunction() {
  const pts = useMemo(() => {
    const out: [number, number][] = [];
    for (let z = -4; z <= 3.001; z += 0.05) {
      const t = Math.tanh(Math.sqrt(2 / Math.PI) * (z + 0.044715 * z ** 3));
      out.push([z, 0.5 * z * (1 + t)]);
    }
    return out;
  }, []);
  return (
    <div>
      <Plot x={[-4, 3]} y={[-0.4, 3]} xLabel="pre-activation z" yLabel="GELU(z)" height={200}>
        {(sx, sy) => (
          <>
            <rect x={sx(-4)} width={sx(0) - sx(-4)} y={sy(3)} height={sy(-0.4) - sy(3)} fill={GRAY} fillOpacity={0.12} />
            <text x={sx(-2)} y={sy(2.6)} fontSize={10} textAnchor="middle" fill="currentColor">
              z &lt; 0: slope near 0
            </text>
            <path d={path(pts, sx, sy)} fill="none" stroke={ACCENT} strokeWidth={2} />
          </>
        )}
      </Plot>
    </div>
  );
}

const TRIO = ['n3998', 'n669', 'n853'];
const MATS: { title: string; note: string; vals: number[][] }[] = [
  {
    title: 'Activation correlation',
    note: 'Pearson r, 18,365 held-out patches (99.6-99.9th percentile of random pairs).',
    vals: [
      [1, 0.85, 0.85],
      [0.85, 1, 0.8],
      [0.85, 0.8, 1]
    ]
  },
  {
    title: 'Incoming fc1 cosine',
    note: '98-99th percentile of random layer-0 pairs.',
    vals: [
      [1, 0.16, 0.19],
      [0.16, 1, 0.15],
      [0.19, 0.15, 1]
    ]
  },
  {
    title: 'Outgoing fc2 cosine',
    note: 'Nearly orthogonal output directions.',
    vals: [
      [1, -0.03, -0.05],
      [-0.03, 1, -0.0],
      [-0.05, -0.0, 1]
    ]
  }
];

export function TrioMatrices() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {MATS.map((M) => (
        <Card key={M.title} className="p-4">
          <p className={`${MONO} mb-3 text-[var(--fg)]`}>{M.title}</p>
          <div className="grid grid-cols-[2.6rem_repeat(3,1fr)] gap-1 text-center text-xs">
            <span />
            {TRIO.map((t) => (
              <span key={t} className="text-[var(--fg-muted)]">
                {t}
              </span>
            ))}
            {M.vals.map((row, i) => (
              <div key={i} className="contents">
                <span className="self-center text-right text-[var(--fg-muted)]">{TRIO[i]}</span>
                {row.map((v, j) => (
                  <span
                    key={j}
                    className="rounded-md py-2.5 tabular-nums"
                    title={`${TRIO[i]} vs ${TRIO[j]}: ${v.toFixed(2)}`}
                    style={{
                      background: i === j ? 'transparent' : `rgba(16,185,129,${(0.08 + 0.8 * Math.abs(v)).toFixed(2)})`,
                      color: i === j ? 'var(--fg-muted)' : Math.abs(v) > 0.5 ? '#000' : 'var(--fg)',
                      border: i === j ? '1px dashed var(--border)' : undefined
                    }}
                  >
                    {i === j ? '1' : v.toFixed(2)}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--fg-muted)]">{M.note}</p>
        </Card>
      ))}
    </div>
  );
}

type PosN = { n: number; axis: 'row' | 'col'; pref: number; r2u: number; r2m: number; lm: string; corr: number; u: number[]; m: number[] };
const POS = pos as unknown as { atlas: PosN[]; prefs: { row: number[]; col: number[] } };

export function PositionAtlas() {
  const [axis, setAxis] = useState<'row' | 'col'>('row');
  const list = POS.atlas.filter((a) => a.axis === axis).sort((a, b) => a.pref - b.pref);
  const [sel, setSel] = useState<number>(list[0].n);
  const cur = POS.atlas.find((a) => a.n === sel && a.axis === axis) ?? list[0];
  const counts = POS.prefs[axis];
  const cmax = Math.max(...counts);
  return (
    <Card className="p-4 sm:p-6">
      <Tabs
        label="Axis"
        options={[
          { id: 'row', label: `Row-tuned (640)` },
          { id: 'col', label: `Column-tuned (577)` }
        ]}
        value={axis}
        onChange={(v) => {
          setAxis(v);
          const first = POS.atlas.filter((a) => a.axis === v).sort((a, b) => a.pref - b.pref)[0];
          setSel(first.n);
        }}
      />
      <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>Preferred {axis === 'row' ? 'row' : 'column'}</p>
      <div className="mb-5 flex flex-wrap gap-1.5">
        {list.map((a) => (
          <button
            key={a.n}
            type="button"
            onClick={() => setSel(a.n)}
            className={`h-8 w-8 rounded-md border font-mono text-xs ${a.n === cur.n ? 'text-black' : 'border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'}`}
            style={a.n === cur.n ? { background: ACCENT, borderColor: ACCENT } : undefined}
            aria-label={`${axis} ${a.pref}, neuron ${a.n}`}
          >
            {a.pref}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1fr_1.1fr]">
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>All 196 patches visible</p>
          <Grid14 values={cur.u} label={`L23 n${cur.n} unmasked activation map`} />
          <p className="mt-1.5 text-xs tabular-nums text-[var(--fg-muted)]">position R² {cur.r2u.toFixed(2)}</p>
        </div>
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>75% masked (49 visible per pass)</p>
          <Grid14 values={cur.m} label={`L23 n${cur.n} masked activation map`} />
          <p className="mt-1.5 text-xs tabular-nums text-[var(--fg-muted)]">
            position R² {cur.r2m.toFixed(2)} · map r = {cur.corr.toFixed(2)} · label {cur.lm.startsWith('POS') ? 'kept' : 'lost'}
          </p>
        </div>
        <div>
          <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>Preferred {axis} across all {axis === 'row' ? 640 : 577} neurons</p>
          <div className="flex h-40 items-end gap-[3px] border-b border-[var(--border)]">
            {counts.map((c, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-[3px]"
                title={`${axis} ${i}: ${c} neurons`}
                style={{ height: `${(c / cmax) * 100}%`, background: i === cur.pref ? ACCENT : GRAY, opacity: i === cur.pref ? 1 : 0.55 }}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[0.65rem] text-[var(--fg-muted)]">
            <span>0</span>
            <span>{axis} index</span>
            <span>13</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--fg-muted)]">
            L23 n{cur.n}. Mean activation per patch on held-out tiles, standardized per map.
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-[var(--fg-muted)]">
        <span className="h-3 w-10 rounded-sm" style={{ background: `linear-gradient(90deg, ${divColor(-2.5)}, ${divColor(0)}, ${divColor(2.5)})` }} />
        -2.5 to +2.5 SD
      </div>
    </Card>
  );
}

export function CensusTex() {
  return <Tex block>{String.raw`\hat\eta_b \approx \frac{f\!\left(e^{+\varepsilon}x_b\right) - f\!\left(e^{-\varepsilon}x_b\right)}{2\varepsilon},\qquad \varepsilon = 0.05`}</Tex>;
}
