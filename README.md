# Costco (NASDAQ: COST) — Three-Statement Model, DCF & Reverse DCF

**Live demo: [costco-dcf-model.vercel.app](https://costco-dcf-model.vercel.app/)**: value Costco with the model's own cash-flow chain, see the reverse-DCF implied growth, and use a live sensitivity grid.

A fully integrated financial model built from Costco's FY2024 SEC filings — and a demonstration of the modeling workflow analysts actually face on the job: **starting from a blank modeling shell and building it into a complete, balancing, decision-ready valuation.**

---

## Why there are two files

In practice, financial analysts and FP&A teams rarely start from a blank sheet *or* receive a finished model. They inherit a **template** — a structured shell with labels, formatting, and linkages half-built — and are expected to populate it, project it, and make it tie. This repo mirrors that reality with two files:

| File | What it is |
|---|---|
| **`COST_Model_TEMPLATE.xlsx`** | The unsolved shell — statement structure, row labels, number formatting, and one worked example per tab, with the data and formulas stripped out. This is the kind of starting point a firm hands you. |
| **`COST_Model.xlsx`** | The completed model — every statement built out, projected five years, fully linked, balancing to zero, with a DCF, sensitivity analysis, comps framework, and reverse DCF on top. |

The point of showing both: give me an unsolved modeling shell, and I can turn it into a rigorous, defensible valuation. That's the actual skill the job requires.

---

## What the completed model does

**Three linked statements**, FY2022–FY2024 actual and FY2025–FY2029 projected:
- Income statement ties to the 10-K to the dollar (revenue $254,453mm, operating income $9,285mm, net income $7,367mm, diluted EPS $16.56)
- Balance sheet **balances to zero in every projected year** — the genuine test of a linked model
- Cash flow statement connects net income to the change in cash, which flows back to the balance sheet

**Valuation:**
- DCF with a CAPM-based WACC, unlevered free cash flow, mid-year discounting, and terminal value computed both ways (perpetuity growth and exit multiple)
- 5×5 sensitivity grid (WACC × terminal growth)
- Comparable-company framework for triangulation

**The finding — a reverse DCF:**

A conventional DCF values Costco near **$330/share** against a market price around **$840**. Rather than forcing assumptions to fit the market, the model inverts the question: *what perpetual growth rate is the market actually pricing in?*

The answer is **6.3%** — versus long-run US nominal GDP of ~4.0%. The market is pricing Costco to outgrow the entire economy in perpetuity by more than two points. That's mathematically impossible on an infinite horizon, which reframes the whole question: the premium isn't about next year's numbers, it's a bet on the durability of the **membership annuity** — fees are 1.9% of revenue but ~52% of operating income, with 90%+ renewal rates and fresh pricing power from the September 2024 fee increase (the first since 2017).

---

## Model architecture

Seven tabs: `Assumptions` (every driver in a labeled, colour-coded cell) → `IS` → `BS` → `CF` (the three linked statements) → `DCF` (valuation + reverse DCF) → `Sensitivity` → `Comps`.

Colour convention: **blue** = hardcoded input, **black** = formula, **green** = cross-sheet link, **yellow** = assumption to refresh before use.

The statements are genuinely integrated: net income flows to retained earnings and to the top of the cash flow statement; working-capital changes flow off the balance sheet; ending cash flows back to the balance sheet; PP&E rolls forward as opening balance plus capex less depreciation. Balance sheet row 36 is the live check — it reads zero across all seven columns.

---

## Source data

Costco Wholesale FY2024 Form 10-K and Q4 FY2024 earnings release (Form 8-K, Exhibit 99.1, filed 2024-09-26). SEC EDGAR CIK 0000909832. All historical figures trace directly to those filings.

---

## Before reusing the model

Two inputs are stale by design and flagged yellow: the current share price (`DCF!D6`) and the comparable-company table (populate from a live market source). The risk-free rate, equity risk premium, and beta should also be refreshed to current values.

---

## Notes on scope

Operating leases are held flat rather than capitalized into net debt; no special dividends are forecast (Costco has paid four since 2012); FY2023 was a 53-week fiscal year and growth rates are as-reported. These simplifications are documented in the model and in the accompanying memo — stating a model's limitations plainly is part of doing it properly.

## Interactive explainer

Live at **[costco-dcf-model.vercel.app](https://costco-dcf-model.vercel.app/)**. `site/` is a static web page that explains this project interactively, with the core calculations ported to JavaScript and checked against the Python/Excel outputs. Run it locally with `cd site && python3 -m http.server 8000`; `vercel.json` deploys it as a static site.
