# 12 — Fiverr reviews, three price plans, and the "hard truth" story

**Campaign:** website-redesign · **Reads:** the core in `docs/plans/website-redesign/plan.md`, then `how-the-site-looks.md` § Motion
**Stage:** Design review; hero and steps plan approved; paused 2026-11-27
**Code:** none yet
**Done when:** Jafar approves the three pieces in `design.pen`, then they are built and checked

## What Jafar asked (2026-11-27)

- **Reviews:** show a few of his real Fiverr reviews (profile `fiverr.com/coder_jafar`: 5.0, 82 reviews, 53 clients,
  14 repeat; one review is 3.7 stars, so never "82 five-star reviews"). Site speaks as "we"; one line credits the
  founder's website work. Hero rating: Fiverr logo, stars, "5.0 · 82 reviews", linking to
  the profile; the logo, not the word, names the source. Six chosen reviews: alicelyapkova, benita_bell, sookyoahn, ezechiel89 (2nd
  project), vikrantdwivedi, shawnalumm — word for word.
- **Pricing:** three plans, placeholder copy Jafar rewrites later: Starter (website only, ~$40–50/mo), Growth
  ($100/mo), Pro; Monthly/Yearly switch with a discount.
- **Hard truth** (`#hard-truth`): Jafar's letter; badge and h2 in the letter file below.

## Jafar's answers (2026-11-27)

Hard truth **replaces** the problem section. Uplift does **SEO, not ads**: Pro =
Growth + SEO; Step 2 tagged "We do this on the Pro plan", Step 3 (ads) stays as advice only. Uplift **sets up the
Facebook page** (Step 1 tag; Growth lists it). Projects: **200+ in total, 120+ on
Fiverr** (stats show both). `Rating.astro` **approved** (hero badge + reviews).

## Design (2026-11-27)

The letter is
word for word ([hard-truth-original.md](../../../../docs/redesign/hard-truth-original.md)); big text fills word by word
to "right order" (`initTextFill`); highlight on "Being found… other half.". No step names before the steps (Jafar).
Agreed: Step 1 "Foundation"; sentence case for line 1 and the GBP lead-in; "1." dropped; full stop
after "right order". Fold: closed after "right order", Step 1 peeks, "Read the 3 steps, in order" (`aria-expanded`,
open with scripts off). Check `get_app_state` first: Pencil acts on the open file.

## Next

Base: **v3** `Y7Z4S`/`WdRaQ` (steps open: `z8K4Qa`, phones `VVCpQ`). hero approved: badge "$100 a month · No contract · Done for you"; Fiverr rating under Book a call; phones: "See what's included" as a text link; tech strip under the hero;
Reviews: deep-green panel headed by the Fiverr logo + 5.0 (no stat headline), white cards with the logo, initials, repeat tags (facts: 200+, 120+); Hard truth
with the heading in a left column (step list only once opened), no step chips, off-white step cards ending in payoff strips (Step 3 none), ending on both widths; plans with
aligned rows, plan icons, raised Growth, "$XXX one-time setup", "Book a call" on all, the
approved assurance strip; phones: sliders, Growth first.

Next: Jafar reviews the step strips and pricing. Ask: "Same setup fee on every plan?", "Should Starter
(website only) list 'Missed call and form leads go to your phone'?", "Is 'Save 20%' real?" and "The desktop Hard
truth ending was missing and I restored it. Did you remove it on purpose?" Build only on his yes.
