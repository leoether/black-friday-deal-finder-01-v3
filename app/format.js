// DealProof formatting helpers: money, discounts and check-time freshness.
// Everything here is a pure function of the deal data, so the board renders
// the same way for every visitor.

export function money(n) {
  const v = Math.round(n * 100) / 100;
  return "$" + v.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(v) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function priceLabel(deal) {
  return money(deal.price) + (deal.per ? deal.per : "");
}

export function wasLabel(deal) {
  return money(deal.was) + (deal.per ? deal.per : "");
}

export function pctOff(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, Math.round((deal.was - deal.price) * 100) / 100);
}

// "09:12 UTC" out of an ISO timestamp, for the card's checked line.
export function clockUtc(iso) {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return hh + ":" + mm + " UTC";
}

// Freshness of a price check, read against the visitor's clock: a stamp that
// says how long ago the price was read, bucketed so it stays truthful all
// weekend ("checked 3 h ago", "checked yesterday").
export function freshness(iso, now) {
  const then = new Date(iso).getTime();
  const diffMin = Math.max(0, Math.round((now - then) / 60000));
  if (diffMin < 90) return "checked " + Math.max(1, diffMin) + " min ago";
  const hours = Math.round(diffMin / 60);
  if (hours < 30) return "checked " + hours + " h ago";
  const days = Math.round(hours / 24);
  return "checked " + days + (days === 1 ? " day ago" : " days ago");
}

// A short bucket label used for the freshness pill on a card.
export function freshnessTier(iso, now) {
  const hours = (now - new Date(iso).getTime()) / 3600000;
  if (hours <= 6) return "fresh";
  if (hours <= 30) return "today";
  return "older";
}

export function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function slugify(name) {
  return name
    .toLowerCase()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
