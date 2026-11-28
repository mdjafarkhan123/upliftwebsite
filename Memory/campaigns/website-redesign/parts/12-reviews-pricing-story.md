# 12 — Fiverr reviews, three price plans, and the "hard truth" story

**Campaign:** website-redesign · **Reads:** the core in `docs/plans/website-redesign/plan.md`, then `how-the-site-looks.md` § Motion
**Stage:** Build — paused by Jafar 2026-11-28 (claim released); design approved (v3 + v3.1)
**Code:** on `main` (local commit, unpushed): hero + Reviews done; Hard truth, Pricing, About not started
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

Built 2026-11-28: **hero** (`Rating.astro`; Fiverr + star in `abovethefold.svg`; worries loop removed) and
**Reviews** (`_reviews.scss`; `swipe.js` moves the dots, the swipe is CSS scroll-snap; data order pairs cards of
similar length). Next: **Hard truth** (replaces `#problem`; design already read — frames `W7ZFTQ`/`hvrD2`
closed, `rKNBo`/`qvx54` open), then Pricing, About.

Hard truth build plan: letter paras 24 px (desktop 32) weight 500, gap 22/30; highlight lines as `.marked-text`
blocks; `initTextFill` per paragraph (`FILL_TEXT` → the letter paras); steps rendered open, folded by a new
early-loaded `hard-truth.js` (it changes height, so not section-loaded): Step 1 peeks (250 px phone), fade,
"Read the 3 steps, in order" button (`aria-expanded`, focus to Step 1 on open), closing lines only when open.
Desktop ≥1200: aside 500 px sticky (heading; rail of the 3 steps appears once open and lights the step in view).
Card sizes: phone padding 26/22, H3 24, lead-in/P `fs-base`; desktop padding 36/40, H3 30, P `fs-md`; payoff
strip `primary-soft`, `lu-circle-check`, label 16/700 primary.

## Proof

- 2026-11-28, Playwright on `astro preview` (scratchpad, not kept), build passes, no console errors. Hero:
  390/768/1440 match v3; Tab order and focus rings fine (desktop tab order ≠ visual order). Reviews: matches v3;
  dots follow the swipe; arrow keys scroll the track; scripts off, all six cards show and swipe.
