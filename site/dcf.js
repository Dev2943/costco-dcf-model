// The COST_Model.xlsx valuation chain (Assumptions → IS → BS working capital → DCF), rebuilt cell for cell.
export const BASE = {
  salesGrowth: [0.07, 0.065, 0.06, 0.055, 0.05], feeGrowth: [0.12, 0.08, 0.07, 0.07, 0.07],
  merchPct: [0.89, 0.8895, 0.889, 0.8885, 0.888], sgaPct: [0.0912, 0.091, 0.0908, 0.0906, 0.0904],
  daPct: [0.0092, 0.0094, 0.0096, 0.0098, 0.01], capexPct: [0.0195, 0.0195, 0.019, 0.019, 0.0185], tax: 0.245,
  rf: 0.043, erp: 0.05, beta: 0.8, kd: 0.045, price: 840.12, g: 0.025, exitMult: 18,
};
const FY24 = { sales: 249625, fees: 4828, merch: 222358, rec: 2721, inv: 18647, oca: 1734, ap: 19421, sal: 4794, rew: 2435, def: 2501, ocl: 6210, shares: 444759, debt: 103 + 5794, cash: 9906 + 1238 };
const DSO = (FY24.rec / (FY24.sales + FY24.fees)) * 365, DIO = (FY24.inv / FY24.merch) * 365, DPO = (FY24.ap / FY24.merch) * 365;
const NWC24 = FY24.rec + FY24.inv + FY24.oca - FY24.ap - FY24.sal - FY24.rew - FY24.def - FY24.ocl;

export function wacc(a) {
  const mcap = a.price * FY24.shares / 1000, ke = a.rf + a.beta * a.erp, kd = a.kd * (1 - a.tax);
  return (mcap * ke + FY24.debt * kd) / (mcap + FY24.debt);
}
export function project(a) {
  let sales = FY24.sales, fees = FY24.fees, oca = FY24.oca, sal = FY24.sal, rew = FY24.rew, def = FY24.def, ocl = FY24.ocl, nwcPrev = NWC24;
  const yrs = [];
  for (let t = 0; t < 5; t++) {
    sales *= 1 + a.salesGrowth[t]; fees *= 1 + a.feeGrowth[t];
    const rev = sales + fees, merch = sales * a.merchPct[t], sga = sales * a.sgaPct[t], ebit = sales - merch + fees - sga, da = sales * a.daPct[t], capex = sales * a.capexPct[t];
    oca *= 1 + a.salesGrowth[t]; sal *= 1 + a.salesGrowth[t]; rew *= 1 + a.salesGrowth[t]; ocl *= 1 + a.salesGrowth[t]; def *= 1 + a.feeGrowth[t];
    const nwc = DSO * rev / 365 + DIO * merch / 365 + oca - DPO * merch / 365 - sal - rew - def - ocl;
    const fcf = ebit * (1 - a.tax) + da - capex - (nwc - nwcPrev); nwcPrev = nwc;
    yrs.push({ year: 2025 + t, sales, fees, rev, ebit, ebitda: ebit + da, fcf });
  }
  return yrs;
}
export function value(a, w = wacc(a), yrs = project(a)) {
  const pv = yrs.reduce((s, y, t) => s + y.fcf / (1 + w) ** (t + 0.5), 0);
  const last = yrs[4], tvG = w > a.g ? last.fcf * (1 + a.g) / (w - a.g) : NaN, pvTv = tvG / (1 + w) ** 4.5;
  const net = FY24.cash - FY24.debt, ev = pv + pvTv;
  const perShare = (ev + net) / FY24.shares * 1000;
  const tvX = last.ebitda * a.exitMult, exitShare = (pv + tvX / (1 + w) ** 4.5 + net) / FY24.shares * 1000;
  // reverse DCF: growth rate the market price implies, holding WACC and the forecast fixed
  const mktEv = a.price * FY24.shares / 1000 + FY24.debt - FY24.cash, reqTv = (mktEv - pv) * (1 + w) ** 4.5;
  const impliedG = (reqTv * w - last.fcf) / (reqTv + last.fcf);
  return { w, pv, pvTv, ev, perShare, exitShare, tvShare: pvTv / ev, impliedG, yrs };
}
export const FACTS = FY24;
