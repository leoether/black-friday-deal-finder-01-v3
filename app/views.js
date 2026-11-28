// DealProof views: every screen of the site as a string of HTML, built from
// the deal data alone. The board, one page per deal, one page per store and
// one page per category; main.js picks the view from the URL hash.

import {
  clockUtc,
  esc,
  freshness,
  freshnessTier,
  money,
  pctOff,
  priceLabel,
  savedAmount,
  slugify,
  wasLabel,
} from "./format.js";
import { dealScore, isRealDeal, verdictLabel, verdicts } from "./score.js";
import { discountSteps, siblingsOf, sortOrders } from "./state.js";

function verdictPill(deal) {
  return (
    '<span class="pill pill-' +
    deal.verdict +
    '" title="' +
    esc(verdicts[deal.verdict].hint) +
    '">' +
    esc(verdictLabel(deal.verdict)) +
    "</span>"
  );
}

function compareLine(deals, deal) {
  const sibs = siblingsOf(deals, deal);
  if (!sibs.length) return "";
  const parts = sibs.map(
    (s) =>
      '<a href="#/deal/' +
      s.id +
      '">' +
      esc(s.store) +
      " " +
      esc(priceLabel(s)) +
      "</a>",
  );
  return (
    '<p class="compare">Same product: ' + parts.join(" &middot; ") + "</p>"
  );
}

export function cardHtml(deals, deal, now) {
  const pct = pctOff(deal);
  return (
    '<article class="card">' +
    '<div class="card-top">' +
    '<a class="card-cat" href="#/category/' +
    slugify(deal.category) +
    '">' +
    esc(deal.category) +
    "</a>" +
    '<span class="off-badge">' +
    pct +
    "% off</span>" +
    "</div>" +
    '<h3 class="card-title"><a href="#/deal/' +
    deal.id +
    '">' +
    esc(deal.title) +
    "</a></h3>" +
    '<p class="card-store">at <a href="#/store/' +
    slugify(deal.store) +
    '">' +
    esc(deal.store) +
    "</a></p>" +
    '<p class="card-price"><span class="now">' +
    esc(priceLabel(deal)) +
    '</span> <span class="was">' +
    esc(wasLabel(deal)) +
    '</span> <span class="save">save ' +
    esc(money(savedAmount(deal))) +
    "</span></p>" +
    '<div class="card-meta">' +
    verdictPill(deal) +
    '<span class="fresh fresh-' +
    freshnessTier(deal.checked, now) +
    '" title="Price checked ' +
    esc(deal.checked) +
    '">' +
    esc(freshness(deal.checked, now)) +
    " &middot; " +
    clockUtc(deal.checked) +
    "</span>" +
    "</div>" +
    compareLine(deals, deal) +
    '<p class="card-actions"><a class="go" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(deal.store) +
    ' &#8599;</a> <a class="why" href="#/deal/' +
    deal.id +
    '">Why this verdict</a></p>' +
    "</article>"
  );
}

export function totalsHtml(deals) {
  const stores = new Set(deals.map((d) => d.store));
  const cats = new Set(deals.map((d) => d.category));
  const avg =
    Math.round(
      (deals.reduce((sum, d) => sum + pctOff(d), 0) / deals.length) * 10,
    ) / 10;
  const lows = deals.filter((d) => d.verdict === "true-low").length;
  const best = deals.reduce((a, b) => (savedAmount(b) > savedAmount(a) ? b : a));
  const cells = [
    [deals.length, "deals checked today"],
    [stores.size, "stores"],
    [cats.size, "categories"],
    [avg + "%", "average cut"],
    [lows, "true lows"],
    [money(savedAmount(best)), "biggest single saving"],
  ];
  return (
    '<div class="totals">' +
    cells
      .map(
        (c) =>
          '<div class="total"><span class="total-num">' +
          esc(String(c[0])) +
          '</span><span class="total-label">' +
          esc(c[1]) +
          "</span></div>",
      )
      .join("") +
    "</div>"
  );
}

function options(values, current, allLabel) {
  let out = '<option value="">' + esc(allLabel) + "</option>";
  for (const v of values) {
    out +=
      '<option value="' +
      esc(v) +
      '"' +
      (v === current ? " selected" : "") +
      ">" +
      esc(v) +
      "</option>";
  }
  return out;
}

