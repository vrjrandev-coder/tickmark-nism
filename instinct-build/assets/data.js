/* Tickmark (Instinct build) — exam configuration, chapters, workbook maps, concepts.
   Workbook page references reuse the verified mappings from the original prototype:
   NISM XXI-A workbook (Sept 2026 version) and NISM V-A workbook (March 2026 version). */
"use strict";
const EXAMS = {
  mfd: {
    code: "NISM V-A", name: "Mutual Fund Distributors", short: "MFD",
    questions: 100, minutes: 120, pass: 50, neg: 0,
    wb: "NISM V-A workbook, March 2026 version",
    blurb: "The certification every mutual fund distributor, agent and bank RM selling funds must hold."
  },
  pms: {
    code: "NISM XXI-A", name: "PMS Distributors", short: "PMS",
    questions: 100, minutes: 120, pass: 60, neg: 0.10,
    wb: "NISM XXI-A workbook, September 2026 version",
    blurb: "Required to distribute portfolio management services to wealthy investors."
  }
};
const PRICES = { mfd: { week: 199, month: 299 }, pms: { week: 199, month: 299 }, both: { week: 249, month: 499 } };
const PLAN_NAME = { mfd: "NISM V-A · MFD", pms: "NISM XXI-A · PMS", both: "Both exams bundle" };
const DIFF = ["", "Easy", "Medium", "Hard", "Very hard"];
const CHAPTERS = {
  pms: { 1: "Investments", 2: "Introduction to Securities Markets", 3: "Investing in Stocks", 4: "Investing in Fixed Income Securities", 5: "Derivatives", 6: "Collective Investment Vehicles", 7: "Role of Portfolio Managers", 8: "Operational Aspects of Portfolio Managers", 9: "Portfolio Management Process", 10: "Performance Measurement & Evaluation", 11: "Taxation", 12: "Regulatory, Governance & Ethical Aspects" },
  mfd: { 1: "Investment Landscape", 2: "Concept & Role of a Mutual Fund", 3: "Legal Structure of Mutual Funds", 4: "Legal & Regulatory Framework", 5: "Scheme Related Information", 6: "Fund Distribution & Channel Management", 7: "NAV, TER & Pricing of Units", 8: "Taxation", 9: "Investor Services", 10: "Risk, Return & Performance of Funds", 11: "Mutual Fund Scheme Performance", 12: "Mutual Fund Scheme Selection" }
};
const CH_PAGES = {
  pms: { 1: "pp. 13–29", 2: "pp. 30–40", 3: "pp. 41–55", 4: "pp. 56–68", 5: "pp. 69–78", 6: "pp. 79–89", 7: "pp. 90–98", 8: "pp. 99–115", 9: "pp. 116–131", 10: "pp. 132–150", 11: "pp. 151–161", 12: "pp. 162–174" },
  mfd: { 1: "pp. 13–35", 2: "pp. 36–61", 3: "pp. 62–75", 4: "pp. 76–94", 5: "pp. 95–113", 6: "pp. 114–136", 7: "pp. 137–154", 8: "pp. 155–166", 9: "pp. 167–226", 10: "pp. 227–268", 11: "pp. 269–283", 12: "pp. 284–304" }
};
/* Human-readable concept names, keyed by concept id used in bank.js */
const CONCEPTS = {
  "inv-vs-spec": "Investment vs speculation",
  "real-nominal-return": "Real vs nominal return",
  "novation": "Novation & clearing corporations",
  "gordon-growth": "Gordon Growth Model",
  "diversification-types": "Types of diversification",
  "duration": "Bond duration",
  "futures-vs-forwards": "Futures vs forwards",
  "reit-structure": "REIT structure",
  "pms-min-investment": "PMS minimum investment",
  "custodian": "Custodian requirement",
  "exit-load": "PMS exit load caps",
  "hwm-fee": "High-water-mark performance fee",
  "grievance": "Investor grievance redressal",
  "objectives-constraints": "Objectives vs constraints",
  "saa-taa": "Strategic vs tactical allocation",
  "rebalancing": "Portfolio rebalancing",
  "correlation": "Correlation & diversification",
  "sharpe-treynor": "Sharpe & Treynor ratios",
  "twrr": "Time-weighted return",
  "equity-ltcg": "Equity LTCG taxation",
  "fiu-str": "FIU-IND suspicious transactions",
  "contra-trade": "Contra trade rules",
  "distributor-conduct": "PMS distributor code of conduct",
  "principal-officer": "PMLA Principal Officer",
  "opex-cap": "PMS operating expense cap",
  "real-return-sign": "Real return intuition",
  "recency-bias": "Recency bias",
  "loss-aversion": "Loss aversion",
  "cap-definitions": "Large/mid/small cap definitions",
  "category-alloc": "Fund category allocation rules",
  "sponsor-eligibility": "Sponsor eligibility",
  "riskometer": "Risk-o-meter",
  "scheme-docs": "SID, SAI, KIM & addenda",
  "euin-kyd": "EUIN & KYD",
  "nav-pricing": "NAV, loads & pricing",
  "nav-calc": "NAV calculation",
  "swp-units": "SWP unit redemption",
  "mf-taxation": "Mutual fund taxation",
  "cutoff-nav": "Cut-off times & applicable NAV",
  "nfo-rules": "NFO rules",
  "minor-folio": "Minor's folio & SIP",
  "risk-measures": "Variance, SD & beta",
  "ratios-mf": "Sharpe, Treynor & Information ratio",
  "tri-pri": "TRI vs PRI benchmarks",
  "swp-idcw": "SWP vs IDCW income",
  "mf-structure": "Mutual fund trust structure",
  "cagr": "CAGR & annualised returns",
  "future-value": "Future value & compounding",
  "pe-ratio": "P/E ratio",
  "current-yield": "Bond current yield",
  "ytm-approx": "Yield to maturity",
  "futures-payoff": "Futures payoffs",
  "option-payoff": "Option payoffs",
  "sharpe-ratio": "Sharpe ratio",
  "treynor-ratio": "Treynor ratio",
  "jensens-alpha": "Jensen's alpha",
  "ltcg-equity": "LTCG on equity",
  "stcg-equity": "STCG on equity",
  "tactical-weights": "Strategic vs tactical allocation",
  "initial-margin": "Margins",
  "nav-calc": "NAV computation",
  "units-allotted": "Units allotted at NAV",
  "exit-load-nav": "Exit loads & redemption proceeds",
  "ter-impact": "TER & investor returns",
  "dividend-nav": "IDCW payouts & NAV",
  "absolute-vs-cagr": "Absolute return vs CAGR",
  "inflation-corpus": "Inflation-adjusted goals",
  "amfi-role": "AMFI and industry bodies",
  "nomination": "Nomination & transmission",
  "scheme-winding": "Scheme winding-up",
  "mkt-primary-secondary": "Primary vs secondary markets",
  "vehicle-compare": "Comparing MF, AIF, REIT and PMS",
  "risk-capacity": "Risk capacity vs willingness",
  "mkt-infrastructure": "Market infrastructure",
  "fee-types": "Performance fees and high water marks",
  "option-strategies": "Option strategies (covered call, protective put)",
  "xirr": "XIRR and SIP return measurement"
};
