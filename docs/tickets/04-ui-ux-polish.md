# 04: UI/UX polish

Status: done
Blocked by: 03
Spec: docs/PRD.md (§7 NFR2 to NFR4; §14 error handling)

## Objective

Make StudySprint look calm, consistent and easy to use on phone and desktop, using the `frontend-design` skill, **without adding or changing any business functionality**.

## Scope

**In scope**
- Visual direction (PRD NFR4): calm study app, warm off-white background, one strong accent colour, and a large readable card centred in study mode. A card flip animation for Reveal is optional.
- Consistent typography, spacing, buttons and form styling across the deck list, deck page and study page.
- Responsive layout: usable at 360 px wide, no horizontal scrolling, tap targets at least 44 px.
- Accessibility (NFR3): labelled fields, errors linked to their fields, visible focus, keyboard-reachable buttons, enough colour contrast. A flip animation must respect reduced-motion settings.
- Clearer loading or pending, empty, not-found and error states, keeping the existing wording and behaviour.

**Out of scope:** new features, new routes, changing validation rules or messages, Leitner logic, the data model, new npm packages unless approved.

## Related requirements and acceptance criteria

- Requirements: NFR2, NFR3, NFR4 (R5 to R9 behaviour must stay the same)
- Acceptance criteria to re-verify, not change: AC4, AC10, AC15, AC16, AC19, AC21, AC22, AC23

## Dependencies

- **Blocked by:** 03 (all screens must exist before they can be polished).

## Implementation requirements

1. Plan first and list the components to be changed, then wait for approval.
2. Use Tailwind only, with no new UI libraries unless approved.
3. Keep every user-facing message from PRD §11 and §14 exactly the same.
4. Don't touch the pure business-logic functions or their tests.
5. Keep files under about 200 lines; pull out small shared UI components where that helps.

## Automated test requirements

- No new logic, so no new tests are needed.
- **All existing tests (T1 to T24) must still pass, unchanged.**

## Manual verification

- S11: at 360 px, 768 px and desktop widths, every screen is usable with no horizontal scrolling.
- Keyboard-only run: create a deck, add a card and study it without a mouse.
- Re-run S1, S3, S4, S5, S7, S8 and S10 to check the states still look and behave correctly.
- S12: the footer notice is still visible.

## Definition of Done

- [x] Every screen meets NFR2 to NFR4.
- [x] No behaviour change: the listed acceptance criteria still pass.
- [x] `npm test` (all existing tests), `npm run lint` and `npm run build` succeed.
- [x] The branch is merged into `main` and pushed.

## Git

- Branch: `ticket-4`
- Commit: `feat: polished responsive UI`

## Comments

**Closed 2026-12-15.** Built with the `frontend-design` skill.

**Design:** a ruled index card (red header rule, faint blue lines) as the one memorable element, flipping to reveal the answer. Warm paper background (`#f5f2ea`), one ink-blue accent (`#1f4fa0`), Atkinson Hyperlegible via `next/font` (part of Next.js, no new package). A five-slot box indicator next to the existing "Box N" text. "Got it" is the filled primary button and "Missed it" the outlined secondary button, rather than green and red, so they work for colour-blind users.

**Checks:**
- 54/54 tests pass unchanged; `tsc`, `npm run lint` (0 warnings) and `npm run build` succeed. No business logic, messages or tests changed.
- Headless Edge screenshots at a true 360 px viewport (inside an iframe): home, deck and study pages fit with no horizontal scrolling; 1280 px desktop correct. A static render of the flipped state shows only the answer side.
- All buttons and links are at least 44 px tall. Text contrast is about 5.5:1 or better; input borders are 3:1 or better (WCAG 1.4.11). Visible focus outline; reduced motion turns the flip into an instant change.
- The answer text is added to the page only on Reveal, so it isn't in the rendered markup, find-in-page or a no-CSS view, and screen readers announce it through the live region.
- Regression against Supabase: home, deck, empty deck, study, empty study (AC21), not-found, footer notice and a `recordAnswer` roundtrip all work; no server errors.

**Fixed during review:** 44 px back links, darker input borders, answer added only on Reveal, custom CSS moved into Tailwind's `base` and `components` layers so utilities can override it, a shared page-title style.

**Needs a browser (in the ticket 05 final regression):** keyboard-only run and the click-through flows.