export function toolbarHtml(deals, st) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const verdictOpts = Object.keys(verdicts)
    .map(
      (k) =>
        '<option value="' +
        k +
        '"' +
        (st.verdict === k ? " selected" : "") +
        ">" +
        esc(verdicts[k].label) +
        "</option>",
    )
    .join("");
  const sortOpts = Object.entries(sortOrders)
    .map(
      ([k, label]) =>
        '<option value="' +
        k +
        '"' +
        (st.sort === k ? " selected" : "") +
        ">" +
        esc(label) +
        "</option>",
    )
    .join("");
  const minOpts = discountSteps
    .map(
      (n) =>
        '<option value="' +
        n +
        '"' +
        (st.min === n ? " selected" : "") +
        ">" +
        (n === 0 ? "Any discount" : n + "% off or more") +
        "</option>",
    )
    .join("");
  return (
    '<form class="toolbar" id="toolbar">' +
    '<label class="search">Search <input type="search" id="f-q" placeholder="headphones, TV, VPN..." value="' +
    esc(st.q) +
    '"></label>' +
    '<label>Category <select id="f-cat">' +
    options(cats, st.cat, "All categories") +
    "</select></label>" +
    '<label>Store <select id="f-store">' +
    options(stores, st.store, "All stores") +
    "</select></label>" +
    '<label>Discount <select id="f-min">' +
    minOpts +
    "</select></label>" +
    '<label>Verdict <select id="f-verdict"><option value="">Any verdict</option>' +
    verdictOpts +
    "</select></label>" +
    '<label>Sort <select id="f-sort">' +
    sortOpts +
    "</select></label>" +
    '<label class="real-toggle"><input type="checkbox" id="f-real"' +
    (st.real ? " checked" : "") +
    "> Real deals only</label>" +
    "</form>"
  );
}

export function boardHtml(deals, st, shown, now) {
  const top = [...deals]
    .filter(isRealDeal)
    .sort((a, b) => dealScore(b) - dealScore(a))
    .slice(0, 3);
  const topHtml =
    '<section class="top-strip"><h2>Top of the board, by deal score</h2><ol class="podium">' +
    top
      .map(
        (d, i) =>
          '<li><span class="rank">' +
          (i + 1) +
          '</span> <a href="#/deal/' +
          d.id +
          '">' +
          esc(d.title) +
          '</a> <span class="podium-meta">at ' +
          esc(d.store) +
          " &middot; " +
          esc(priceLabel(d)) +
          " &middot; " +
          pctOff(d) +
          "% off &middot; " +
          esc(verdictLabel(d.verdict)) +
          "</span></li>",
      )
      .join("") +
    "</ol></section>";
  const grid = shown.length
    ? '<div class="grid">' +
      shown.map((d) => cardHtml(deals, d, now)).join("") +
      "</div>"
    : '<p class="empty">No deal matches those filters. Loosen one and the board fills again.</p>';
  return (
    toolbarHtml(deals, st) +
    topHtml +
    '<section><h2 class="board-count">' +
    shown.length +
    " of " +
    deals.length +
    ' deals</h2>' +
    grid +
    "</section>"
  );
}

