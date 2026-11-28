// DealProof verdicts and its deal score.
//
// The verdict is the checker's honest read of the evidence behind a price:
//   true-low  a record or near-record price, with evidence for the claim
//   strong    a deep, genuine cut from a usual price that holds up
//   routine   a modest cut, or a sale that runs most of the year anyway
//   inflated  the "usual" price looks padded, so the headline % misleads
// The score is only a sort order: it weighs the size of the cut against the
// verdict, so a true low at 40% off outranks a padded anchor at 70% off.

import { pctOff, savedAmount } from "./format.js";

export const verdicts = {
  "true-low": {
    label: "True low",
    hint: "Record or near-record price, evidence on the card",
  },
  strong: {
    label: "Strong deal",
    hint: "A deep cut from a usual price that holds up",
  },
  routine: {
    label: "Routine sale",
    hint: "A real cut, but modest or on most of the year",
  },
  inflated: {
    label: "Check the math",
    hint: "The usual price looks padded; the % off misleads",
  },
};

const verdictWeight = {
  "true-low": 1.0,
  strong: 0.82,
  routine: 0.45,
  inflated: 0.15,
};

export function verdictLabel(key) {
  return (verdicts[key] || verdicts.routine).label;
}

export function dealScore(deal) {
  const w = verdictWeight[deal.verdict] ?? 0.45;
  const pct = pctOff(deal);
  const saved = savedAmount(deal);
  // Percentage dominates, absolute saving breaks the tie between two deep
  // cuts, and the verdict weight keeps padded anchors at the bottom.
  return Math.round((pct * 10 + Math.min(200, saved) / 4) * w * 10) / 10;
}

export function isRealDeal(deal) {
  return deal.verdict === "true-low" || deal.verdict === "strong";
}
