# 10 — Design Spec: Hero Redesign (portrait + serif role line)

Status: **v0.1 — UI/UX draft, awaiting PM review** · 2026-12-02 · Author: UI/UX · Scope: **`#hero` only** (plus one tiny site-wide Nav fix, §5). Every other section is untouched.
Inputs: owner reference (centered cut-out portrait, big two-line headline, head overlapping the role line), `public/images/hero-portrait.webp`, docs 01–04, 07, 08.

---

## 0. Decisions & record-keeping

| # | Decision | Notes |
|---|---|---|
| D1 | **Hero content freeze is released by the owner** for this redesign. | **PM must record this in PRD 08** (§15 owner decisions + §16): supersedes for the Hero only: K4 "static byte-for-byte frozen" (new content baseline `content-baseline-v3`), PD7 / §17 Q8–Q9 (HeroObject removed), O4 / G9 (stats removed, see D4). **K5 and M9 stay**: Hero is not pinned; Hero text and CTAs never move during scroll. |
| D2 | Palette unchanged (dark purple). The reference's lime wash becomes a **single-hue lilac/violet glow**, gradient only, no blur filter, no blue. | §4 |
| D3 | Add **one** serif: **Instrument Serif, italic 400 only**, used only for the Hero role line. | §1.4 |
| D4 | Hero stats `dl` ("3+ Years", "30+ Products") **removed**. Resolves 04 P3 / #8 via option (c). | No unverifiable claim remains. |
| D5 | Copy tone: **sentence case** (fixes 04 P8 for the Hero). Lowercase lede is retired. | §6 |
| D6 | `HeroObject` (SVG rings) and its exit scene are **removed**; new exit scene moves only the portrait and the glow. | §7.3 |
| D7 | Global Nav keeps its structure (logo, desktop links, "Let's talk"). Only the mobile toggle becomes a 44 px round button. | §5 |

---

## 1. Content & typography

### 1.1 Headline (h1)

Pattern: line 1 Inter, line 2 serif italic.

| Option | Line 1 | Line 2 (serif italic) | Trade-off |
|---|---|---|---|
| **A (recommended)** | Hi, I'm Hafidz | AI Full-Stack Engineer | Exact positioning, matches `<title>` and Skills/Portfolio. Long line 2 → wraps to 2 lines below 1024. |
| B | Hi, I'm Hafidz | AI Engineer | Biggest, most dramatic type; drops "full-stack" (weaker vs the services offered). |
| C | Hafidz builds | calm, durable software | Echoes the Motto band; role becomes vague, hurts first-glance clarity. |

Markup (A): `<h1 data-hero class="hero-title"><span class="hero-title__l1">Hi, I'm Hafidz</span><span class="sr-only">, </span> <span class="hero-title__l2">AI Full-Stack <br class="lg:hidden">Engineer</span></h1>` (the `<br>` only renders below 1024 via `display`; SR reads "Hi, I'm Hafidz, AI Full-Stack Engineer").

### 1.2 Supporting copy

| Element | Copy | Source |
|---|---|---|
| Availability pill | Available for freelance projects | from current eyebrow "Freelance · …" (**owner confirm**, §9 Q3) |
| Description | I help founders ship production-grade products — architecture, delivery, and the engineering discipline that keeps them running. | owner's own commented version in `HeroCopy.tsx` |
| Primary CTA | View my work → `#projects` | unchanged label/href (scene-audit depends on it) |
| Secondary CTA | Start a conversation → `#contact` | unchanged |
| Proof strip | **3 case studies** / AI chatbot · automation workflows | real: 3 items in `Portfolio.tsx` (§9 Q2) |
| Marquee | Next.js · React · TypeScript · Python · FastAPI · Laravel · Node.js · PostgreSQL · n8n · Notion API · RAG · Vector DB · Docker · Vercel · AWS | all already listed in Skills or case-study stacks |

Removed: eyebrow (redundant with line 2), stats `dl`, "Scroll" hint (the marquee occupies the bottom edge), tagline "Calm systems, sharp execution." (brand line lives on in the Motto band).

### 1.3 Type scale (new classes in `globals.css`)

Hero geometry depends on these exact sizes and line-heights; keep them as CSS vars on `#hero`.

