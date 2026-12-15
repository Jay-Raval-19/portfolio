'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import ContrastCursor from '@/components/animations/cursor/contrastCursor';
import { ACCENT, IMG, MONO, Bullets, Card, Fig, H3, P, Section, Table, Tex } from './ui';
import { HBars, Stat } from './charts';
import { CensusTex, FiveExplorer, GeluFunction, GeluViewer, M2Tests, PositionAtlas, RatioDemo, SpectralViewer, TrioMatrices } from './interactive';

const REPO = 'https://github.com/Jay-Raval-19/MDM-ResearchGroup-11';

const NAV = [
  ['overview', 'Overview'],
  ['questions', 'Research Questions'],
  ['spec', 'SPEC'],
  ['m1', 'M1'],
  ['m2', 'M2'],
  ['mechanisms', 'Mechanisms'],
  ['m3', 'M3'],
  ['m4', 'M4'],
  ['limitations', 'Limitations']
] as const;

function SectionNav() {
  const [active, setActive] = useState<string>('overview');
  useEffect(() => {
    const els = NAV.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = els[0]?.id ?? 'overview';
      for (const el of els) if (el.getBoundingClientRect().top <= 180) cur = el.id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <nav
      aria-label="Page sections"
      className="spec-nav sticky top-[68px] z-30 -mx-6 mb-4 overflow-x-auto border-y border-[var(--border)] bg-[var(--bg)]/90 px-6 backdrop-blur lg:-mx-16 lg:px-16"
    >
      <ul className="mx-auto flex max-w-5xl gap-1 py-2">
        {NAV.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`block whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[0.7rem] transition-colors ${
                active === id ? 'text-black' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
              style={active === id ? { background: ACCENT } : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Flow({ steps }: { steps: { t: string; s?: string; hi?: boolean }[] }) {
  return (
    <div className="my-6 flex flex-col items-stretch gap-2 md:flex-row md:flex-wrap md:items-center">
      {steps.map((st, i) => (
        <div key={st.t} className="flex flex-col items-center gap-2 md:flex-row">
          <div
            className="w-full rounded-xl border px-3.5 py-2.5 text-center md:w-auto"
            style={{ borderColor: st.hi ? ACCENT : 'var(--border)', background: st.hi ? 'rgba(16,185,129,0.10)' : 'var(--bg-subtle)' }}
          >
            <p className="text-sm text-[var(--fg)]">{st.t}</p>
            {st.s && <p className="text-[0.7rem] text-[var(--fg-muted)]">{st.s}</p>}
          </div>
          {i < steps.length - 1 && (
            <span className="text-[var(--fg-muted)]" aria-hidden>
              <span className="hidden md:inline">→</span>
              <span className="md:hidden">↓</span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

const RQS = [
  ['RQ1', 'Which spectral features emerge within the model?'],
  ['RQ2', 'Do these features implement normalized-difference computations?'],
  ['RQ3', 'Where do these representations emerge, and are they learned?'],
  ['RQ4', 'How robust are they across geographic conditions?'],
  ['RQ5', 'Does the model functionally use them?']
];

export default function SpecPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <style>{`
        @media print {
          header.fixed, .spec-nav { display: none !important; }
          figure { break-inside: avoid; }
        }
      `}</style>
      <ContrastCursor isActive={false} />
      <header className="relative overflow-hidden border-b border-[var(--border)] px-6 pb-14 pt-28 lg:px-16 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/40 via-teal-500/30 to-cyan-500/40 opacity-20" />
        <div className="relative mx-auto max-w-5xl">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            all projects
          </Link>
          <p className={`${MONO} mt-10 leading-relaxed`} style={{ color: ACCENT }}>
            Research Group 11 · Massive Data Mining, Prof. Ruixiang (Ryan) Tang · Rutgers University · Fall 2026
          </p>
          <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl leading-[1.02] tracking-tight text-[var(--fg)] lg:text-6xl">
            Testing Whether Earth Observation Foundation Models Compute Spectral Indices
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--fg-muted)]">
            Do geospatial foundation models learn physically meaningful spectral computations during pretraining, or do they merely retain information from which
            those computations can be recovered? We investigate this question through controlled spectral interventions, neuron-level analysis and functional
            ablations of Prithvi-EO-2.0.
          </p>
          <p className="mt-5 text-sm text-[var(--fg)]">Jay Raval, Jayraj Derasari, Ariq Serazi</p>
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            Code and experiments <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24 lg:px-16">
        <SectionNav />

        <Section id="overview" kicker="Overview" title="Does a foundation model rediscover spectral indices?">
          <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat value="98,304" label="neurons screened" />
            <Stat value="228" label="local ratio-like candidates" />
            <Stat value="5" label="approximate ratio-like neurons" />
            <Stat value="30.3%" label="final-layer position selectivity" />
          </div>

          <H3>Spectral bands and indices</H3>
          <P>
            A multispectral satellite image records how much sunlight each pixel reflects in several wavelength bands. Harmonized Landsat-Sentinel-2 (HLS)
            imagery has six: Blue, Green and Red in the visible range, near infrared (NIR), and two shortwave infrared bands, SWIR1 and SWIR2. Healthy leaves
            absorb Red and reflect NIR strongly, water absorbs almost all infrared, and leaf moisture and burned ground show up in the SWIR bands.
          </P>
          <P>
            Spectral indices condense these contrasts into normalized differences of two bands, (a − b) / (a + b). NDVI (NIR, Red) tracks vegetation, NDWI
            (Green, NIR) water, NBR (NIR, SWIR2) burn severity and NBR2 (SWIR1, SWIR2) moisture and post-fire change. Dividing by the sum cancels overall
            illumination, so haze, sun angle and shading scale both bands together and drop out.
          </P>
          <SpectralViewer />

          <H3>Prithvi-EO-2.0</H3>
          <P>
            Prithvi-EO-2.0 is a geospatial masked autoencoder built on a Vision Transformer and pretrained on multispectral, multitemporal HLS imagery. During
            pretraining most of each image is hidden and the model learns to reconstruct the missing reflectance. Its loss never mentions a spectral index, which
            makes it a natural place to ask whether such computations emerge on their own.
          </P>
          <Flow
            steps={[
              { t: 'Six-band HLS tile', s: '224 × 224 pixels, 30 m' },
              { t: 'Patch embedding + masking', s: '14 × 14 patch grid' },
              { t: 'ViT encoder', s: '24 blocks · 4,096 MLP neurons each', hi: true },
              { t: 'MAE decoder' },
              { t: 'Reconstructed reflectance' }
            ]}
          />
          <P>
            We study the frozen Prithvi-EO-2.0-300M-TL encoder. Each of its 24 blocks contains an MLP with 4,096 post-GELU neurons, 98,304 in total, and each 224
            × 224 tile becomes a 14 × 14 grid of patch tokens. Probing experiments across the project covered all six released variants: tiny-TL, 100M-TL, 300M,
            300M-TL, 600M and 600M-TL.
          </P>
        </Section>

        <Section id="questions" kicker="Research framework" title="Research questions">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RQS.map(([id, q]) => (
              <Card key={id}>
                <p className="font-mono text-xs" style={{ color: ACCENT }}>
                  {id}
                </p>
                <p className="mt-1 font-display text-xl leading-snug text-[var(--fg)]">{q}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="spec" kicker="Method" title="A spectral ratio has a mathematical fingerprint">
          <P>A normalized-difference index of bands a and b is</P>
          <Tex block>{String.raw`I_{a,b}(x) = \frac{x_a - x_b}{x_a + x_b}.`}</Tex>
          <P>Scaling every band by a constant c &gt; 0 leaves it unchanged:</P>
          <Tex block>{String.raw`I_{a,b}(cx) = \frac{c\,x_a - c\,x_b}{c\,x_a + c\,x_b} = I_{a,b}(x).`}</Tex>
          <RatioDemo />
          <P>If a feature depends on the image only through such an index, f(x) = φ(I<sub>a,b</sub>(x)), it inherits the invariance:</P>
          <Tex block>{String.raw`f(cx) = f(x)\quad\text{for all } c>0.`}</Tex>
          <P>Differentiating with respect to c and applying the chain rule with d(c x_b)/dc = x_b gives</P>
          <Tex block>{String.raw`\frac{d}{dc}f(cx) = \sum_{b=1}^{6} x_b\,\frac{\partial f}{\partial x_b}(cx) = 0,`}</Tex>
          <P>and evaluating at c = 1 yields Euler’s condition for a function homogeneous of degree zero:</P>
          <Tex block>{String.raw`\sum_{b=1}^{6} x_b\,\frac{\partial f}{\partial x_b}(x) = 0.`}</Tex>
          <P>Each term is a log-elasticity, the sensitivity of f to a proportional change in one band:</P>
          <Tex block>{String.raw`\eta_b = \frac{\partial f}{\partial \log x_b} = x_b\,\frac{\partial f}{\partial x_b},\qquad \sum_b \eta_b = 0.`}</Tex>
          <P>A function of a single two-band ratio therefore has a three-part fingerprint:</P>
          <Bullets
            items={[
              <>
                <b className="text-[var(--fg)]">Scale invariance:</b> the six elasticities sum to zero.
              </>,
              <>
                <b className="text-[var(--fg)]">Opposing sensitivity:</b> the two bands of the pair have equal and opposite elasticities, η<sub>a</sub> = −η<sub>b</sub>.
              </>,
              <>
                <b className="text-[var(--fg)]">Band specificity:</b> the other four bands have zero elasticity.
              </>
            ]}
          />
          <P>
            The local fingerprint provides a screening criterion. Finite-scale interventions then test whether the invariance persists under larger
            perturbations.
          </P>

          <H3>SPEC: Spectral Perturbation for Evaluating Computation</H3>
          <P>
            SPEC works entirely through interventions on the input bands. M1 screens every MLP neuron for the local fingerprint, and M2 tests whether candidates
            keep the finite-scale invariances of a normalized difference while still responding to the ratio. The mechanistic analysis, ablations (M3) and
            positional analysis (M4) build on what SPEC finds.
          </P>
          <Flow
            steps={[
              { t: 'Input reflectance' },
              { t: 'Band perturbations', s: 'before input normalization' },
              { t: 'Frozen encoder' },
              { t: 'Activation extraction', s: 'post-GELU MLP' },
              { t: 'Local fingerprint', s: 'M1', hi: true },
              { t: 'Candidate screening', s: 'M1', hi: true },
              { t: 'Finite-scale testing', s: 'M2', hi: true },
              { t: 'Held-out characterization' }
            ]}
          />
        </Section>

        <Section id="m1" kicker="M1 · local elasticity census" title="Measuring the fingerprint inside Prithvi">
          <P>
            We ran 1,428 HLS tiles from 25 sites through the frozen encoder, scaling one whole band at a time by e<sup>+0.05</sup> and e<sup>−0.05</sup> before
            input normalization while holding the other bands and metadata fixed. That is twelve perturbed forward passes per tile. From the post-GELU
            activations of all 24 MLP layers we estimate each log-elasticity by a central difference over 8,508 sampled tokens,
          </P>
          <CensusTex />
          <P>and repeat the identical procedure on three randomly initialized copies of the architecture.</P>

          <H3>Layer 1, neuron 411</H3>
          <P>
            L1 n411 responds to SWIR1 and SWIR2 with median sensitivity shares of +0.38 and −0.36, the other four bands sit near zero, and its residual is 0.044.
            The same neuron index in an untrained copy responds with one sign, mostly to NIR (+0.61), with residual 0.976.
          </P>
          <Fig
            src={`${IMG}/fig03a_n411_fp.png`}
            alt="Six-band fingerprint of L1 n411 in the pretrained and an untrained model"
            caption="Median sensitivity share per band for L1 n411, pretrained and untrained (2,382 pilot tokens). Whiskers: IQR. Dashed boxes: exact SWIR1-SWIR2 ratio."
            narrow
          />

          <H3>Screening criteria</H3>
          <P>
            With η̂<sub>n</sub> the elasticity vector of token n and t<sub>c</sub> one of 22 templates (15 band pairs, 6 single bands, brightness), a neuron is a
            strict candidate when all four criteria hold:
          </P>
          <Table
            head={['Criterion', 'Definition', 'Threshold', 'Rejects']}
            rows={[
              ['Direction d', <Tex key="d">{String.raw`\max_c \left|\operatorname{med}_n \cos(\hat\eta_n, t_c)\right|`}</Tex>, 'd ≥ 0.90, best template is a band pair', 'single-band and brightness responses'],
              ['Residual r', <Tex key="r">{String.raw`\operatorname{med}_n \tfrac{|\sum_b \hat\eta_{nb}|}{\sum_b |\hat\eta_{nb}|}`}</Tex>, 'r < 0.05', 'responses that move with every band'],
              ['Margin m', <Tex key="m">{String.raw`d_{\text{best}} - d_{\text{second}}`}</Tex>, 'm ≥ 0.10', 'ambiguous fingerprints'],
              ['Magnitude M', <Tex key="M">{String.raw`\operatorname{med}_n \|\hat\eta_n\| / \sigma_f`}</Tex>, 'M ≥ 0.10', 'near-silent neurons']
            ]}
            note="σ_f is the standard deviation of the neuron's activation across tokens."
          />

          <H3>Census results</H3>
          <P>
            228 of 98,304 pretrained neurons (0.232%) pass all four criteria, against none in each of the three untrained copies. Of these, 203 respond to NBR2 and
            208 occur in the first three layers. No NDVI-assigned neuron passes the screen.
          </P>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <p className={`${MONO} mb-3 text-[var(--fg-muted)]`}>By band pair</p>
              <HBars
                data={[
                  { label: 'SWIR1-SWIR2', value: 203 },
                  { label: 'Red-SWIR2', value: 8 },
                  { label: 'Green-Red', value: 7 },
                  { label: 'Blue-Green', value: 6 },
                  { label: 'Blue-Red', value: 3 },
                  { label: 'Red-SWIR1', value: 1 },
                  { label: 'other 9 pairs', value: 0 }
                ]}
              />
            </Card>
            <Card>
              <p className={`${MONO} mb-3 text-[var(--fg-muted)]`}>By layer</p>
              <HBars
                data={[
                  { label: 'Layer 0', value: 120 },
                  { label: 'Layer 1', value: 65 },
                  { label: 'Layer 2', value: 23 },
                  { label: 'Layer 3', value: 9 },
                  { label: 'Layer 4', value: 6 },
                  { label: 'Layer 5', value: 1 },
                  { label: 'L11, L20, L22, L23', value: 1 },
                  { label: 'other layers', value: 0 }
                ]}
              />
            </Card>
          </div>
        </Section>

        <Section id="m2" kicker="M2 · finite-scale invariance" title="Does a ratio-like fingerprint survive finite scaling?">
          <P>
            M1 measures sensitivity to ±5% nudges. M2 applies larger edits and asks whether a neuron keeps the invariances of a normalized difference while still
            responding when the ratio changes. With a and b the neuron’s assigned pair, there are four interventions.
          </P>
          <M2Tests />
          <P>
            Each test reports the median absolute change in activation over the tokens of 100 held-out tiles from 75 unseen sites, divided by the neuron’s
            activation SD and taken in the worse of the k and 1/k directions. A neuron passes when
          </P>
          <Tex block>{String.raw`Z = \max(P, O, R) \le 0.10 \quad\text{and}\quad \mathrm{Resp} \ge 0.25.`}</Tex>
          <P>
            The responsiveness floor rejects neurons that look invariant because they respond to nothing. The primary test is ×2; we also report ×1.25 and a
            breakdown curve at ×1.1, 1.25, 1.5 and 2.
          </P>
          <P>
            We evaluated 919 neurons: the 228 strict candidates, 251 additional candidates chosen so that every band pair is represented, 220 random controls and
            220 variance-matched controls.
          </P>

          <H3>Invariance breaks down with scale</H3>
          <P>
            No neuron passes at ×2. At ×1.25, eight strict candidates, five additional candidates and one control pass the invariance battery, and none of the 14
            passes at ×1.5. For the strict candidates, median Z rises from 0.09 at ×1.1 to 0.27 at ×1.25 and 1.81 at ×2. Random controls sit lower because they
            barely respond to the pair and fail responsiveness.
          </P>
          <Fig
            src={`${IMG}/fig04b_m2_breakdown.png`}
            alt="M2 invariance error by scale factor for each neuron group"
            caption="Median invariance error Z by scale factor (100 held-out tiles, 75 sites). Shaded: IQR of the 228 strict candidates. Diamonds: ratio-plus-brightness control. Dashed line: Z = 0.10."
          />
          <P>Three factors contribute to the breakdown:</P>
          <Bullets
            items={[
              <>
                <b className="text-[var(--fg)]">Local cancellation does not extend to finite scales.</b> The reciprocal test fails first for 198 of 228 strict
                candidates at ×1.25; at ×2 their median P / O / R errors are 0.58 / 0.39 / 1.78.
              </>,
              <>
                <b className="text-[var(--fg)]">Mixed information.</b> Held-out R² for the strict candidates is 0.31 for the ratio alone, 0.36 with brightness and
                0.45 with all six bands.
              </>,
              <>
                <b className="text-[var(--fg)]">Distribution shift.</b> The share of patches outside the empirical reflectance range grows from 6.6% unscaled to
                12.2% at ×1.25 and 64.3% at ×2.
              </>
            ]}
          />
          <Table
            head={['Calibration function', '×1.25', '×2']}
            rows={[
              ['Exact ratio', 'pass', 'pass'],
              ['Ratio + 0.1 × brightness', 'pass', 'fail'],
              ['Linear NDVI head trained on the encoder', 'pass', 'fail'],
              ['Linear NBR head trained on the encoder', 'pass', 'fail']
            ]}
            note="A small brightness term is enough to fail ×2, so approximate ratio-sensitive features can pass ×1.25 and still fail the stricter test."
          />
        </Section>

        <Section id="mechanisms" kicker="Mechanisms" title="The five strongest candidates">
          <P>
            Five neurons pass at ×1.25 and reach held-out ratio R² ≥ 0.50: two NBR2 neurons in layer 1 and three Red-SWIR2 neurons in layer 0. Their behaviour
            ranges from largely ratio-driven (n411) to a mix of ratio, brightness and scene information.
          </P>
          <FiveExplorer />
          <Fig
            src={`${IMG}/fig06_anatomy.png`}
            alt="Response anatomy of the five neurons"
            caption="Per neuron: six-band fingerprint; held-out activation vs ratio; finite-scale errors P, O, R at ×1.25 and ×2; activation over ratio and brightness with fixed-ratio Spearman ρ."
          />
          <Fig
            src={`${IMG}/patches.png`}
            alt="Top-activating pilot patches for L1 n411, L1 n692 and L0 n3998"
            caption="Top-activating pilot patches in false colour (NIR, Red, Green), with activation and index values."
            narrow
          />

          <H3>How GELU shapes spectral selectivity</H3>
          <Flow
            steps={[
              { t: 'Input token h', s: '1,024-d residual stream' },
              { t: 'fc1 projection', s: 'z = wᵀh + b' },
              { t: 'GELU', s: 'a = GELU(z)', hi: true },
              { t: 'Activation a' },
              { t: 'fc2 write', s: 'to residual stream' }
            ]}
          />
          <P>
            The pre-GELU projection already responds to the ratio across its whole range. GELU suppresses negative preactivations, transforming the existing
            spectral response into a tail-selective feature.
          </P>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_1.3fr]">
            <Card>
              <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>GELU</p>
              <GeluFunction />
            </Card>
            <Card>
              <p className={`${MONO} mb-2 text-[var(--fg-muted)]`}>Tail index</p>
              <Tex block>{String.raw`T = \frac{\Delta_{\text{active}}}{\Delta_{\text{active}} + \Delta_{\text{flat}}}`}</Tex>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                Δ is the range of the median activation across the ten ratio bins in each half of a 20-bin split. T = 0.5 for equal change on both sides, T = 1
                when one half is flat.
              </p>
            </Card>
          </div>
          <div className="mt-4">
            <GeluViewer />
          </div>
          <Table
            head={['Neuron', 'T pre → post', 'Ratio R² pre → post', 'Flat-half z < 0', '×2 error pre → post']}
            rows={[
              ['L1 n411 (NBR2)', '0.44 → 0.80', '0.57 → 0.51', '99%', '0.46 → 1.68'],
              ['L1 n692 (NBR2)', '0.37 → 0.86', '0.66 → 0.56', '99%', '0.63 → 0.19'],
              ['L0 n3998 (Red-SWIR2)', '0.42 → 0.88', '0.63 → 0.75', '83%', ''],
              ['L0 n669 (Red-SWIR2)', '0.45 → 0.88', '0.59 → 0.69', '81%', ''],
              ['L0 n853 (Red-SWIR2)', '0.43 → 0.89', '0.60 → 0.68', '92%', '']
            ]}
            note="T over 260,978 pilot patches; ratio R² on 75 held-out sites."
          />
          <P>
            GELU raises T for all five neurons. Ratio fit falls for the NBR2 pair and rises for the Red-SWIR2 trio, and higher tail selectivity does not track
            invariance: the ×2 error rises for n411 and falls for n692.
          </P>

          <H3>Observation and intervention disagree</H3>
          <P>
            For the three layer-0 neurons, observational fits on 18,365 held-out patches favour Red-SWIR1: R² 0.811 vs 0.755 for n3998 and 0.767 vs 0.694 for
            n669, with a tie for n853 (0.687 vs 0.682). Single-band interventions point elsewhere, with elasticities of −0.32 to −0.34 on Red, +0.31 to +0.33 on
            SWIR2 and only +0.02 to +0.03 on SWIR1. The two ratios correlate at r = 0.90, which lets the observational fit attribute the response to the wrong
            pair.
          </P>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Fig src={`${IMG}/fig09a_pred_bars.png`} alt="Observational R² for Red-SWIR1 and Red-SWIR2" caption="Held-out R² of Red-SWIR1 and Red-SWIR2 fits." />
            <Fig src={`${IMG}/fig09b_int_bars.png`} alt="Single-band intervention elasticities" caption="Median elasticity per band from single-band interventions." />
          </div>
          <P>
            Since a normalized difference is a monotone function of a two-band log contrast, we built a proxy from the measured median elasticities w<sub>b</sub>,
          </P>
          <Tex block>{String.raw`g(x) = \sum_{b=1}^{6} w_b \log x_b ,`}</Tex>
          <P>
            and fit a 20-bin response curve to this elasticity-weighted log-band contrast. It reaches held-out R² of 0.856, 0.796 and 0.770, above both ratios.
          </P>
          <Fig
            src={`${IMG}/fig08c_gelu_tail.png`}
            alt="Tail index, ratio fit, and proxy comparison"
            caption="(a) Tail index and (b) held-out ratio R² before (open) and after (filled) GELU. (c) Held-out R² of Red-SWIR1, Red-SWIR2 and the elasticity proxy g(x)."
          />

          <H3>Geographic response and spatial structure</H3>
          <P>
            n411 and n692 share a band pair but behave differently across the 75 held-out sites. We grouped the sites into forest (11), cropland (21), desert (8)
            and grassland (14) and compared activation at matched NBR2 where the groups overlap. n411 shows no site-group effect (p = 0.67, or 0.77 with
            brightness). n692 is 0.70 SD higher on desert than grassland at matched NBR2 and brightness (95% CI 0.18 to 1.47; omnibus p = 0.77).
          </P>
          <Fig
            src={`${IMG}/fig07a_geo_curves.png`}
            alt="Matched-NBR2 response curves by site group for n411 and n692"
            caption="Median activation vs NBR2 by site group, with site-bootstrap intervals; neighbouring-patch correlation before and after removing the NBR2 response."
          />
          <P>
            Removing each neuron’s NBR2 response curve eliminates most of n411’s spatial structure (neighbouring-patch correlation 0.22 → 0.04) and none of
            n692’s (0.52 → 0.52). The full feature library then explains 2.5% of n411’s residual and 31.3% of n692’s.
          </P>
          <Fig
            src={`${IMG}/maps2.png`}
            alt="False colour, activation, NBR2 and residual maps for n411 and n692 on held-out tiles"
            caption="Held-out tiles for n411 and n692: false colour, activation (SD units), NBR2, and residual after the NBR2 response."
            narrow
          />

          <H3>Population-level readouts</H3>
          <P>
            NBR2 is already linearly available before the layer 1 MLP runs. A ridge readout of the 1,024-d MLP input passes at ×1.25 (Z = 0.043, R² = 0.982),
            ahead of every individual neuron. The fc2 writes of n411 and n692 are nearly orthogonal to the block-output readout (cos = −0.01), and removing either
            leaves it essentially unchanged (Z 0.0404 intact, 0.0406 and 0.0405 without).
          </P>
          <Fig
            src={`${IMG}/fig10b_m2b_charts.png`}
            alt="Layer 1 NBR2 tracing"
            caption="Invariance error at ×1.25 and held-out R² for layer 1 NBR2 neurons and 1,024-d readouts at the MLP input (S1), pre-GELU (S2), post-GELU (S3) and block output (S4)."
          />
          <P>
            Untrained encoders also support strong readouts (R² 0.86-0.97), so we compare invariance instead. Across 130 layer-pair readouts per model at layers
            0-6, 11, 20, 22 and 23, pretraining lowers Z relative to the untrained copies in the early layers and the advantage reverses in the deep layers.
          </P>
          <Table
            head={['Layers (readouts)', 'Median ΔZ, MLP input', 'Median ΔZ, block output']}
            rows={[
              ['0-3 (49)', '−0.042', '−0.030'],
              ['4-6 (34)', '−0.031', '−0.021'],
              ['11-23 (47)', '+0.052', '+0.053']
            ]}
            note="ΔZ: pretrained minus mean of three untrained copies; negative favours pretraining."
          />
          <Fig
            src={`${IMG}/fig11_m2b_trained_rand.png`}
            alt="Pretrained vs untrained readout invariance by layer"
            caption="Readout invariance error at ×1.25 by layer for NDVI and NBR2, at the MLP input and block output. Blue: pretrained; grey: untrained copies."
          />
        </Section>

        <Section id="m3" kicker="M3 · functional importance" title="Do related neurons compensate for one another?">
          <P>
            We mean-ablated 20 candidates, the 13 that pass ×1.25 plus 7 ranked by invariance range, each against 20 variance-matched controls. The largest shift
            in the final-layer ratio readout is 0.61% of its SD. Five neurons exceed the 95th percentile of their controls: L0 n3998, L0 n853, L0 n2787, L1 n2277
            and L1 n1849. In masked reconstruction, the six neurons outside the control range each lower ratio reconstruction error by 0.17-0.54% when removed.
          </P>
          <Fig src={`${IMG}/fig12_m3_ablation.png`} alt="Single neuron ablation results" caption="Single-neuron ablation vs 20 variance-matched controls: (a) final-layer readout shift, % of SD; (b) change in masked reconstruction error." />
          <P>
            Small individual effects could hide redundancy. The three Red-SWIR2 neurons are a natural test: their activations correlate at 0.80-0.85, each pair
            shares 32-36 of its top 100 held-out patches (about 0.5 expected by chance), and 20 patches appear in all three lists. They read similar inputs but
            write in nearly orthogonal directions.
          </P>
          <TrioMatrices />
          <P>
            Singly, the three shift the readout by 0.61%, 0.25% and 0.43% of its SD; jointly, by 1.12%. The joint shift ranks first among 20 variance-matched
            control triples (median 0.47%) and second among 20 contribution-matched triples (median 0.64%, maximum 1.17%). To test for compensation we measure
            additivity on the per-patch readout changes δ:
          </P>
          <Tex block>{String.raw`A = \frac{\operatorname{RMS}(\delta_{\text{joint}})}{\operatorname{RMS}(\delta_1 + \delta_2 + \delta_3)}`}</Tex>
          <P>
            Compensation would push A above 1. The trio gives A = 0.964, the lowest of the 41 triples tested (controls 0.97-1.04): a small, approximately additive
            effect.
          </P>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.4fr_1fr]">
            <Fig src={`${IMG}/fig13b_trio_joint.png`} alt="Single and joint ablation of the trio vs control triples" caption="Readout shift (% SD) for single and joint ablation vs control triples." />
            <Fig src={`${IMG}/fig13c_trio_additivity.png`} alt="Additivity across 41 triples" caption="Additivity A for the trio and 40 control triples." />
          </div>
        </Section>

        <Section id="m4" kicker="M4 · positional features" title="Emergence of an organized positional representation">
          <P>
            We computed position-only R² for every MLP neuron in every layer. At layer 23, 30.3% of pretrained neurons reach held-out R² ≥ 0.30, against about
            0.1% in each untrained copy. The residual stream shows no matching peak (2.3% at layer 23).
          </P>
          <Fig
            src={`${IMG}/fig14a_pos_depth.png`}
            alt="Share of position-coding neurons by layer and masking robustness"
            caption="(a) Share of MLP neurons with position-only R² ≥ 0.30 by layer. (b) Layer 23 position-labelled neurons and (c) median position R², full and 75% masked input."
          />
          <Fig src={`${IMG}/s20_layers_res.png`} alt="Residual stream position R² by layer" caption="The same measure on residual-stream channels." narrow />
          <P>
            Comparing position against spectral, texture and context predictors labels 1,217 of 4,096 layer-23 neurons (29.7%) as positional. Assigning each to the
            axis carrying more of its map variance gives 640 row-tuned and 577 column-tuned neurons. Each responds to one to three rows or columns, and together
            they tile the 14 × 14 grid.
          </P>
          <PositionAtlas />
          <P>
            An additive row-plus-column model fits as well as a full 196-cell model (median R² 0.66 vs 0.65), while distance to the border (0.08) and a border
            indicator (0.02) explain little. The neurons encode localized coordinates rather than edges.
          </P>
          <Fig src={`${IMG}/s20_predictors.png`} alt="Comparison of positional predictors" caption="Median held-out R² of four positional predictors across the 1,217 position neurons." narrow />

          <H3>Robustness to masking</H3>
          <P>
            We repeated the analysis with 49 of 196 patches visible per pass, the 75% masking ratio used in pretraining, using four disjoint random subsets so that
            every patch is seen exactly once. 895 of the 1,217 neurons (73.5%) keep their positional label, median position R² falls from 0.66 to 0.44, and the
            median correlation between masked and unmasked maps is 0.96. The untrained copy has no positional neurons in either condition.
          </P>
          <Fig src={`${IMG}/s20_mask_design.png`} alt="Masking design with four disjoint passes" caption="Unmasked input and the four disjoint 49-patch masks." narrow />
          <Fig src={`${IMG}/s20_paired.png`} alt="Example neurons masked vs unmasked" caption="Three layer-23 neurons, unmasked (top) and masked (bottom)." narrow />
        </Section>

        <Section id="limitations" kicker="Conclusion" title="Conclusion">
          <P>
            Spectral perturbations reveal 228 neurons with local ratio-like fingerprints, concentrated in the earliest layers of Prithvi and predominantly sensitive
            to NBR2. None of the 919 neurons evaluated under finite scaling passes the ×2 test, while five exhibit approximate ratio-like behavior at milder scales.
          </P>
          <P>
            Mechanistic analysis shows how GELU shapes spectral sensitivity into tail-selective responses and how neurons sensitive to the same band pair can encode
            different information. Joint ablation of three closely related neurons produces a small, approximately additive effect on the downstream readout.
          </P>
          <P>
            The final encoder MLP exhibits a distinct positional representation, with row- and column-selective neurons that retain much of their spatial tuning
            under masking.
          </P>
          <H3>Limitations</H3>
          <P>
            Our analysis focuses on the frozen Prithvi-EO-2.0-300M-TL encoder. The breakdown of invariance under large spectral perturbations may partly reflect
            distribution shift. Extending the analysis to distributed representations and other Earth observation architectures remains an interesting direction
            for future work.
          </P>
        </Section>

        <section className="border-t border-[var(--border)] py-16">
          <h2 className="mb-6 font-display text-3xl tracking-tight text-[var(--fg)] lg:text-4xl">Research infrastructure</h2>
          <Bullets
            items={[
              <>
                <b className="text-[var(--fg)]">Dataset:</b> 15,274 HLS v2.0 tiles across 100 geographic sites.
              </>,
              <>
                <b className="text-[var(--fg)]">Compute:</b> GPU-accelerated experiments orchestrated through Slurm.
              </>,
              <>
                <b className="text-[var(--fg)]">Implementation:</b> PyTorch, timm and einops for the model; NumPy, SciPy and scikit-learn for analysis; rasterio
                and earthaccess for HLS data; custom intervention, census and ablation pipelines.
              </>,
              <>
                <b className="text-[var(--fg)]">Evaluation:</b> geographic holdout of 75 unseen sites and site-level bootstrap confidence intervals.
              </>
            ]}
          />
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            github.com/Jay-Raval-19/MDM-ResearchGroup-11 <ArrowUpRight size={14} />
          </a>
        </section>

        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
          back to all projects
        </Link>
      </main>
    </div>
  );
}
