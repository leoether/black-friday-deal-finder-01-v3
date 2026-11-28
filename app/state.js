// DealProof board state: the filters live in the URL hash, so a filtered
// board is a link a shopper can share (#/?cat=Audio&min=50&sort=score).
// This module parses that hash, applies it to the deal list, and builds the
// hash back when a control changes. Pure functions only; main.js wires them
// to the DOM.

import { pctOff } from "./format.js";
import { dealScore, isRealDeal } from "./score.js";

export const sortOrders = {
  score: "Deal score",
  pct: "Biggest % off",
  saved: "Biggest $ saved",
  priceAsc: "Price, low to high",
  priceDesc: "Price, high to low",
  fresh: "Freshest check first",
};

export const discountSteps = [0, 25, 40, 50, 60];

export function emptyState() {
  return {
    q: "",
    cat: "",
    store: "",
    min: 0,
    verdict: "",
    sort: "score",
    real: false,
  };
}

// Reads the query part of a board hash ("#/?cat=Audio&min=50") into a state.
export function parseBoardQuery(search) {
  const st = emptyState();
  const params = new URLSearchParams(search || "");
  if (params.get("q")) st.q = params.get("q");
  if (params.get("cat")) st.cat = params.get("cat");
  if (params.get("store")) st.store = params.get("store");
  const min = Number(params.get("min"));
  if (discountSteps.includes(min)) st.min = min;
  if (params.get("verdict")) st.verdict = params.get("verdict");
  if (params.get("sort") && sortOrders[params.get("sort")]) {
    st.sort = params.get("sort");
  }
  if (params.get("real") === "1") st.real = true;
  return st;
}

export function boardHash(st) {
  const params = new URLSearchParams();
  if (st.q) params.set("q", st.q);
  if (st.cat) params.set("cat", st.cat);
  if (st.store) params.set("store", st.store);
  if (st.min) params.set("min", String(st.min));
  if (st.verdict) params.set("verdict", st.verdict);
  if (st.sort && st.sort !== "score") params.set("sort", st.sort);
  if (st.real) params.set("real", "1");
  const s = params.toString();
  return s ? "#/?" + s : "#/";
}

export function applyFilters(deals, st) {
  const q = st.q.trim().toLowerCase();
  const out = deals.filter((d) => {
    if (q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (st.cat && d.category !== st.cat) return false;
    if (st.store && d.store !== st.store) return false;
    if (st.min && pctOff(d) < st.min) return false;
    if (st.verdict && d.verdict !== st.verdict) return false;
    if (st.real && !isRealDeal(d)) return false;
    return true;
  });
  const by = {
    score: (a, b) => dealScore(b) - dealScore(a),
    pct: (a, b) => pctOff(b) - pctOff(a),
    saved: (a, b) => b.was - b.price - (a.was - a.price),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    fresh: (a, b) => new Date(b.checked) - new Date(a.checked),
  };
  out.sort(by[st.sort] || by.score);
  return out;
}

// Deals for the same product sold at more than one store share a `match`
// key; this returns the other listings of the same product, cheapest first.
export function siblingsOf(deals, deal) {
  if (!deal.match) return [];
  return deals
    .filter((d) => d.match === deal.match && d.id !== deal.id)
    .sort((a, b) => a.price - b.price);
}
