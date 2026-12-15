# 02: Flashcard management

Status: ready-for-agent
Blocked by: 01
Spec: docs/PRD.md (§5 R3, R4, R9; §9; §11; §13)

## Objective

A visitor can open a deck, add cards with a front and a back, and see the deck's cards with their current box. Invalid input and invalid deck links are handled clearly.

## Scope

**In scope**
- Deck page: deck name, add-card form, and a card list showing front, back and box.
- An `addCard` server action that validates the deck id and the card, then inserts the card. New cards always start in Box 1, from the database default; the client never sends a box.
- Validate the deck id with `isValidId`. A malformed or unknown deck id shows "Deck not found" with a link back to the deck list.
- Empty deck state: "Add cards to start studying".
- Form errors keep what the user typed.

**Out of scope:** the Study button and the study page (ticket 03), editing or deleting cards, visual polish (ticket 04).

## Related requirements and acceptance criteria

- Requirements: R3, R4, R9; SEC5, SEC6
- Acceptance criteria: AC5, AC6, AC7, AC8, AC9, AC21 (deck-page part), AC22

## Dependencies

- **Blocked by:** 01 (project, data-access module, migration with the `cards` table, deck list links).

## Implementation requirements

1. `validateCard({front, back})` is a pure function: trim both values, then check that each is 1 to 200 characters. Errors are returned per field: "Front is required", "Back is required", "Front must be 200 characters or fewer" and "Back must be 200 characters or fewer".
2. `isValidId(value)` is a pure function that checks for a well-formed UUID.
3. Data access adds `getDeck(id)`, `listCards(deckId)` (ordered by creation, oldest first, for display) and `addCard(deckId, front, back)`.
4. The server action re-validates everything. An unknown deck id returns a not-found error and inserts nothing.
5. The deck page is a Server Component; only the form is a client component.
6. Write the tests first (TDD). Keep files under about 200 lines.

## Automated test requirements

| Test | Scenario |
|---|---|
| **T5** | An empty front is rejected with "Front is required" (mandatory) |
| **T6** | A 201-character back is rejected (mandatory) |
| T13 | An empty back is rejected with "Back is required" |
| T14 | A whitespace-only front is rejected with "Front is required" |
| T15 | A 200-character front and back are accepted |
| T16 | A 201-character front is rejected with "Front must be 200 characters or fewer" |
| T17 | Values are trimmed; 200 characters plus surrounding spaces is accepted |
| T22 | `isValidId` accepts a UUID and rejects "" and "abc" |

## Manual verification

- S3: open a deck and add a valid card; it is listed in Box 1. An empty front shows the error next to the field, and the typed back text is kept.
- S4: a deck with no cards shows "Add cards to start studying".
- S10: `/decks/not-a-real-id` and a random valid UUID both show "Deck not found" with a link back.
- Regression: S2 still works.

## Definition of Done

- [ ] AC5 to AC9, AC21 (deck page) and AC22 pass.
- [ ] T5, T6, T13 to T17 and T22 pass, together with all ticket 01 tests.
- [ ] `npm test`, `npm run lint` and `npm run build` succeed.
- [ ] The branch is merged into `main` and pushed (this redeploys if ticket 05 is done).

## Git

- Branch: `ticket-2`
- Commit: `feat: add and list cards in a deck`