| Var / class | Compact (<1024) | Split (≥1024) | Spec |
|---|---|---|---|
| `--l1` `.hero-title__l1` | `clamp(2.5rem, 8vw, 4.5rem)` | `clamp(2.75rem, min(7vw, 12svh), 7rem)` | Inter 600, lh .95, ls -.04em, `--foreground` |
| `--l2` `.hero-title__l2` | `clamp(2.75rem, 11vw, 6rem)`, 2 lines | `clamp(3.25rem, min(9vw, 15svh, (100vw - 5rem) / 10), 9.5rem)`, 1 line, `white-space: nowrap` | Instrument Serif italic 400, lh 1.0, ls -.02em, `--foreground` |
| pill | `.875rem` 500 | same | `--foreground` |
| description | `1rem`, lh 1.6 | `1.0625rem`, lh 1.6 | Inter 400, `--muted-foreground` (6.9:1 on bg, ≥ 5:1 on glow peak) |
| proof | title `.875rem` 600 fg; sub `.8125rem` 400 muted | same | |
| marquee items | `.9375rem` 500 | `1rem` 500 | `--muted-foreground` |

Divisor `10` in `--l2` assumes "AI Full-Stack Engineer" ≈ 9.3em wide in Instrument Serif italic; **developer measures once** and adjusts so line 2 never overflows the 1024 container (AC-3).

Line 2 is **`--foreground`, not `--accent-bright`**: it sits on the glow peak, where lilac-on-lilac would drop below 4.5:1. Accent appears in glow, pill dot, CTA fill.

### 1.4 Font

**Instrument Serif** (recommended) vs Fraunces:
- Instrument Serif: high-contrast, slightly condensed display serif → the long role line fits one line at 1024+; the italic is elegant at 100 px+; single static style ≈ 20–25 KB latin. Pairs cleanly with Inter.
- Fraunces: variable (opsz/SOFT/WONK), heavier file, "soft/wonky" personality reads more editorial-cute than engineer; wider glyphs force smaller line 2.

```ts
// app/layout.tsx
const fontSerif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], variable: "--font-instrument", display: "swap" });
```
Theme token: `--font-serif: var(--font-instrument)`. next/font's automatic fallback metrics (size-adjust) keep CLS ≈ 0 on swap. Do not use the serif anywhere else (scarcity = impact).

---

## 2. Layout

Modes: **compact** `<1024px` (single centered stack) and **split** `≥1024px` (portrait center, UI in side columns). Container `max-w-7xl px-6 md:px-10` as elsewhere.

### 2.1 Layer stack (inside `section#hero`, `relative isolate overflow-clip`)

| z | Layer | Notes |
|---|---|---|
| global -50 | `AmbientBackground` (unchanged) | shows through everywhere |
| 0 | `.hero-glow` | absolute inset-0, `aria-hidden`, pointer-events none |
| 10 | h1 | |
| 20 | portrait wrapper `[data-hero-portrait]` | pointer-events none, covers lower part of line 2 |
| 30 | pill, description, CTAs, proof, marquee | never covered by the portrait (no horizontal overlap in split; vertical only in transparent mask zone in compact) |
| 50 | Nav (global) | |

`overflow: clip` (not `hidden`: no scroll container, sticky unaffected) clips the portrait at the hero bottom, so it can never paint over About (replaces the old V6 fade-before-About constraint).

### 2.2 Structure

`section#hero` = flex column, `min-height: 100svh`, `padding-top: var(--hero-top)`:
1. `.hero-stage` (`flex: 1`, CSS grid, content bottom-aligned → extra height on very tall screens goes *above* the headline; overlap is never broken).
2. `.hero-marquee` (in flow, full bleed, height `--marquee-h`).

DOM / reading order: h1 → pill → portrait → description → CTAs → proof → marquee. Grid areas re-place them visually.

```
--hero-top:   calc(var(--nav-h) + clamp(1rem, 3svh, 2.5rem))
--marquee-h:  3.5rem (compact) | 4.5rem (split)
```

### 2.3 Split (≥1024)

