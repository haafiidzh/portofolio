# 11 — Brief: Portfolio "Fan" (Agora Use Cases adaptation)

Status: v0.1 — brief + implementation in one pass, 2026-12-02, branch `feature/agora-adaptation`. Owner request: *"portfolio section on desktop must look exactly like Agora's Use Cases"*. This request is the owner release of the Portfolio freeze (PRD 08 K4, §3) for **desktop only**; it supersedes PRD 08 §17.E "Portfolio option C" on desktop (the mobile/tablet grid keeps scene C).

Reference: `https://www.agora.io/en/` → section `#solutions` (`<h2 id="use-case-title">Use Cases</h2>`). Analysed from the live HTML, the shipped CSS (`route-pages.*.css`) and the carousel component in `Homepage2026.*.js`. No Agora code/CSS/assets are copied; the mechanism is re-implemented and mapped to this project's tokens and content.

## 1. What the reference does (verified)

An **accordion "fan" carousel**: one big active card, all other cards are narrow vertical strips on both sides.

| Aspect | Reference behaviour |
|---|---|
| Items | 12 cards; each: photo, mono eyebrow (relationship), `h3`, one-line description, link |
| Geometry | `--fan-card-size: clamp(320px, 40vw, 560px)` (square). Inactive width `--fan-peek = max(28px, (100cqw - size - count*8px) / count)`; gap 8px; track is a `container-type:inline-size` box, height = size |
| Position | every card `position:absolute; left:50%`, `translateX(calc(-50% + side*(size/2 - peek/2) + offset*(peek + 8px)))`; `--carousel-offset` = signed slot distance from active, `--carousel-side` = sign. Active: `width:size; translate(-50%); z-index:1` |
| Inactive card | only a vertical title (`writing-mode: vertical-rl`, top 24 / right 12, 600, `clamp(1.4rem,1.65vw,1.75rem)`); copy hidden; whole strip is a `<button>` (select) |
| Active card | image `scale(1.25)`; eyebrow top-left (mono 12px uppercase); `h3` (500, `clamp(2.1rem,3vw,3rem)`, lh 1.08) + description (13px) bottom-left; CTA "View Use Case" top-right (underlined, fades/slides in on hover, always visible on touch); whole card is a link |
| Overlay | `linear-gradient(#030608cc, #03060826 35%, #030608f2)` over the photo; shadow `0 18px 36px #00000042` |
| Switch | click strip → 450 ms + 140 ms × (extra slots) slide, easing `cubic-bezier(.22,.61,.36,1)` on `width` + `transform`; **infinite loop**: 3 copies of the list (`-1,0,1`), after the move ends the state is re-based (`origin = active`, transitions off for one frame, then back on) so the loop is seamless |
| Input | click, `←`/`→` on the focused card (wraps), focus follows the new active card after the re-base; clicks ignored while moving; no autoplay |
| Intro | `waiting` (track `opacity:0; translateY(28px)`, inactive cards collapsed behind the active one) → `IntersectionObserver` threshold .16 → `first` (track fades in .52 s) → 520 ms → `settled` (cards fan out via their normal transition) |
| A11y | inactive copies `aria-hidden` + `inert`; selector `aria-expanded`; focus outline inset 5px |
| Reduced motion | no transitions, no intro, switch is instant |
| ≤640px | no fan: horizontal scroll-snap row, details always visible (out of scope here) |

## 2. Scope

**In:** desktop (≥ 1024px, Tailwind `lg`) Portfolio section replaced by the fan, same geometry, motion, intro, loop, keyboard and a11y behaviour as above.

**Out / unchanged:** below 1024px the existing paginated grid (3/2/1 cards, pager, scene C) stays exactly as is. Section header (`SectionHeader`, "03 Projects / Selected work.") untouched. Case-study modal untouched (desktop opens it from the active card).

## 3. Mapping to this project

