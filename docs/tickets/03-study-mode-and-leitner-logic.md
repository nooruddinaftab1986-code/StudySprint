# 03: Study mode and Leitner logic

Status: done
Blocked by: 02
Spec: docs/PRD.md (§5 R5 to R8; §10; §13; §14)

## Objective

A visitor can study a deck: cards are shown lowest box first, the visitor reveals each answer and self-grades with Got it or Missed it, each new box is saved straight away with the retry safeguard, and the session ends with a summary.

## Scope

**In scope**
- A **Study** button on the deck page, shown only when the deck has cards.
- A study page that orders the cards once at session start with `orderCardsForStudy` and shows one card at a time: front, then **Reveal**, then the back with **Got it** and **Missed it**.
- A `recordAnswer(cardId, correct, fromBox)` server action with the compare-and-set update from PRD §14.
- Pending state (both buttons disabled), a save-error message with **Try again**, and the session doesn't move to the next card until the save succeeds.
- A summary screen with correct, wrong and total counts, plus **Study again** (loads the cards again with fresh boxes) and **Back to deck**.
- Opening the study page for an empty or unknown deck shows the same empty or not-found messages as ticket 02.

**Out of scope:** the card flip animation and visual styling (ticket 04), statistics, scheduling, typed answers.

## Related requirements and acceptance criteria

- Requirements: R5, R6, R7, R8 (and R9 for the study page); SEC5, SEC6
- Acceptance criteria: AC10 to AC20, AC21 (study-page part)

## Dependencies

- **Blocked by:** 02 (needs cards to exist, plus the deck page, `isValidId` and `getDeck`).

## Implementation requirements

1. `nextBox(box, correct)` is a pure function: correct gives `min(box + 1, 5)` and wrong gives 1.
2. `orderCardsForStudy(cards)` is a pure function that sorts by box ascending, then `created_at` ascending, then `id` ascending. It returns a new array and does not change its input.
3. `summarizeSession(results)` is a pure function that returns `{ correct, wrong, total }`.
4. `recordAnswer`:
   - Validate the inputs: UUID, boolean, `fromBox` an integer from 1 to 5.
   - Compute `toBox` on the server.
   - Update the card only where both the id and `box = fromBox` match.
   - If no row was updated, read the card. If it doesn't exist, return an error. Otherwise return success with its current box and do not apply the answer again.
   - Document in code comments that this is a retry safeguard, not full idempotency (PRD §14).
5. The client sends `fromBox` (the box the card had when it was shown) and never sends a target box.
6. Code and tests use `correct` and `wrong`; the button labels are "Got it" and "Missed it".
7. Write the tests first (TDD). Keep files under about 200 lines; split the study client component if needed.

## Automated test requirements

| Test | Scenario |
|---|---|
| **T1** | Box 2, correct, gives Box 3 (mandatory) |
| **T2** | Box 5, correct, stays Box 5 (mandatory) |
| **T3** | Box 4, wrong, gives Box 1 (mandatory) |
| **T4** | Cards in boxes 3, 1, 2: the first card is the Box 1 card (mandatory) |
| T7 | Box 1, correct, gives Box 2 |
| T8 | Box 1, wrong, stays Box 1 |
| T9 | Box 5, wrong, gives Box 1 |
| T10 | Same box: the older card comes first |
| T11 | Same box and same `created_at`: ordered by id |
| T12 | The input array is not changed; an empty input gives an empty result |
| T23 | A mix of answers gives the right correct, wrong and total counts |
| T24 | No answers give 0, 0, 0 |

## Manual verification

- S5: study a deck of 3 or more cards. Only the front shows until Reveal; answer a mix; the summary counts are correct.
- S6: refresh the deck page; the boxes reflect the answers.
- S7: double-click Got it quickly; the box changes only once.
- S8: go offline in devtools and answer. The error and Try again appear, the session stays on the card, and the save works once back online with a single box change.
- S9: Study again uses a new order by the updated boxes; Back to deck returns to the deck page.
- Regression: S2 and S3.

## Definition of Done

- [x] AC10 to AC20 and AC21 (study page) pass. (server side and initial render verified; the click-through checks S5, S7, S8 and S9 need a browser and are in the ticket 05 final regression)
- [x] T1 to T4, T7 to T12, T23 and T24 pass, together with all earlier tests (T1 to T6 are now all passing).
- [x] `npm test`, `npm run lint` and `npm run build` succeed.
- [x] The branch is merged into `main` and pushed.

## Git

- Branch: `ticket-3`
- Commit: `feat: study mode with Leitner boxes`

## Comments

**Closed 2026-12-15.**

**Automated tests (54/54 pass, 29 new):**
- `nextBox`: T1, T2, T3 (mandatory), T7, T8, T9.
- `isValidBox`: Boxes 1 to 5 accepted; 0, 6, -1, 2.5, NaN, "3", null and undefined rejected.
- `orderCardsForStudy`: T4 (mandatory), T10, T11, T12 (input not changed, empty input), timestamps compared as instants, extra fields kept.
- `summarizeSession`: T23, an all-correct session, T24.
- All T1 to T6 mandatory tests now pass. `tsc`, `npm run lint` and `npm run build` succeed.

**Manual, against the live Supabase database (real `recordAnswer` action over HTTP):**
- Correct 1→2, 1→2→3, up to 5; correct at 5 stays 5 (T2 live); wrong at 5 → 1; wrong at 1 stays 1.
- Retry safeguard: sending the same answer twice from Box 1 returned Box 2, not 3.
- Invalid `fromBox` 9 or 2.5, card id "abc", `correct` "yes", and an unknown card UUID all return "Couldn't save your answer." and change nothing.
- The deck page shows the saved boxes (S6); the next study session is ordered Box 1, 2, 3 (R7).
- The study page's first render shows "Card 1 of 3", the front only, and Reveal, with no answer buttons (AC10). An empty deck shows "Add cards to start studying" (AC21); malformed and unknown ids show "Deck not found".

**Needs a browser (in the ticket 05 final regression):** S5 Reveal and answer click-through with the summary, S7 double-click, S8 offline then Try again, S9 Study again and Back to deck.

**Fixed during review:**
- After a failed save, only "Try again" (same answer) is offered, so a retry can't record a different answer than the first try.
- Deck loading is shared between the deck and study pages (`loadDeck`, `DeckLoadError`).

**Known limitations:**
- If another visitor changes a card's box during a save, this answer is dropped (PRD §14) but still counted in the session summary.
- The Study, Study again and Back to deck controls are plain links that force a full page load, so saved boxes are always re-read.
