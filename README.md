# DealProof

Black Friday deals, read and checked by hand.

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/leoether/black-friday-deal-finder-01-v3/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/leoether/black-friday-deal-finder-01-v3/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the make.fun competition
[black-friday-deal-finder-01](https://make.fun/competitions/black-friday-deal-finder-01).

## What it is

A static deals board of **88 Black Friday deals from 40 stores across 22
categories**, every one of them read on a real page on Black Friday,
28 November 2026, and carrying the page it was read on plus the time it
was checked. Open `app/index.html` in a browser; it works fully offline.

Every card shows the sale price, the usual price, the percentage off, an
honest verdict, and a freshness stamp ("checked 12 min ago"). The
verdicts are the point of the board:

- **True low** - matches or beats the product's tracked low.
- **Strong deal** - a deep, genuine cut.
- **Routine sale** - a real discount, but a common one.
- **Check the math** (inflated) - the anchor price is padded or the
  headline percentage does not survive arithmetic; the card says why.

Verdict mix on this board: 14 true lows, 51 strong, 15 routine,
8 check-the-math. The routine and inflated deals stay on the board,
labelled, because a finder that only shows bargains teaches nothing.

## What is new in this version

- **Per-store pages** (`#/store/<slug>`): every store gets its own page
  with its deal count, average cut, true-low count and best saving.
- **Per-category pages** (`#/category/<slug>`): the same treatment per
  category.
- **Freshness stamps**: each card computes "checked X min ago" from its
  own check time, with a fresh / today / aging tier.
- **Cross-store comparison**: when the same product is sold at two
  stores on the board (Cyberpunk 2077 at Steam and GOG; Bose
  QuietComfort at Target and B&H Photo), the cards and detail pages
  show both prices side by side.
- **Shareable filters**: search, category, store, discount floor,
  verdict and sort all live in the URL hash, so `#/?min=50` is a link
  anyone can open.

## Layout

- `main.ts` - the hand-in program (Node 22, standard library only).
  Copies `app/` and `screenshots/` to the output directory and writes
  `dossier.json` with the vendored library. It refuses to hand in a
  screenshot over the 256 KiB cap.
- `app/` - the site itself: `index.html`, `style.css`, and one job per
  script (`data.js` the deals, `format.js`, `score.js`, `state.js`,
  `views.js`, `main.js` the router). No build step, no runtime fetches.
- `screenshots/` - four real captures of the rendered app; see
  `shots.json` for what each one shows.
- `vendor/makefun-frontend.ts` - the kit library, copied unchanged.
- `NOTES.md` - the verification dossier: method, totals, and the full
  per-deal source table with check times.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8093
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in
```

## License

MIT. See `LICENSE`.