| Agora | Here |
|---|---|
| photo | `project.images[0]` (raw `<img>`, `object-fit: cover`, lazy) |
| eyebrow ("Human to Human") | `project.category` |
| `h3` / description | `project.title` / `project.impact` |
| CTA "View Use Case" + link to route | CTA "Read case study" + **button** that opens `PortfolioModal` (no route per project exists) |
| 12 items, `--carousel-count` = 12 | 7 items. Slots are symmetric (−3…3) for odd *n*, so `--carousel-count = 2·⌊n/2⌋ = 6` makes the strips fill the width exactly like Agora's 12 do |
| dark `#04090d` section surface, blue link | none: the site's ambient background stays; ink = `--foreground`, strip surface = `--surface`, line = `--hairline`; overlay derived from `--background` via `color-mix` (no new hex, per 05 conventions) |
| MiSans / SFMono | Inter / system mono stack (no new webfont) |
| year, stack list | shown in the modal only on desktop (the card shows exactly what Agora's card shows) |

Deliberate deviations: (1) container is the site's `max-w-7xl` instead of Agora's 100rem shell, so strips are a bit narrower at ≥1440px; (2) single global breakpoint at 1024px instead of 640px, because the user asked for desktop and the fan needs ≥ ~900px to be legible.

## 4. Implementation plan

| File | Change |
|---|---|
| `components/sections/portfolio/PortfolioFan.tsx` (new, client) | state machine `{activeCard, origin, shift, phase}` + `intro` phase, 3 list copies, keyboard, focus restore, IO intro, reduced motion |
| `components/sections/portfolio/PortfolioShowcase.tsx` (new, client) | owns modal state; renders `PortfolioFan` (`hidden lg:block`) **and** `PortfolioGrid` (`lg:hidden`); CSS toggles so there is no hydration flash / CLS and no JS media switch |
| `components/sections/portfolio/PortfolioGrid.tsx` | takes `onOpen`; modal moved out; scene `build` skips when the grid is `display:none` |
| `components/sections/Portfolio.tsx` | renders `PortfolioShowcase` |
| `app/globals.css` | `.pf-fan*` block (desktop CSS from §1, tokens from §3) |

Hidden branch costs: `display:none` removes it from the a11y tree, Ctrl+F and lazy image loading; nothing animates while hidden.

## 5. Acceptance criteria

1. ≥1024px: exactly one active card (square, `clamp(320px,40vw,560px)`), 3 vertical strips on each side, 8px gaps, no horizontal page overflow.
2. Click a strip → slide 450 ms (+140 ms per extra slot), then seamless re-base (no jump, no flicker); clicks during the move ignored. Last → first wraps.
3. `←`/`→` on a focused card moves by one and keeps focus on the new active card.
4. Click the active card (or Enter) opens the case-study modal; Esc closes it; Lenis stop/start unchanged.
5. First view: track fades/rises in, then strips fan out from behind the active card; with `prefers-reduced-motion` everything is static and switching is instant.
6. Only the middle list copy is exposed to assistive tech (the two loop copies are `aria-hidden` + `inert`); the active card exposes the "open" button, every other card a select button with `aria-expanded="false"`.
7. <1024px: pixel-identical to the previous grid + pager; no fan in the a11y tree.
8. `pnpm lint`, `npx tsc --noEmit`, `pnpm build` pass; `audit:scenes --quick` shows no new failures.

## 6. Risks / open points

- **Content baseline:** the desktop DOM of `#projects` changes, so `snapshot:check` will diff. Baseline is **not** refreshed here (needs owner OK, see 08 §357 pattern).
- **Image crops:** square 560px crop of 16:9 / 4:3 mockups; strips show the left part of the image. Per-project `objectPosition` can be added later if a crop looks bad.
- Long titles (e.g. "Chat Based Notion Property Automation") wrap to 3–4 lines at `3rem`; check in QA.
- Only the active card is reachable by pointer/keyboard besides the strips; the Portfolio modal still needs its own focus return (unchanged, pre-existing).

## 7. Thumbnail tuning (after first review, 2026-12-02)

Problem: square crop of 16:9 / 4:3 UI screenshots + Agora's `scale(1.25)` + heavy overlay made the active card show cut-off mockups and stray text fragments; strips showed the left edge of the picture (random text).

Fixes (CSS + data, no new assets): (A) no zoom on the active image; (B) two veils: light always-on (thin top, bottom behind title) and the heavy Agora gradient only on inactive strips (`::before`, fades out when active); (C) strip images are shifted by `(peek - size) / 2` so strips show the **middle** of the picture; (D) optional `fanImage` / `fanPosition` on `PortfolioProject`, set per project in `Portfolio.tsx` (Notion automation uses `Image Porto - 3`, RAG chatbot `mockup_10`, others `images[0]` with a tuned `object-position`). Still open: dedicated 1:1 fan thumbnails (option F) if any crop is judged weak.
