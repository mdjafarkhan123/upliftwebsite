# 12 — Fiverr reviews, three price plans, and the "hard truth" story

**Campaign:** website-redesign · **Reads:** the core in `docs/plans/website-redesign/plan.md`, then `how-the-site-looks.md` § Motion
**Stage:** Build — all built; waits for Jafar's review (claim released 2026-11-28); design approved (v3 + v3.1)
**Code:** on `main` (local commits, unpushed): hero, Reviews, Hard truth, Pricing, About done
**Done when:** every piece of the approved design is built and checked at 390 and 1440 px, by keyboard, with scripts off and reduced motion

## Facts and decisions (2026-11-27/28)

- **Reviews:** Fiverr profile `fiverr.com/coder_jafar`: 5.0, 82 reviews (one is 3.7 stars, so never "82
  five-star reviews"). The logo, not the word, names the source. Projects: 200+, 120+ on Fiverr.
- **Platforms (11-29):** Upwork 5.0, 5.0, 4.9 (2 written), Dribbble 5.0. Logo stack +
  "5.0 · 86 reviews", never "3 platforms"; 10 static cards with `source-mark`, no repeat-client tags; hero links to `#reviews`.
- **Hard truth** replaces the problem section; `Byline` under the h2 (11-29); letter word for word
  ([hard-truth-original.md](../../../../docs/redesign/hard-truth-original.md)). Uplift does SEO, not ads: Step 2
  "We do this on the Pro plan", Step 3 advice only; Uplift sets up the Facebook page. Scroll fill to "right
  order." (plan § Motion); fold with Step 1 peeking, "Read the 3 steps, in order" (`aria-expanded`, open with
  scripts off); the letter's last lines close the open steps (no band). h2 line 2 is a grey span.
- **Pricing:** Starter, Growth ($100/mo), Pro (= Growth + SEO); **monthly only, no yearly** (Jafar 2026-11-28); copy is placeholder Jafar
  rewrites; **no setup fee for now** (lines hidden in `design.pen`). Starter/Pro: white head panel in the card.
- **About** merges Why choose us: approved copy in v3.1; phones get their own layout (name under the statement,
  icon + title rows); desktop cards in a row.

## Design frames

v3 `Y7Z4S`/`WdRaQ` (steps open: `rKNBo`/`qvx54`); v3.1 `fn0w7`/`I7Wpm` for About. Plans: aligned rows, plan
icons, raised Growth, "Book a call" on all, the assurance strip; phones: sliders, Growth first.

## Next

All built 2026-11-28. **Hero** (`Rating.astro`); **Reviews** (`_reviews.scss`, `swipe.js`); **Hard truth**
(`#hard-truth` replaces `#problem`; early `hard-truth.js` folds the steps; `motion.js` fills `[data-text-fill] > p`
via `--color-text-unread`; desktop column stays 500 px open, so the letter never re-wraps); **Pricing** (monthly only:
switch, `pricing.js` and yearly prices removed, hidden in `design.pen`; `swipe-track` mixin; `swipe.js` dots in visual
order; `interaction.js` observes every `[data-swipe]`); **About** (`about.reasons`, `#why-us` removed).
Unused, kept: `_problem.scss`, `_reason.scss`, `problem`/`reason` exports, branch `wip/part-12-pricing`.
Next: Jafar reviews part 12 locally; then the done-check closes it.

## Proof

- 2026-11-28, Playwright on `astro preview`, build passes, no console errors. Hero, Reviews match v3 at
  390/768/1440, keyboard and scripts-off fine. Platforms: 390/1440, 2026-11-29. Hard truth matches at 390–1440; button, focus, rail, scripts off
  and reduced motion checked.
- About: 390/768/1024/1440 match `fn0w7`/`I7Wpm`, scripts off and motion fine. `/tmp` (tmpfs) fills to
  100% now and then from outside the site, crashing headless Chrome; rerun when it frees.
- Pricing: 390–1440 match `Thiv5`/`Romwo`; dots follow; monthly only, re-checked after the yearly removal;
  scripts off, motion and reduced motion fine.
