import { $, fmt, pct, slider, chart, legend, setStatus, heat } from './kit.js';
import * as D from './dcf.js';

const MARKET = D.BASE.price, GDP = 0.04, BASE_WACC = D.wacc(D.BASE);
const sgn = (v, d = 1, u = 'pp') => `${v > 0 ? '+' : v < 0 ? '−' : '±'}${Math.abs(v * 100).toFixed(d)} ${u}`;
const W = slider('wacc', { fmt: (v) => pct(v, 2), onInput: update });
const G = slider('g', { fmt: (v) => pct(v, 2), onInput: update });
const SG = slider('sg', { fmt: (v) => sgn(v), onInput: update });
const FG = slider('fg', { fmt: (v) => sgn(v, 0), onInput: update });
const SGA = slider('sga', { fmt: (v) => `${v > 0 ? '+' : v < 0 ? '−' : '±'}${Math.abs(v * 1e4).toFixed(0)} bps`, onInput: update });
const MULT = slider('mult', { fmt: (v) => `${v}×`, onInput: update });
W.set(BASE_WACC);

function assumptions() {
  const b = D.BASE;
  return { ...b, g: G.get(), exitMult: MULT.get(), salesGrowth: b.salesGrowth.map((x) => x + SG.get()), feeGrowth: b.feeGrowth.map((x) => x + FG.get()), sgaPct: b.sgaPct.map((x) => x + SGA.get()) };
}
const money = (v) => `$${fmt(v, 2)}`;

function update() {
  const a = assumptions(), w = W.get(), v = D.value(a, w);
  const ok = Number.isFinite(v.perShare);
  $('px').textContent = ok ? money(v.perShare) : 'n/a';
  $('px-vs').innerHTML = ok ? `${pct(v.perShare / MARKET - 1, 0)} vs the $840.12 market price` : 'growth must stay below the WACC';
  $('gap-fill').style.width = `${Math.min(100, Math.max(0, (ok ? v.perShare : 0) / 1200 * 100))}%`;
  $('gap-mkt').style.left = `${MARKET / 1200 * 100}%`;
  $('val-kpis').innerHTML = `
    <div><dt>Exit-multiple method</dt><dd>${money(v.exitShare)}</dd><span>${MULT.get()}× FY2029 EBITDA</span></div>
    <div><dt>Terminal value share</dt><dd>${ok ? pct(v.tvShare, 0) : '–'}</dd><span>of enterprise value</span></div>
    <div><dt>Growth the price implies</dt><dd>${pct(v.impliedG, 2)}</dd><span>at this WACC and forecast</span></div>`;
  const yrs = v.yrs, base = D.value(D.BASE).yrs;
  chart($('fcf-chart'), {
    title: 'Unlevered free cash flow by year', h: 220, x: { min: 2024.4, max: 2029.6, ticks: [2025, 2026, 2027, 2028, 2029], fmt: (x) => `FY${x}` }, y: { min: 0, fmt: (x) => fmt(x) },
    series: [{ type: 'bars', x: yrs.map((y) => y.year), y: yrs.map((y) => y.fcf), color: 'var(--ice)', bw: 34, opacity: 0.75 }, { type: 'dots', x: base.map((y) => y.year), y: base.map((y) => y.fcf), color: 'var(--amber)', r: 4 }],
    hover: (x) => { const k = Math.max(0, Math.min(4, Math.round(x) - 2025)); return { x: yrs[k].year, html: `FY${yrs[k].year} · FCF <b>$${fmt(yrs[k].fcf)}M</b> · base $${fmt(base[k].fcf)}M` }; },
  });
  reverse(a, w, v);
  sensitivity(a, w);
}

function reverse(a, w, v) {
  const gs = [], ps = [];
  for (let g = 0; g < Math.min(w - 0.004, 0.075); g += 0.001) { gs.push(g); ps.push(D.value({ ...a, g }, w).perShare); }
  const ig = v.impliedG;
  chart($('rev-chart'), {
    title: 'Value per share against perpetual growth', x: { label: 'growth rate, forever', fmt: (x) => pct(x, 0) }, y: { min: 0, max: Math.max(1400, MARKET * 1.3), fmt: (x) => `$${fmt(x)}` },
    series: [{ x: gs, y: ps, color: 'var(--ice)', width: 2.2 }],
    hlines: [{ y: MARKET, color: 'var(--amber)', label: 'market $840' }],
    vlines: [{ x: GDP, color: 'var(--ink-3)', label: 'nominal GDP 4%', right: true }, { x: G.get(), color: 'var(--ink-3)', label: 'your growth', dy: 16 }],
    marks: ig > 0 && ig < gs[gs.length - 1] ? [{ x: ig, y: MARKET, color: 'var(--amber)', label: pct(ig, 1) }] : [],
    hover: (x) => { const k = Math.max(0, Math.min(gs.length - 1, Math.round(x / 0.001))); return { x: gs[k], html: `growth <b>${pct(gs[k], 1)}</b> · value <b>${money(ps[k])}</b>` }; },
  });
  $('rev-legend').innerHTML = legend([['var(--ice)', 'DCF value per share'], ['var(--amber)', 'market price', true]]);
  $('rev-kpis').innerHTML = `
    <div><dt>Growth forever the price implies</dt><dd class="amber-t">${pct(ig, 2)}</dd><span>WACC ${pct(w, 2)}</span></div>
    <div><dt>Above nominal GDP by</dt><dd>${sgn(ig - GDP, 1)}</dd><span>a year, in perpetuity</span></div>`;
  $('rev-note').innerHTML = ig > GDP
    ? `To justify $840, Costco would have to outgrow the entire US economy by <b>${((ig - GDP) * 100).toFixed(1)} points a year, forever</b>. That's impossible on an infinite horizon, so either the market expects a much longer run of excess growth than five years, or the price is ahead of what cash flows can defend.`
    : `With these assumptions the price implies growth at or below GDP: the market price would be defensible.`;
}

function sensitivity(a) {
  const ws = [0.06, 0.065, 0.07, 0.075, 0.08], gs = [0.015, 0.02, 0.025, 0.03, 0.035];
  let h = `<thead><tr><th>WACC \\ g</th>${gs.map((g) => `<th>${pct(g, 1)}</th>`).join('')}</tr></thead><tbody>`;
  for (const w of ws) {
    h += `<tr><th>${pct(w, 1)}</th>`;
    for (const g of gs) { const p = D.value({ ...a, g }, w).perShare; h += `<td style="background:${heat(p / MARKET * 2 - 1.2)}">${money(p)}</td>`; }
    h += '</tr>';
  }
  $('sens').innerHTML = `${h}</tbody>`;
}

$('reset').addEventListener('click', () => { W.set(BASE_WACC); G.set(0.025); SG.set(0); FG.set(0); SGA.set(0); MULT.set(18); update(); });

try {
  update();
  setStatus('Recalculating the model in your browser · matches the workbook at base case');
} catch (e) { console.error(e); setStatus('Something went wrong loading the model.', false); }
