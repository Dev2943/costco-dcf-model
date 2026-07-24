# Costco Wholesale (NASDAQ: COST) — Valuation Summary

**Three-statement model, DCF, and comparable company analysis**
Built on FY2024 Form 10-K and Q4 FY2024 earnings release (8-K Ex-99.1, filed 2024-09-26)

---

## The finding

A conventional DCF values Costco at roughly **$330 per share**. The stock trades near **$840**. The gap is not a modeling error — it is the analysis.

Even the most generous corner of the sensitivity grid (6.0% WACC, 3.5% terminal growth) produces only $718. No defensible combination of discount rate and long-run growth reaches the market price.

So rather than reverse-engineering assumptions until the model agreed with the tape, I inverted the question: **holding the WACC and the five-year forecast fixed, what perpetual growth rate must the market be embedding?**

The answer is **6.3%** — against long-run US nominal GDP of roughly 4.0%. The market is pricing Costco to outgrow the entire economy, forever, by more than two percentage points.

That is mathematically impossible on an infinite horizon. Which means one of two things is true: either the market expects a materially longer period of excess growth than five years, or the shares are priced beyond what discounted cash flow can defend.

---

## Why Costco might deserve the premium

The bull case is not "it's a good retailer." It is the **membership annuity**:

- Membership fees were **$4,828mm in FY2024 — only 1.9% of total revenue, but roughly 52% of operating income.** Costco sells merchandise at close to cost (10.9% gross margin) and earns its profit on the subscription.
- **76.2 million paid members**, up 7.3% year over year, with a **92.9% renewal rate** in the US and Canada.
- Fees rose in September 2024 for the first time since 2017 — to $65 (Gold Star/Business) and $130 (Executive). Management guided to roughly $370mm of incremental revenue over two years. That is pricing power on a recurring revenue stream that no conventional retailer has.

Whether that annuity justifies a ~50x earnings multiple is the central question, and "the multiple has always been high" is not an answer.

---

## Model architecture

| Tab | Contents |
|---|---|
| **Assumptions** | Every driver in a labeled cell — growth, margins, working capital days, capital returns. Blue = input, black = formula, yellow = must refresh. |
| **IS** | Income statement, FY2022–FY2024 actual + FY2025–FY2029 projected. Ties to the 10-K to the dollar. |
| **BS** | Balance sheet, FY2023–FY2024 actual + five projected years. **Balances to zero in every year.** |
| **CF** | Cash flow statement linking net income to the change in cash, which feeds back to the balance sheet. |
| **DCF** | WACC build (CAPM), unlevered FCF, mid-year discounting, terminal value both ways, and the reverse DCF. |
| **Sensitivity** | Implied share price across a 5×5 WACC / terminal-growth grid. |
| **Comps** | Peer trading multiples. Yellow cells are deliberately empty — populate from a current market source. |

The three statements are genuinely linked: net income flows to retained earnings and to the top of the cash flow statement, working capital changes flow from the balance sheet, ending cash flows back to the balance sheet, and PP&E rolls forward with capex less depreciation. Row 36 of the balance sheet is the check — it reads zero in all seven columns.

---

## Before you use it

Two inputs are stale by construction and marked in yellow:

1. **Share price (DCF!D6)** — currently $840.12, Costco's average Q4 FY2024 repurchase price. Replace with the live price.
2. **Comps multiples** — the peer table is a template. Populate share prices, share counts, net debt, EBITDA, and net income from a current source.

The risk-free rate, equity risk premium, and beta should also be refreshed.

---

## Likely interview questions

**"Walk me through a DCF."** Project unlevered free cash flow — EBIT, tax it, add back D&A, subtract capex and the increase in working capital. Discount at WACC. Add a terminal value, either a perpetuity growth formula or an exit multiple. Sum to enterprise value, subtract net debt, divide by diluted shares.

**"If depreciation increases by $10, what happens to all three statements?"** Income statement: EBIT falls $10, net income falls by $10 × (1 − tax rate), so $7.55 at a 24.5% rate. Cash flow: net income down $7.55, add back the $10 of depreciation, so cash rises $2.45. Balance sheet: cash up $2.45, PP&E down $10, so assets fall $7.55; retained earnings fall $7.55. It balances.

**"Why is your terminal value 79% of enterprise value?"** Because Costco is a mature business whose cash flows are still growing at the end of the forecast window — most of the value sits beyond year five. It is also the honest limitation: the DCF is mostly an argument about the terminal assumption, which is precisely why the reverse DCF matters more than the point estimate.

**"Your model says the stock is 61% overvalued. Would you short it?"** No. A DCF that disagrees with the market by that margin is more likely telling me the model cannot capture what the market is paying for — the durability of the membership annuity and the optionality in fee increases — than that 100% of the market is wrong. It is a flag to investigate, not a trade.

**"Why did you pick these comps?"** BJ's is the only true warehouse-club comparable. Walmart and Target are broadline retail, Kroger is grocery, Dollar General is value retail. None is clean, which is worth saying out loud rather than pretending the peer median is precise.

---

## Honest limitations

- Operating leases are held flat rather than modeled as debt-like obligations; a full treatment would capitalize them into net debt.
- No special dividends are forecast, though Costco has paid four since 2012. FY2024's $9,041mm of dividends included a $15.00/share special.
- FY2023 was a 53-week fiscal year; growth rates here are as-reported and not week-adjusted.
- Short-term investment activity, debt issuance and FX effects are excluded from the projected cash flow — each was immaterial to FY2024 net cash movement, but a fuller model would carry them.
- Beta, ERP, and the risk-free rate are single-point assumptions rather than derived from a regression or a term structure.
