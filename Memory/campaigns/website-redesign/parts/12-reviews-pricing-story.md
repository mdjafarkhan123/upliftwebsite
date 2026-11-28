# 12 — Fiverr reviews, three price plans, and the "hard truth" story

**Campaign:** website-redesign · **Reads:** the core in `docs/plans/website-redesign/plan.md`, then `how-the-site-looks.md` § Motion
**Stage:** Build — claimed 2026-11-28 (session 3: Pricing); design approved (v3 + v3.1)
**Code:** on `main` (local commits, unpushed): hero, Reviews, Hard truth, Pricing done; About not started
**Done when:** every piece of the approved design is built and checked at 390 and 1440 px, by keyboard, with scripts off and reduced motion

## Facts and decisions (2026-11-27/28)

- **Reviews:** Fiverr profile `fiverr.com/coder_jafar`: 5.0, 82 reviews (one is 3.7 stars, so never "82
  five-star reviews"). The logo, not the word, names the source. Projects: 200+, 120+ on Fiverr.
- **Hard truth** replaces the problem section; letter word for word
  ([hard-truth-original.md](../../../../docs/redesign/hard-truth-original.md)). Uplift does SEO, not ads: Step 2
  "We do this on the Pro plan", Step 3 advice only; Uplift sets up the Facebook page. Scroll fill to "right
  order." (plan § Motion); fold with Step 1 peeking, "Read the 3 steps, in order" (`aria-expanded`, open with
  scripts off); the letter's last lines close the open steps (no band). h2 line 2 is a grey span.
- **Pricing:** Starter, Growth ($100/mo), Pro (= Growth + SEO); Monthly/Yearly switch; copy is placeholder Jafar
  rewrites; **no setup fee for now** (lines hidden in `design.pen`). Starter/Pro: white head panel in the card.
- **About** merges Why choose us: approved copy in v3.1; phones get their own layout (name under the statement,
  icon + title rows); desktop cards in a row.

## Design frames

v3 `Y7Z4S`/`WdRaQ` (steps open: `rKNBo`/`qvx54`); v3.1 `fn0w7`/`I7Wpm` for About. Plans: aligned rows, plan
icons, raised Growth, "Book a call" on all, the assurance strip; phones: sliders, Growth first.

## Next

Built 2026-11-28: **hero** (`Rating.astro`), **Reviews** (`_reviews.scss`, `swipe.js`) and **Hard truth**
(`#hard-truth` replaces `#problem`: `hardTruth` in `data.js`, `_hard-truth.scss`, early-loaded `hard-truth.js` folds
the steps and lights the desktop rail; `motion.js` fills `[data-text-fill] > p` by colour from the new
`--color-text-unread` token and paints the highlight as the fill reaches it). The desktop column stays 500 px + letter
when open (the open frame's 400/764 would re-wrap the letter already read). Left unused, not deleted:
`_problem.scss` and the `problem` export. **Pricing** built 2026-11-28 (merged from `wip/part-12-pricing`): `_pricing.scss` (frames `Romwo`/`Thiv5`;
Growth `order:-1` on phones, 3-col row from 992 with Growth 24 px past the row), early-loaded `pricing.js` (shows the
switch, `.is-yearly` + `aria-pressed`), `swipe-track` mixin shared with Reviews, `swipe.js` dots in visual order, and
`interaction.js` now observes every `[data-swipe]` (dots never moved if Reviews was skipped by a menu jump).
**Ask Jafar:** the Yearly note just says "paid yearly". **Next: About** (v3.1).

## Proof

- 2026-11-28, Playwright on `astro preview`, build passes, no console errors. Hero and Reviews match v3 at
  390/768/1440, keyboard and scripts-off fine. Hard truth matches at 390–1440; button, focus, rail, scripts off
  and reduced motion checked.
- Pricing: 390–1440 match `Thiv5`/`Romwo`; dots follow; switch by click and keyboard; scripts off shows monthly
  prices with yearly notes; motion and reduced motion fine.