```
grid-template-columns: 1fr var(--portrait-w) 1fr;  column-gap: 2rem;
grid-template-areas: "title title title"
                     "pill  photo desc"
                     "proof photo cta";
grid-template-rows: auto 1fr auto;
```
- `pill`, `desc`: `align-self: start; margin-top: calc(var(--portrait-h) * .22)` (shoulder level). Pill `justify-self: start`; desc `justify-self: end`, `max-width: 21rem`, text-left.
- `proof`, `cta`: `align-self: end; padding-bottom: clamp(1.5rem, 5svh, 3.5rem)`. Proof start, CTAs end.
- Below `max-height: 659px`: shoulder offset `.12` instead of `.22`.

```
 1280 x 800
┌──────────────────────────────────────────────────────────────┐
│ (o) Hafidz.     About Services Projects Skills Contact [Let's talk] │ nav 72
│                                                              │
│                     Hi, I'm Hafidz                           │ L1 Inter 600 ~90px
│           AI Full-Stack E ( head ) gineer                    │ L2 serif italic ~115px
│                          (  face  )        glow ◯ behind head│
│ (• Available for         /‾‾‾‾‾‾‾‾\        I help founders   │
│    freelance projects)  |  portrait |      ship production-  │
│                         |  382x509  |      grade products…   │
│                         |           |                        │
│ [◐◐◐] 3 case studies    |  (fade)   |  [→ View my work]      │
│       AI chatbot · …     \ ░░░░░░░ /   [Start a conversation]│
├──────────────────────────────────────────────────────────────┤
│ ◆ Next.js ◆ React ◆ TypeScript ◆ Python ◆ FastAPI ◆ …  → loop │ marquee 72
└──────────────────────────────────────────────────────────────┘
```
(Exact head-to-letter position depends on font metrics; see §3.)

### 2.4 Compact (<1024)

Single column, centered (`text-align: center`, items centered):
```
grid-template-areas: "pill" "title" "photo" "desc" "cta" "proof";
row-gap: .75rem (pill→title), 0 (title→photo, negative margin does the overlap), 1.25rem (desc→cta→proof)
```
- `desc`: `margin-top: calc(var(--portrait-h) * -.06)` — overlaps only the last 6 % of the portrait, where mask alpha ≤ .1 (§3.3), so contrast is unaffected. `max-width: 22rem`.
- CTAs: one row, `gap-3`, wrap allowed; both pills ≥ 48 px tall.
- Proof: **hidden below 768** (keeps the CTA in the first viewport at 360×640); visible 768–1023.

```
 360 x 640                          768 x 1024
┌──────────────────────┐            ┌────────────────────────────┐
│(o) Hafidz.       (≡) │ 72         │(o) Hafidz.  links… [Let's talk]│
│ (• Available for …)  │            │   (• Available for …)       │
│   Hi, I'm Hafidz     │ ~40px      │      Hi, I'm Hafidz         │ ~61
│    AI Full-Stack     │ ~47px      │       AI Full-Stack         │ ~84
│    Eng ( head ) r    │            │      Eng ( head ) eer       │
│      /  face  \      │            │        /  face  \           │
│     | 192x256 |      │            │       | 360x480 |           │
│ I help founders ship │            │                             │
│ production-grade …   │            │  I help founders ship …     │
│[View my work][Start…]│ ≤ 640      │  [View my work] [Start a…]  │
├──────────────────────┤ below fold │  ◐◐◐ 3 case studies         │
│ ◆ Next.js ◆ React …  │            ├────────────────────────────┤
└──────────────────────┘            │ ◆ Next.js ◆ React ◆ …       │
                                    └────────────────────────────┘
```

---

## 3. Portrait & head–headline overlap

### 3.1 Image facts
`hero-portrait.webp` 1000×1333 (3:4), RGBA. Hair top ≈ 5 % of height; head spans x ≈ 30–57 % (center ≈ 44 %, i.e. left of the image center); torso center ≈ 48 %; hands/pockets 80–92 %.

### 3.2 Size per mode (render height `--portrait-h`, width = `h × .75`)

