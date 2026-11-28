// DealProof router: reads the URL hash, renders the matching view, and keeps
// the board's filter controls in step with the hash so every filtered board
// is a shareable link. Routes:
//   #/                     the board (filters ride in a query: #/?min=50)
//   #/deal/<id>            one deal, its evidence and its price comparison
//   #/store/<slug>         one store's page: stats and all of its deals
//   #/category/<slug>      one category's page across every store

import { deals } from "./data.js";
import { slugify } from "./format.js";
import { applyFilters, boardHash, parseBoardQuery } from "./state.js";
import {
  boardHtml,
  categoryHtml,
  dealHtml,
  storeHtml,
  totalsHtml,
} from "./views.js";

const app = document.getElementById("app");
const totals = document.getElementById("totals");

function render() {
  const now = Date.now();
  const hash = location.hash || "#/";
  const [path, query] = hash.slice(1).split("?");
  const parts = path.split("/").filter(Boolean);

  totals.innerHTML = totalsHtml(deals);

  if (parts.length === 0) {
    const st = parseBoardQuery(query || "");
    const shown = applyFilters(deals, st);
    app.innerHTML = boardHtml(deals, st, shown, now);
    wireToolbar(st);
    return;
  }
  if (parts[0] === "deal" && parts[1]) {
    const deal = deals.find((d) => d.id === parts[1]);
    app.innerHTML = deal
      ? dealHtml(deals, deal, now)
      : '<p class="empty">That deal is not on the board.</p>';
    return;
  }
  if (parts[0] === "store" && parts[1]) {
    const store = deals
      .map((d) => d.store)
      .find((s) => slugify(s) === parts[1]);
    app.innerHTML = store
      ? storeHtml(deals, store, now)
      : '<p class="empty">That store is not on the board.</p>';
    return;
  }
  if (parts[0] === "category" && parts[1]) {
    const cat = deals
      .map((d) => d.category)
      .find((c) => slugify(c) === parts[1]);
    app.innerHTML = cat
      ? categoryHtml(deals, cat, now)
      : '<p class="empty">That category is not on the board.</p>';
    return;
  }
  app.innerHTML = '<p class="empty">Nothing at this address. <a href="#/">Back to the board</a>.</p>';
}

// The toolbar is a form whose controls rewrite the hash; changing the hash
// re-renders, so the URL always describes the board on screen.
function wireToolbar(st) {
  const form = document.getElementById("toolbar");
  if (!form) return;
  const read = () => ({
    q: document.getElementById("f-q").value,
    cat: document.getElementById("f-cat").value,
    store: document.getElementById("f-store").value,
    min: Number(document.getElementById("f-min").value),
    verdict: document.getElementById("f-verdict").value,
    sort: document.getElementById("f-sort").value,
    real: document.getElementById("f-real").checked,
  });
  let searchTimer = null;
  form.addEventListener("change", () => {
    location.hash = boardHash(read());
  });
  document.getElementById("f-q").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const next = read();
      next.q = e.target.value;
      location.hash = boardHash(next);
      // Keep the caret in the search box across the re-render.
      const box = document.getElementById("f-q");
      if (box) {
        box.focus();
        box.setSelectionRange(box.value.length, box.value.length);
      }
    }, 250);
  });
  form.addEventListener("submit", (e) => e.preventDefault());
}

window.addEventListener("hashchange", render);
render();
