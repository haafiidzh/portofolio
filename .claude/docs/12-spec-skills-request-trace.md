# 12 — Spec: Skills "Request Trace"

> Status: v0.1, written 2026-12-02 on branch `feature/skills-redesign`. Direction chosen by owner ("lanjutkan redesign skills") from the options below. Copy marked **DRAFT** needs owner approval before release.

## 1. Why

Current Skills = four rows of tag pills. It reads as a logo collection, which contradicts the lede ("deliberately narrow… rather than collect logos"). Reference: Agora "One Live Stack. Cloud to Edge Device." (4 stacked layers, accordion). Agora organises by *product architecture*; this site organises by *how a request travels*, which fits the Fractional CTO positioning and is not a copy of the stacked-layer pattern.

## 2. Concept — "Request Trace"

One accent line draws down the left of the section while scrolling. A pulse dot rides it. Four stations on the line = the four existing groups, each caption naming the hop:

| # | Group (label stays) | Hop caption |
|---|---|---|
| 01 | Frontend | Browser |
| 02 | Backend | Server |
| 03 | Infrastructure | Cloud |
| 04 | Practice | Hand-over |

Each station shows: caption + group label, the **tool pills (unchanged list)**, and one **why line** (reason these tools, not others). After the pinned scene, a **"Left out on purpose"** row lists what is deliberately not used.

## 3. Content (DRAFT, owner to approve)

Tool lists: unchanged. Lede: unchanged.

- Frontend why: "Typed, component-based, and fast by default. Motion only where it earns attention."
- Backend why: "Boring, well-understood data layer. Pick the framework the team can hire for."
- Infrastructure why: "Managed first, containers when needed. Deploys are a button, not a ritual."
- Practice why: "The hand-over: design reviews, code review and a written record so the team runs without me."
- Left out on purpose (label "Left out on purpose"): "Microservices before product-market fit", "Kubernetes for a small team", "A new framework every quarter".

## 4. Layout and motion

- Reuse `SkillsScene` pin + `GROUPS` timings + tag convergence (already audited). Do **not** rebuild the scene.
- Add to the pin block a rail (`.skills-rail`, left, 1px accent line, `scaleY(var(--rail))`) and a dot (`.skills-dot`, translates with `--rail`). `--rail` is tweened 0→1 by the timeline from the first hairline start to the last hairline end (`GROUPS[0].line[0]` → `GROUPS[3].line[1]`).
- Each row gets a node on the rail: `transform: scale(var(--draw))`, reusing the row's existing `--draw` (0→1). Why line fades in with the row's first tag.
- Left-out row sits **outside** `[data-scene-pin]` (after it, inside the track) so the pin height does not grow; it uses the normal reveal.
- Desktop pinned ≥1024×640 with motion: as above. Pin fit check must still pass at 1366×768; if not it unpins gracefully (existing `data-pin-off`), which is acceptable.
- Mobile / unpinned: rail is a static thin line at left, rows get left padding, existing per-row assembly; dot and rail follow the row's `--draw`.
- Static modes (reduced motion, no JS, short viewport): everything visible and final, rail fully drawn, dot hidden. No hover-only information.
- 2D only (animation budget: Skills = no 3D).
- A11y: rail, dot, nodes `aria-hidden`; tool pills stay a real `<ul>`; why line is real text; left-out is a real list.

## 5. Constraints

- Content freeze v2 (08 §3): text added here is a release from the freeze for the Skills section only; static-mode snapshot baseline must be regenerated deliberately (`npm run snapshot`) and the diff reviewed, never silently.
- No commits or tags unless the owner asks.
- Keep `useScrollScene` contract, `SKILLS_SCENE_MQ`, one-way scrub (`data-skills-seen`) behaviour.

## 6. Acceptance criteria

1. Desktop 1366×768 and 1920×1080: rail draws with scroll, dot reaches the last station when Practice finishes; no layout jump entering or leaving the pin.
2. 375×812: all four stations readable, no horizontal scroll, rail visible.
3. Reduced motion: final state, no animation, rail drawn.
4. Lighthouse mobile does not regress vs. before; no new CLS.
5. `npm run lint`, `npx tsc --noEmit`, `npm run build` clean; `npm run audit:scenes` and `npm run audit:resize` show no new failures for Skills (known accepted: `desktop-hash-skills`).
6. Tab order unchanged; focus never lands on hidden content.