export function dealHtml(deals, deal, now) {
  const sibs = siblingsOf(deals, deal);
  let compare = "";
  if (sibs.length) {
    const rows = [deal, ...sibs]
      .sort((a, b) => a.price - b.price)
      .map(
        (d, i) =>
          "<tr" +
          (i === 0 ? ' class="best-row"' : "") +
          '><td><a href="#/deal/' +
          d.id +
          '">' +
          esc(d.store) +
          "</a></td><td>" +
          esc(priceLabel(d)) +
          "</td><td>" +
          esc(wasLabel(d)) +
          "</td><td>" +
          pctOff(d) +
          "%</td><td>" +
          esc(verdictLabel(d.verdict)) +
          "</td></tr>",
      )
      .join("");
    compare =
      '<section class="compare-box"><h2>Same product, other stores</h2>' +
      '<table class="compare-table"><thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th>Verdict</th></tr></thead><tbody>' +
      rows +
      "</tbody></table></section>";
  }
  return (
    '<p class="crumbs"><a href="#/">&larr; All deals</a> &middot; <a href="#/category/' +
    slugify(deal.category) +
    '">' +
    esc(deal.category) +
    '</a> &middot; <a href="#/store/' +
    slugify(deal.store) +
    '">' +
    esc(deal.store) +
    "</a></p>" +
    '<article class="deal-page">' +
    "<h1>" +
    esc(deal.title) +
    "</h1>" +
    '<p class="card-price big"><span class="now">' +
    esc(priceLabel(deal)) +
    '</span> <span class="was">' +
    esc(wasLabel(deal)) +
    '</span> <span class="off-badge">' +
    pctOff(deal) +
    '% off</span> <span class="save">save ' +
    esc(money(savedAmount(deal))) +
    "</span></p>" +
    '<div class="card-meta">' +
    verdictPill(deal) +
    '<span class="fresh fresh-' +
    freshnessTier(deal.checked, now) +
    '">' +
    esc(freshness(deal.checked, now)) +
    "</span>" +
    '<span class="score">Deal score ' +
    dealScore(deal) +
    "</span>" +
    "</div>" +
    '<h2>Why this verdict</h2><p>' +
    esc(deal.note) +
    "</p>" +
    '<h2>The check</h2><dl class="check-list">' +
    "<dt>Store</dt><dd>" +
    esc(deal.store) +
    "</dd>" +
    "<dt>Price read from</dt><dd>" +
    esc(deal.source) +
    "</dd>" +
    "<dt>Checked</dt><dd>" +
    esc(deal.checked) +
    " (" +
    clockUtc(deal.checked) +
    ")</dd>" +
    "<dt>Who can buy it</dt><dd>" +
    esc(deal.region) +
    "</dd>" +
    "</dl>" +
    '<p><a class="go big-go" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View this deal at ' +
    esc(deal.store) +
    " &#8599;</a></p>" +
    "</article>" +
    compare
  );
}

function storeStats(deals, storeDeals) {
  const avg =
    Math.round(
      (storeDeals.reduce((s, d) => s + pctOff(d), 0) / storeDeals.length) * 10,
    ) / 10;
  const lows = storeDeals.filter((d) => d.verdict === "true-low").length;
  const best = storeDeals.reduce((a, b) =>
    savedAmount(b) > savedAmount(a) ? b : a,
  );
  return { avg, lows, best };
}

export function storeHtml(deals, store, now) {
  const mine = deals.filter((d) => d.store === store);
  const s = storeStats(deals, mine);
  const cats = [...new Set(mine.map((d) => d.category))].sort();
  return (
    '<p class="crumbs"><a href="#/">&larr; All deals</a></p>' +
    '<section class="landing"><h1>' +
    esc(store) +
    "</h1>" +
    '<p class="landing-stats">' +
    mine.length +
    " deals checked today &middot; average cut " +
    s.avg +
    "% &middot; " +
    s.lows +
    " true lows &middot; biggest saving " +
    esc(money(savedAmount(s.best))) +
    " on " +
    esc(s.best.title) +
    "</p>" +
    '<p class="landing-cats">On this page: ' +
    cats
      .map(
        (c) =>
          '<a href="#/category/' + slugify(c) + '">' + esc(c) + "</a>",
      )
      .join(" &middot; ") +
    "</p>" +
    '<div class="grid">' +
    [...mine]
      .sort((a, b) => dealScore(b) - dealScore(a))
      .map((d) => cardHtml(deals, d, now))
      .join("") +
    "</div></section>"
  );
}

export function categoryHtml(deals, category, now) {
  const mine = deals.filter((d) => d.category === category);
  const stores = [...new Set(mine.map((d) => d.store))].sort();
  return (
    '<p class="crumbs"><a href="#/">&larr; All deals</a></p>' +
    '<section class="landing"><h1>' +
    esc(category) +
    "</h1>" +
    '<p class="landing-stats">' +
    mine.length +
    " deals across " +
    stores.length +
    " stores: " +
    stores.map((s) => esc(s)).join(", ") +
    "</p>" +
    '<div class="grid">' +
    [...mine]
      .sort((a, b) => dealScore(b) - dealScore(a))
      .map((d) => cardHtml(deals, d, now))
      .join("") +
    "</div></section>"
  );
}