| Mode | `--portrait-h` | 360×640 | 768×1024 | 1280×800 | 1280×600 | 1920×1080 |
|---|---|---|---|---|---|---|
| compact | `clamp(15rem, calc(100svh - 24rem), min(30rem, 104vw))` | 256 (W 192) | 480 (W 360) | — | — | — |
| split | `clamp(22rem, calc((100svh - var(--hero-top) - var(--l1)*.95 - var(--l2) - var(--marquee-h) + var(--l2)*.45) / .95), min(52rem, 50.67vw))` | — | — | ≈ 509 (W 382) | 352 (W 264, min) | ≈ 752 (W 564) |

Split formula = "portrait bottom lands on the marquee top". If the min (22rem) wins, the section grows past 100svh (allowed; AC-7).

### 3.3 Overlap rule (layer order glow → h1 → portrait)

- Portrait grid item: `margin-top: calc(-1 * (var(--l2) * .45 + var(--portrait-h) * .05))`. Effect: **hair top sits 0.55 em below the top of line 2's last line box**, independent of viewport height (it is relative to the headline bottom, not to the viewport) → text never gets pushed off or cut at any height.
- Horizontal: `justify-self: center` + `translate: 4% 0` on the `<img>` (static CSS `translate`, not `transform`, so the scroll scene's transform does not conflict). Puts the head ≈ 2 % left of center, torso ≈ 2 % right: balanced.
- Legibility guard (QA AC-4): the head covers at most **3 glyphs**, only their **lower ≈ 70 % of x-height**; never the first or last glyph of a word; ascenders/caps of covered glyphs stay visible. With option A the head lands mid-"Stack" (split) / mid-"Engineer" (compact). Tune range for `.45`: `.40–.50` (more = covers more); do not exceed `.50`.
- Text under the head stays in the DOM and a11y tree (visual occlusion only). Dark hair on dark bg is separated by the glow behind the head (§4); that glow is functional, not decoration.

### 3.4 Bottom fade (mask)

On the `<img>` (static, never animated):
```css
mask-image: linear-gradient(to bottom, #000 0%, #000 58%, rgb(0 0 0 / .55) 74%, rgb(0 0 0 / .15) 86%, transparent 94%);
-webkit-mask-image: (same);
```
Hands/pockets become ghosted (as in the reference); the image never ends in a hard edge.

### 3.5 Color integrity
No `filter`, `mix-blend-mode`, tint overlay or opacity < 1 on the image at rest → skin and shirt colors stay true. Optional rim light (**default off**): `filter: drop-shadow(0 0 1.5rem rgb(169 123 234 / .35))`, split mode only, static. Enable only if the owner finds the silhouette too flat after QA.

QA check: zoom 200 % on hair/ear edges for a white fringe from the background removal. If present, re-export the cut-out (AI prompt in §10), do not patch with CSS.

### 3.6 Image loading (LCP 3.56 s must not regress)
- `next/image`, `src="/images/hero-portrait.webp"`, `width={1000} height={1333}`, `preload` (Next 16; `priority` is the deprecated alias) + `fetchPriority="high"`, `quality={80}`.
- `sizes="(min-width: 1024px) min(39vw, 564px), (min-width: 768px) 360px, 192px"` → downloads ≈ 1080/750/384 px wide at DPR 2.
- Rendered box has fixed dimensions from CSS vars before load → CLS 0.
- **Never** opacity-prehide the image or the h1 (both are LCP candidates; opacity-0 elements are not painted). Entrance uses transform only (§7.1).
- Proof thumbnails: `next/image` 36×36, `sizes="36px"`, `loading="lazy"` is fine (tiny); no preload.
- Source file target ≤ 150 KB; developer reports its actual size in the PR.

---

## 4. Background glow

`.hero-glow` (absolute inset-0, z 0, `aria-hidden`), two static radial gradients, **no `filter: blur`** (GPU-cheap, no repaint):
```css
background:
  radial-gradient(34% 30% at 50% var(--glow-y), color-mix(in srgb, var(--accent-bright) 30%, transparent) 0%, transparent 100%),
  radial-gradient(60% 50% at 50% var(--glow-y), color-mix(in srgb, var(--accent-mid) 24%, transparent) 0%, transparent 100%);
--glow-y: calc(var(--hero-top) + var(--l1) + var(--l2) * .8);   /* ≈ head center */
```
- Hue family: accent-bright → accent-mid → transparent (single purple hue; no blue).
- Peak ≈ #35274a over bg; `--foreground` line 2 keeps ≥ 12:1 there; description (outside the core) ≥ 5:1.
- `AmbientBackground` unchanged (global, fixed): its grid and drifting glows continue behind the Hero, so there is **no seam** at the Hero/About boundary. The Hero adds no floor gradient (it would create a seam with the fixed ambient layer).
- `forced-colors: active` → `.hero-glow { display: none }`.

---

## 5. Nav

Decision: **the global Nav is not re-skinned for the Hero.** Reasons: it is fixed over every section (a hero-only variant would morph mid-scroll), desktop links + "Let's talk" are wayfinding and a conversion path (K5), and audits use `header a[href='#hero']`.
- Not adopted from the reference: serif wordmark (serif stays Hero-only; footer uses the Inter wordmark), hamburger on desktop.
- **Only change (site-wide, mobile <768):** toggle becomes a 44×44 round button: `h-11 w-11 rounded-full border border-[var(--hairline)] bg-[var(--surface)]/60`, hover `border-accent-bright/40`, focus-visible = global ring, bars unchanged. Fixes the current 36 px touch target. Menu behaviour unchanged (dropdown panel, closes on link click).
- Impact on other sections: visual only on the mobile toggle; no layout change (`--nav-h` unchanged).

---

## 6. UI elements

| Element | Spec | States |
|---|---|---|
| Availability pill (not interactive) | `inline-flex h-9 items-center gap-2 rounded-full px-4 border border-[var(--hairline)] bg-[var(--surface)]/70`; dot 8 px `--accent-bright`, pulse ring (§7.2). Lilac dot, not green: single-hue rule. | none (no hover: not a control) |
| Description | §1.3; `data-hero` | — |
| Primary CTA | `rounded-full bg-accent text-accent-foreground h-12 pl-2 pr-6 text-sm font-medium inline-flex items-center gap-3`; leading 32 px circle `bg-white/10` with → icon 16 px | hover `bg-accent-mid`, icon `translate-x-[3px]` 200 ms; active `scale-[.98]`; focus-visible global 2 px `--accent-bright` ring, offset 3 px; contrast white/#4b0082 ≈ 12:1 |
| Secondary CTA | existing ghost pill, `h-12 px-6` | hover `border-accent-bright/50 text-accent-bright`; focus global |
| CTA group | `data-hero`; split: `flex-col items-end gap-3` (side column ≈ 377 px at 1280 is too narrow for both pills in a row); compact: one row, `gap-3`, centered, wraps if needed | |
| Proof strip (static, not a link) | 3 overlapping 36 px round thumbnails (`-ml-2.5`, `ring-2 ring-background`) from the three case-study cover images + 2-line text (§1.2) | — |
| Marquee | full bleed, `border-t border-[var(--hairline)]`, items separated by 6 px rotated-square `--accent-bright` /60; edge mask `linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)`. First group `<ul aria-label="Tools I work with">`, duplicate group `aria-hidden`. Track `data-ambient` (like Motto), no `data-hero`. | not interactive; loop pauses on `:hover` (desktop) |

Focus order: Nav → View my work → Start a conversation → (About…). Nothing else in the Hero is focusable.

---

## 7. Motion

All Hero motion is gated by `html.motion-ok` (set before paint by the inline script). No-JS / reduced motion = final static state.

### 7.1 Entrance (CSS `@keyframes`, not anime.js)
CSS keyframes start at first paint with no hydration flash and do not delay LCP (replaces the JS prehide in `HeroCopy`). Easing `cubic-bezier(.16,1,.3,1)` (signature).

| t (ms) | Target | Properties | Duration |
|---|---|---|---|
| 0 | `.hero-glow` | opacity 0 → 1 | 1200, ease-out |
| 0 | h1 line 1 | translateY .3em → 0 (**opacity stays 1**) | 900 |
| 80 | h1 line 2 | translateY .3em → 0 (opacity 1) | 900 |
| 120 | portrait **inner** `<img>` | translateY 4 % → 0, scale 1.03 → 1 (opacity 1) | 1100 |
| 360 / 440 / 520 / 600 | pill / description / CTAs / proof | opacity 0 → 1, translateY 12 px → 0 | 700 each |
| 680 | marquee | opacity 0 → 1 | 800 (loop starts immediately, independent) |

Compact: durations × .8, no portrait scale. `animation-fill-mode: both`. Entrance transforms live on **inner** nodes; the scroll scene writes only to the **outer** `[data-hero-portrait]` wrapper and `.hero-glow`'s wrapper → no transform conflicts.

### 7.2 Idle (subtle, optional but recommended)
- Pill dot ring: `::after` scale 1 → 2.2, opacity .5 → 0, 2400 ms ease-out, infinite.
- Marquee: `translateX(0 → -50%)` linear, 45 s (split) / 35 s (compact) per loop.
- No idle on portrait or headline. Glow: static (no breathing; keeps paint cost at zero).

### 7.3 Exit scene (scroll, replaces HeroObject scene)
Same harness as today: `useScrollScene`, `enter "top top"`, `leave "top bottom"`, `SCRUB_SYNC.hero` (.35), gated by `HERO_SCENE_MQ`, one timeline of 1000 ms = p 0–100 %, linear, reversible, not pinned (K5).

| Stage | p | Target | D/T (≥768) | M (<768) |
|---|---|---|---|---|
| E1 | 0 → 100 % | `[data-hero-portrait]` | translateY 0 → +10 vh, scale 1 → .97 (portrait lingers; head slides down off line 2 → letters revealed) | translateY 0 → +4 vh, no scale |
| E2 | 45 → 85 % | `[data-hero-portrait]` | opacity 1 → 0 | 55 → 90 % |
| E3 | 0 → 60 % | glow wrapper | opacity 1 → .3, translateY 0 → +6 vh | opacity only |

Static throughout (M9 unchanged): h1, pill, description, CTAs, proof, marquee. Portrait fade (45–85 %) overlaps About A0 hairline draw, preserving the old relay timing without a shared element. `will-change: transform, opacity` only while `#hero[data-hero-live]`.

### 7.4 Fallbacks
- `prefers-reduced-motion: reduce`: no entrance, no pulse, marquee static (first items visible, edge-masked), no exit scene.
- Mobile/touch: no Lenis (existing rule), reduced exit amplitude (table), shorter entrance. Short viewports outside `HERO_SCENE_MQ`: static (p = 0).
- Forced colors: glow hidden, mask kept, pill border visible.

---

## 8. Acceptance criteria (QA)

Viewports: 360×640, 375×812, 768×1024, 1024×768, 1280×800, 1280×600, 1366×768, 1920×1080. Motion on and reduced; Lenis on/off at desktop.

1. **AC-1 First viewport:** h1 fully visible and the primary CTA fully inside the first viewport at all listed sizes (360×640 included).
2. **AC-2 No overlap:** pill, description, CTAs, proof never intersect the portrait's opaque area (mask alpha > .1) or each other; no horizontal scrollbar at any width.
3. **AC-3 Line fit:** line 2 is one line at ≥1024 and two lines below; never overflows the container (measure at 1024 and 1920).
4. **AC-4 Overlap legibility:** hair top 0.5–0.6 em below the top of line 2's last line box at every viewport (±4 px); ≤ 3 glyphs touched; first/last glyph of each word untouched.
5. **AC-5 Fade:** no hard horizontal edge on the portrait at rest or during the exit scene; portrait never paints over About (section clip).
6. **AC-6 Contrast:** line 2 ≥ 7:1 and description ≥ 4.5:1 measured at their actual position over the glow; Nav mobile toggle 44×44.
7. **AC-7 Short height (1280×600, 1024×600):** layout intact, may scroll; marquee may sit partly below the fold; no element cropped by `overflow: clip` except the portrait's transparent bottom.
8. **AC-8 Perf:** Lighthouse mobile 3-run median LCP ≤ 3564 ms (target ≤ 3000), CLS ≤ .01 (font swap incl.), TBT not worse than baseline; portrait request has `fetchpriority=high`; serif font ≤ 30 KB.
9. **AC-9 Motion:** entrance done ≤ 1.6 s; h1/portrait opacity never < 1; exit stages match §7.3 ± 3 % p; scroll back up fully restores; `scene-audit` M8/M9 green at 375×812, 768×1024, 1280×800, 1366×768; `scroll-test.mjs` 0 stuck elements.
10. **AC-10 A11y:** SR reads "Hi, I'm Hafidz, AI Full-Stack Engineer" as h1; portrait alt "Portrait of Hafidz"; marquee read once; reduced motion shows everything static; no-JS shows final state.

---

## 9. Owner decisions (max 3, default in bold)

| # | Question | Default |
|---|---|---|
| Q1 | Headline option A / B / C (§1.1) | **A: "Hi, I'm Hafidz / AI Full-Stack Engineer"** |
| Q2 | Proof strip: (a) "3 case studies" with case-study thumbnails, (b) remove the strip entirely (marquee only) | **(a)**; switch to (b) if the owner considers 3 too few to show |
| Q3 | Is "Available for freelance projects" true right now and OK to show permanently? Else remove the pill (layout holds: left column keeps only the proof strip). | **Keep pill** |

PM-level (not owner): approve Instrument Serif (§1.4) and the Nav toggle change (§5).

---

## 10. AI asset prompt (only if the cut-out shows a fringe)

> "Clean, precise background removal of this half-body portrait. Keep hair strands natural, no white halo on hair, ears or shirt edges. Transparent background, same framing and resolution 1000×1333, no color or skin-tone changes, no retouching of the face." (Export WebP, alpha, quality 82.)

---

## 11. Files affected

| File | Change |
|---|---|
| `app/layout.tsx` | add `Instrument_Serif` (italic 400) variable |
| `app/globals.css` | `--font-serif` theme token; `#hero` geometry vars; `.hero-title__l1/__l2`, `.hero-glow`, portrait mask, entrance keyframes, marquee; remove `[data-hero-object]` rules |
| `components/sections/Hero.tsx` | new structure (§2) + new exit scene (§7.3) |
| `components/sections/hero/HeroCopy.tsx` | rewrite (title + meta), drop anime.js entrance, drop stats `dl` |
| `components/sections/hero/HeroPortrait.tsx` | **replace** unused stickman with the photo component |
| `components/sections/hero/HeroMarquee.tsx` | new |
| `components/sections/hero/HeroObject.tsx` | delete; also delete `HeroFallback.tsx`, `HeroBackground.tsx` if `grep` confirms unused |
| `components/layout/Nav.tsx` | mobile toggle 44 px round |
| `scroll-test.mjs` | remove the "Scroll" hint exception |
| `scripts/scene-audit.mjs`, `scripts/lib/audit-browser.js` | keep CTA labels/hrefs; verify `#hero [data-hero]` targets (h1, pill, desc, CTAs, proof) |
| `snapshots/content-baseline.json` | new baseline → tag `content-baseline-v3` (**owner OK required**) |
| docs `02`, `03`, `04`, `08` | dead code; tokens/typography; P3/P8 resolved; D1 record |

---

## 12. Developer work order (one commit each)

1. `feat:` add Instrument Serif italic via next/font + `--font-serif` token (no usage yet).
2. `style:` Nav mobile toggle 44 px round button.
3. `feat:` Hero geometry vars, `.hero-title` classes, `.hero-glow` in `globals.css` (unused yet).
4. `feat:` new Hero layout (h1, pill, description, CTAs, proof; grid areas compact/split); stats `dl`, eyebrow, hint and the `HeroObject` import removed (old exit scene disabled until step 8).
5. `feat:` HeroPortrait photo component (next/image preload, sizes, mask, overlap margin, translate nudge).
6. `feat:` HeroMarquee (static first; loop under `motion-ok`; reduced-motion static).
7. `feat:` CSS entrance keyframes (§7.1); remove anime.js entrance from HeroCopy.
8. `feat:` new exit scene E1–E3 in `Hero.tsx`; remove HeroObject rules from CSS.
9. `chore:` delete `HeroObject.tsx` (+ dead hero files after grep); update `scroll-test.mjs` hint exception.
10. `test:` run scene-audit, scroll-test, Lighthouse ×3; attach §8 table; then, with owner OK, refresh content snapshot (`content-baseline-v3`).
11. `docs:` update 02/03/04 (+ PM records D1 in 08).