## 7. Options not taken (kept for later)

- **Strata / depth** (scroll dives from surface UI to bedrock infra with background tone shift).
- **Scenario filter** chips ("Fast MVP", "Scaling", "Rescue legacy") that light up the relevant tools. Good phase 2.

## 8. Implementation record (2026-12-02, developer)

Status: implemented on `feature/skills-redesign`, **uncommitted**. Copy is the DRAFT from §3, unchanged.

**Files**
- `components/sections/Skills.tsx`: new `TRACE` (hop + why, index-aligned with `GROUPS`) and `LEFT_OUT` constants. `GROUPS` is untouched, so the C7 `GROUPS` hash is unchanged. Rows 1-3 sit in `.skills-stations` with the rail and dot; row 4 follows it inside the pin.
- `components/sections/skills/SkillTags.tsx`: props `index`, `hop`, `why`; node (`.skills-node`, aria-hidden), caption `01 · Browser` above the group label, why line below the pills (`data-skills-why`), left padding for the rail.
- `components/sections/skills/SkillsScene.tsx`: `--rail` tween on `.skills-stations` (pinned: `GROUPS[0].line[0]` to `GROUPS[3].line[1]`; unpinned: first row's start to last row's draw end); why line opacity tween with each row's first tag. No other timing changed.
- `app/globals.css`: `.skills-stations`, `.skills-rail` (`scaleY(var(--rail, 1))`), `.skills-dot` (hidden unless `#skills[data-scene-live]`), `.skills-node` (`scale(var(--draw, 1))`).

**Deviations from the spec text**
1. The rail ends at the last row's top (the Practice station), so the last row is rendered after the `.skills-stations` wrapper, not inside it. Pure CSS, no measuring.
2. "Left out on purpose" is placed after `.skills-track`, not inside it. The track's `::after` spacer (the pin distance) comes after the track's children, so a row inside the track would be overlapped by the sticky pin while it slides down. After the track it follows the pin with no gap and does not change the pin height.
3. In the unpinned (mobile) scene the dot and rail follow one global `--rail` tween over the rows' scroll range, not each row's own `--draw`. Nodes do use each row's `--draw`.

**Results** (production build, `next start`)
- `npm run lint`: 0 errors, 4 warnings, all in files not touched here. `npx tsc --noEmit`: clean. `npm run build`: OK.
- Pin fit at 1366x768: pinned (no `data-pin-off`), pin height 606 px vs. 648 px limit. 1920x1080 pinned too. Audit M5'(a): all 37 IUs readable while pinned for 57.5vh (need >= 35.1vh).
- `npm run audit:scenes` (full, 4 viewports x 2 runs): every Skills IU `pass`, R1 resize `pass`. 13 violations in total, none in Skills: S1 x10 (static render vs. stale `content-baseline.json`, listed sections about/contact/hero/projects/services) and H1 x3 (hero "scroll back to top"). Both rules also failed in an audit report from before this change (`/tmp/scene-audit/scene-audit-2026-12-02T08-04-10-005Z.txt`).
- `npm run audit:resize`: Skills and Portfolio `pass` at 375x812 and 1280x800; only the S1 baseline failures above.
- Screenshots at 1366x768, 1920x1080, 375x812 (start / mid / end / after) and reduced motion at 1280 and 375: rail draws, dot reaches station 04, no horizontal scroll, reduced motion shows everything with the rail drawn and the dot hidden.

**Not done / open**
- `npm run snapshot` was **not** regenerated: `snapshot:check` reports 1744 differences, most unrelated to Skills (About, Hero, Projects, Services, Contact, header, footer, 4 C7 hashes). Regenerating would silently bless them. Skills' own diff is only the new text (hop captions, why lines, left-out row). The owner must regenerate deliberately once the copy is approved.
- Lighthouse mobile, `snapshot:nojs` and `node scroll-test.mjs` were not run.
- Copy is still DRAFT.
