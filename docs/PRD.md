# StudySprint: Product Requirements Document

Status: ready-for-agent
Version: 1.0 (MVP)
Time budget: about 2 hours end to end (PRD, tickets, build with tests, git, deploy)

---

## 1. Product overview

StudySprint is a small web flashcard app. A user creates a **deck**, adds **cards** (a question on the front, an answer on the back) and **studies** the deck. Study mode uses the **Leitner box** system: every card sits in one of five boxes. A correct answer moves the card up a box, a wrong answer sends it back to Box 1, and cards in lower boxes are studied first, so the material the user knows least comes up first.

The app is a **public demonstration with a single shared workspace**: there is no login, and every visitor sees and changes the same decks and cards.

## 2. Problem statement

Students who want to memorise facts need a quick way to write question-and-answer cards and review them so that weak cards come up more often than mastered ones. General note-taking tools don't track which cards a learner keeps getting wrong. StudySprint gives a minimal create-and-study loop with Leitner ordering and nothing else.

## 3. Target users and objectives

**Users:** students and self-learners reviewing short facts (vocabulary, definitions, formulas). There is a single anonymous user role: "visitor".

**Objectives**

| ID | Objective | Measured by |
|---|---|---|
| O1 | A visitor can go from an empty app to studying a deck in under one minute. | Manual smoke test S1 to S5 |
| O2 | Leitner rules are applied exactly and persist across sessions. | T1 to T4, manual S6 |
| O3 | Invalid input never reaches the database. | Validation tests, database constraints |
| O4 | The app ships live on Vercel with Supabase, with no secrets in the repo. | Definition of Done |

## 4. MVP scope

In scope: create and list decks, open a deck, add and list cards, study a deck with Leitner boxes, see an end-of-session summary. Everything else is in §17, Out of scope.

## 5. Functional requirements

| ID | Requirement |
|---|---|
| R1 | A visitor can create a deck by entering a name. |
| R2 | A visitor can see a list of all decks, newest first. |
| R3 | A visitor can open an existing deck and see its cards (front, back, current box). |
| R4 | A visitor can add a card with a front (question) and a back (answer) to a deck. |
| R5 | A visitor can study a deck. Each card is shown once per session: front first, then **Reveal** shows the back, then the visitor self-grades with **Got it** or **Missed it**. |
| R6 | Leitner progression: a new card starts in Box 1; "Got it" moves it up one box (max Box 5); "Missed it" sends it to Box 1. The new box is saved immediately after each answer. |
| R7 | Study order: box ascending, then creation time ascending (oldest first), then card id ascending. The order is computed once when the session starts. |
| R8 | At the end of a session the visitor sees counts of correct and wrong answers, with **Study again** and **Back to deck** actions. |
| R9 | Empty and missing states are handled: no decks yet, a deck with no cards (studying is not offered; the deck shows "Add cards to start studying"), and an unknown deck id (shows "Deck not found" with a link to the deck list). |
| R10 | The app is a public demo with one shared workspace and no authentication. This is stated in the UI footer and in the README. |

## 6. User stories and acceptance criteria

### User stories

1. As a student, I want to create a deck with a name, so that I can group related cards. (R1)
2. As a student, I want to see all decks, so that I can choose what to study. (R2)
3. As a student, I want to see when there are no decks yet, so that I know to create one. (R2, R9)
4. As a student, I want to open a deck, so that I can see and manage its cards. (R3)
5. As a student, I want to see each card's current box, so that I know how well I know it. (R3)
6. As a student, I want to add a card with a question and an answer, so that I can build up a deck. (R4)
7. As a student, I want clear messages when a card or deck name is invalid, so that I can fix it straight away. (R1, R4)
8. As a student, I want to see only the question first and reveal the answer when I'm ready, so that I can test my recall. (R5)
9. As a student, I want to mark my answer as "Got it" or "Missed it", so that the app tracks what I know. (R5, R6)
10. As a student, I want cards I keep missing to go back to Box 1, so that I see them first next time. (R6, R7)
11. As a student, I want cards I know to move up the boxes, so that they come later in the session. (R6, R7)
12. As a student, I want my progress saved after every answer, so that closing the tab mid-session doesn't lose it. (R6)
13. As a student, I want to see an error and retry if saving fails, so that an answer isn't silently lost. (R6)
14. As a student, I want a summary at the end of a session, so that I know how I did. (R8)
15. As a student, I want to study a deck again straight away, so that I can practise the cards I missed. (R8)
16. As a student, I want a helpful message when I try to study an empty deck, so that I know to add cards first. (R9)
17. As a student, I want a helpful page when a deck link is wrong, so that I can get back to my decks. (R9)
18. As a student, I want the app to work on my phone, so that I can study anywhere. (NFR2)
19. As a visitor, I want to know the data is shared and public, so that I don't enter anything personal. (R10)

### Acceptance criteria

Each criterion is testable: **A** = automated (Vitest), **M** = manual check.

| ID | Req | Criterion | Check |
|---|---|---|---|
| AC1 | R1 | Submitting a deck name "Biology" creates the deck and it appears in the deck list. | M |
| AC2 | R1 | Submitting an empty or whitespace-only deck name shows "Deck name is required" and creates nothing. | A + M |
| AC3 | R1 | A deck name of 80 characters (after trimming) is accepted; 81 characters shows "Deck name must be 80 characters or fewer". | A |
| AC4 | R2 | The deck list shows decks newest first; with no decks it shows "No decks yet. Create your first deck." | M |
| AC5 | R3 | Opening a deck shows its name and each card's front, back and box number. | M |
| AC6 | R4 | Adding a valid card shows it in the deck's card list in Box 1. | M |
| AC7 | R4 | Saving a card with an empty front shows "Front is required"; an empty back shows "Back is required". | A |
| AC8 | R4 | A front or back that is whitespace only is rejected as required. | A |
| AC9 | R4 | A front or back of exactly 200 characters is accepted; 201 characters shows "Front must be 200 characters or fewer" or "Back must be 200 characters or fewer". | A |
| AC10 | R5 | In study mode only the front is visible until **Reveal** is clicked; then the back and the **Got it** / **Missed it** buttons appear. | M |
| AC11 | R6 | A card in Box 2 answered "Got it" moves to Box 3. | A |
| AC12 | R6 | A card in Box 5 answered "Got it" stays in Box 5. | A |
| AC13 | R6 | A card in Box 4 answered "Missed it" goes to Box 1. | A |
| AC14 | R6 | After answering and refreshing the deck page, the card shows its new box. | M |
| AC15 | R6 | While an answer is being saved, both answer buttons are disabled; double-clicking changes the box only once. | M |
| AC16 | R6 | If saving fails, an error message and a **Try again** button are shown, and the session does not move to the next card. | M |
| AC17 | R7 | Given cards in boxes 3, 1 and 2, the first card shown is the Box 1 card. | A |
| AC18 | R7 | Cards in the same box are ordered oldest first; cards with the same box and creation time are ordered by id. | A |
| AC19 | R8 | After the last card, the summary shows correct and wrong counts that add up to the number of cards studied. | A + M |
| AC20 | R8 | **Study again** starts a new session ordered by the updated boxes; **Back to deck** returns to the deck page. | M |
| AC21 | R9 | A deck with no cards shows "Add cards to start studying" and offers no study session. | M |
| AC22 | R9 | Visiting a deck URL with an unknown or malformed id shows "Deck not found" with a link to the deck list. | M |
| AC23 | R10 | The footer states that this is a public demo, that all visitors share the same data, and that no personal information should be entered. | M |

## 7. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR1 | Simplicity: source files stay under about 200 lines; code is plain and readable. |
| NFR2 | Responsive: every screen is usable at 360 px wide with no horizontal scrolling; tap targets are at least 44 px. |
| NFR3 | Accessibility: form fields have labels, errors are announced next to their field, and buttons are keyboard reachable. |
| NFR4 | Visual direction: calm study app, warm off-white background, one strong accent colour, a large readable card centred in study mode. |
| NFR5 | Cost: free tiers only (Vercel Hobby, Supabase Free). No AI and no paid APIs. |
| NFR6 | Dependencies: only Next.js, Tailwind, `@supabase/supabase-js` and Vitest (plus their standard tooling). Any other package needs approval. |
| NFR7 | Performance: on the free tiers, pages load and answers save in about 1 second under normal conditions. This is a target, not a tested requirement. |

## 8. Technology stack and architecture

**Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Supabase PostgreSQL, Vitest, deployed on Vercel, npm.

**Architecture: three thin layers**

1. **Pages and components (UI):** Server Components render the deck list, the deck page and the study page. Only the study session and the forms are client components, for reveal, pending and error state.
2. **Server Actions and data access (server only):** `createDeck`, `addCard` and `recordAnswer` are Server Actions. Reading decks and cards happens in Server Components. All database calls go through one small data-access module that creates the Supabase client with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` and is never imported by client code.
3. **Domain logic (pure functions):** Leitner rules, ordering, validation and summary have no I/O and are fully unit-tested (§13).

**Screens**

| Screen | Content |
|---|---|
| Deck list (home) | Create-deck form and a list of decks |
| Deck page | Deck name, add-card form, card list with boxes, **Study** button |
| Study page | One card at a time, Reveal, Got it / Missed it, then the summary |

The browser never talks to Supabase directly.

## 9. Data model

Two tables, defined by SQL migrations in the repo, which are the single source of truth. Run them in order in the Supabase SQL Editor:

1. `supabase/migrations/0001_init.sql`: tables, constraints, index on `cards.deck_id`, RLS enabled with no policies. It replaces the brief's sample SQL and matches it except for the extra trim and not-null checks.
2. `supabase/migrations/0002_service_role_grants.sql`: table privileges for `service_role` only (`select`, `insert` on decks; `select`, `insert`, `update` on cards). Supabase projects with "automatically expose new tables" turned off give API roles no table privileges, so without this even the secret key gets "permission denied". `anon` and `authenticated` get no privileges.

**decks**

| Column | Type | Constraints |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| name | text | not null; `char_length(btrim(name)) between 1 and 80` |
| created_at | timestamptz | not null, default `now()` |

**cards**

| Column | Type | Constraints |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| deck_id | uuid | not null, foreign key to `decks(id)` on delete cascade |
| front | text | not null; `char_length(btrim(front)) between 1 and 200` |
| back | text | not null; `char_length(btrim(back)) between 1 and 200` |
| box | int | not null, default 1; `box between 1 and 5` |
| created_at | timestamptz | not null, default `now()` |

**Relationships:** one deck has many cards. The cascade only matters if a deck is deleted later; the MVP has no delete.

**Row Level Security:** enabled on both tables with **no policies**, so the publishable or anon key can neither read nor write. Only the server, using the secret key, has access.

Application validation trims values before saving, so the stored values are trimmed and the database checks match the application rules exactly.

## 10. Leitner box rules

1. There are exactly five boxes, numbered 1 to 5.
2. Every new card starts in **Box 1**.
3. **Correct ("Got it"):** the box becomes `min(box + 1, 5)`. A card in Box 5 stays in Box 5.
4. **Wrong ("Missed it"):** the box becomes **1**, whatever it was.
5. **Study order:** cards are sorted by box ascending, then `created_at` ascending, then `id` ascending. Lower-numbered boxes are shown first.
6. **One pass per session:** the order is fixed when the session starts. Each card is shown exactly once, and a card answered wrong is not shown again in the same session.
7. **Study again** reloads the deck's cards with their saved boxes and computes a new order.
8. There are no due dates or time-based scheduling.

## 11. Input validation rules

All validation runs on the server in the pure validator functions (§13). Values are trimmed first, then checked. Client-side hints are allowed but never relied on.

| Field | Rule | Error message |
|---|---|---|
| Deck name | required after trim | Deck name is required |
| Deck name | at most 80 characters after trim | Deck name must be 80 characters or fewer |
| Card front | required after trim | Front is required |
| Card front | at most 200 characters after trim | Front must be 200 characters or fewer |
| Card back | required after trim | Back is required |
| Card back | at most 200 characters after trim | Back must be 200 characters or fewer |
| Deck id, card id | must be a well-formed UUID | (Deck not found / generic error) |
| `fromBox` in an answer | integer from 1 to 5 | (generic error) |
| `correct` in an answer | boolean | (generic error) |

Errors are returned per field and shown next to that field. A malformed id never reaches the database. A well-formed id that doesn't exist is treated as "not found".

## 12. Security requirements

| ID | Requirement |
|---|---|
| SEC1 | Secrets are read only from `process.env` (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`). Neither has a `NEXT_PUBLIC_` prefix. |
| SEC2 | `SUPABASE_SECRET_KEY` is used only in server-only code and is never imported into a client component, logged or printed. |
| SEC3 | `.env*` files are git-ignored and never committed. Production values live in Vercel environment variables. |
| SEC4 | RLS is enabled with no policies on both tables, so direct public access to the database is denied. |
| SEC5 | **RLS does not protect the app's own server actions.** Any visitor can call them, and that is how the shared workspace works. Server-side validation (§11) only limits what those actions accept. |
| SEC6 | The client never sends a target box. The server computes it from `fromBox` and `correct`. |
| SEC7 | This is a public demonstration. No personal or sensitive information may be stored, and the UI says so (AC23). |
| SEC8 | No rate limiting or abuse protection in the MVP (see §18, Known limitations). |

## 13. Pure business-logic functions (test seams)

These are the only automated test seams. They do no I/O.

| Function | Contract |
|---|---|
| `nextBox(box, correct)` | Returns the new box under the §10 rules. The input box must be 1 to 5. |
| `orderCardsForStudy(cards)` | Returns a new array sorted by box, then `created_at`, then id. Does not change its input. |
| `validateDeckName(input)` | Returns the trimmed value, or a field error (§11). |
| `validateCard({front, back})` | Returns the trimmed values, or field errors for front and back (§11). |
| `isValidId(value)` | Returns true for a well-formed UUID. |
| `isValidBox(value)` | Returns true for an integer box from 1 to 5 (validates `fromBox`, §11). Added during ticket 03. |
| `summarizeSession(results)` | Returns the counts `{ correct, wrong, total }` from the list of answers. |

Data-access functions (`listDecks`, `getDeck`, `listCards`, `createDeck`, `addCard`, `saveAnswer`) are thin wrappers over Supabase and are checked by hand.

## 14. Answer persistence, retry safeguard and error handling

**Flow:** the client calls `recordAnswer(cardId, correct, fromBox)`, where `fromBox` is the box the card was in when it was shown.

1. The server validates `cardId` (UUID), `correct` (boolean) and `fromBox` (1 to 5).
2. The server computes `toBox = nextBox(fromBox, correct)`.
3. **Compare-and-set update:** the box is set to `toBox` only where the card id matches **and** the box still equals `fromBox`.
4. If one row was updated, the result is success with the new box.
5. If no row was updated, the server reads the card:
   - **Card not found:** error.
   - **Card found but its box is not `fromBox`:** the server returns success with the card's **current** box and does not apply the answer again.

**What this protects against:** a retry after a save that actually succeeded but whose response was lost (a network blip, or a double click that got past the disabled buttons). The box has already moved, so the retry doesn't move it a second time.

**What it does not guarantee:** this is a **lightweight retry safeguard, not a full idempotency guarantee**. A box mismatch can mean either that an earlier attempt of this answer already saved, **or** that another visitor (or another tab) changed the card in the meantime. The server cannot tell the two apart. In the second case **this answer is discarded** and the other change is kept. There are no request ids or answer log in the MVP.

**Edge cases:** a correct answer at Box 5 and a wrong answer at Box 1 leave the box unchanged (`toBox == fromBox`). The update still matches one row and succeeds, and a retry is harmless.

**Error handling in the UI**

- While a save is pending, both answer buttons are disabled.
- On failure (network or database error), the app shows "Couldn't save your answer." with a **Try again** button that resends the same `(cardId, correct, fromBox)`. The session stays on the current card.
- The session only moves to the next card after a successful response.
- Errors when creating a deck or adding a card show a general error above the form, keep what the user typed, and create nothing.
- Database errors are logged on the server without secrets; the client gets a generic message.

## 15. Testing strategy

### 15.1 Principles

- TDD for all pure logic: write a failing test, make it pass, then refactor. Never delete or weaken a test to make it pass.
- Test only external behaviour through the §13 seams, not implementation details.
- Use Vitest. There is no prior test code in the repo; these are the first tests.
- Automated UI, database integration and end-to-end tests are out of scope (§17).

### 15.2 Mandatory automated scenarios (from the assignment brief)

| ID | Scenario | Function | AC |
|---|---|---|---|
| T1 | A card in Box 2 answered correctly moves to Box 3 | `nextBox` | AC11 |
| T2 | A card in Box 5 answered correctly stays in Box 5 | `nextBox` | AC12 |
| T3 | A card in Box 4 answered wrong goes to Box 1 | `nextBox` | AC13 |
| T4 | Given cards in boxes 3, 1, 2, the first card is the Box 1 card | `orderCardsForStudy` | AC17 |
| T5 | A card with an empty front is rejected with "Front is required" | `validateCard` | AC7 |
| T6 | A card with a 201-character back is rejected | `validateCard` | AC9 |

### 15.3 Additional positive, negative and boundary tests

| ID | Type | Scenario | Function | AC |
|---|---|---|---|---|
| T7 | positive | Box 1 answered correctly moves to Box 2 | `nextBox` | AC11 |
| T8 | boundary | Box 1 answered wrong stays in Box 1 | `nextBox` | AC13 |
| T9 | boundary | Box 5 answered wrong goes to Box 1 | `nextBox` | AC13 |
| T10 | positive | Same box: older card first | `orderCardsForStudy` | AC18 |
| T11 | positive | Same box and same `created_at`: ordered by id | `orderCardsForStudy` | AC18 |
| T12 | positive | Does not change the input array; an empty input gives an empty result | `orderCardsForStudy` | AC17 |
| T13 | negative | An empty back is rejected with "Back is required" | `validateCard` | AC7 |
| T14 | negative | A whitespace-only front is rejected with "Front is required" | `validateCard` | AC8 |
| T15 | boundary | A 200-character front and back are accepted | `validateCard` | AC9 |
| T16 | negative | A 201-character front is rejected with "Front must be 200 characters or fewer" | `validateCard` | AC9 |
| T17 | positive | Front and back are trimmed; 200 characters plus surrounding spaces is accepted | `validateCard` | AC9 |
| T18 | negative | Empty and whitespace-only deck names are rejected with "Deck name is required" | `validateDeckName` | AC2 |
| T19 | boundary | An 80-character deck name is accepted | `validateDeckName` | AC3 |
| T20 | boundary | An 81-character deck name is rejected with "Deck name must be 80 characters or fewer" | `validateDeckName` | AC3 |
| T21 | positive | Deck name is returned trimmed | `validateDeckName` | AC1 |
| T22 | positive/negative | `isValidId` accepts a UUID and rejects an empty string and "abc" | `isValidId` | AC22 |
| T23 | positive | A mix of answers gives the right correct, wrong and total counts | `summarizeSession` | AC19 |
| T24 | boundary | No answers give 0, 0, 0 | `summarizeSession` | AC19 |

The minimum to ship is T1 to T6 passing; T7 to T24 are expected, and the brief requires at least 6 passing tests.

### 15.4 Manual smoke and regression tests

Run locally (`npm run dev`) at the end of each ticket, and on the live Vercel URL after each deploy.

| ID | Steps | Expected | AC |
|---|---|---|---|
| S1 | Open the app with an empty database | "No decks yet…" message | AC4 |
| S2 | Create deck "Biology"; then try a blank name | Deck listed newest first; blank shows the required message | AC1, AC2 |
| S3 | Open the deck; add a valid card; try an empty front | Card listed in Box 1; error shown next to the field | AC5, AC6, AC7 |
| S4 | Open an empty deck's study option | "Add cards to start studying" | AC21 |
| S5 | Study: Reveal, Got it, Missed it to the end | Front only until Reveal; summary counts are correct | AC10, AC19 |
| S6 | Refresh the deck page after studying | Boxes reflect the answers | AC14 |
| S7 | Double-click Got it quickly | Box changes once | AC15 |
| S8 | Go offline (devtools) and answer | Error and Try again; stays on the card; works once back online | AC16 |
| S9 | Study again, then Back to deck | New order by updated boxes; deck page shown | AC20 |
| S10 | Visit `/decks/not-a-real-id` | "Deck not found" with a link back | AC22 |
| S11 | Check at 360 px width (devtools) | No horizontal scroll; usable buttons | NFR2 |
| S12 | Check the footer | Public demo / shared data notice | AC23 |
| S13 | `git status` and the GitHub repo | No `.env*` file tracked | SEC3 |
| S14 | Browser devtools Network and page source | No secret key anywhere on the client | SEC2 |

**Regression:** before each merge to `main`, run `npm test`, `npm run lint` and `npm run build`, and repeat S2, S3, S5 and S6.

## 16. Traceability matrix

| Req | Acceptance criteria | Automated tests | Manual tests |
|---|---|---|---|
| R1 | AC1, AC2, AC3 | T18, T19, T20, T21 | S2 |
| R2 | AC4 | none | S1, S2 |
| R3 | AC5 | none | S3 |
| R4 | AC6, AC7, AC8, AC9 | T5, T6, T13 to T17 | S3 |
| R5 | AC10 | none | S5 |
| R6 | AC11 to AC16 | T1, T2, T3, T7, T8, T9 | S6, S7, S8 |
| R7 | AC17, AC18 | T4, T10, T11, T12 | S5, S9 |
| R8 | AC19, AC20 | T23, T24 | S5, S9 |
| R9 | AC21, AC22 | T22 | S4, S10 |
| R10 | AC23 | none | S12 |
| SEC1 to SEC7 | none | none | S13, S14 |
| NFR2 | none | none | S11 |

## 17. Out of scope

- Editing or deleting decks or cards. Deleting a deck with an "Are you sure?" step is a **stretch goal** only.
- Login, accounts, per-user or per-browser workspaces, sharing between users.
- Images, rich text, Markdown, import or export.
- Statistics pages, per-box counts or charts, streaks, reminders, due dates or time-based scheduling.
- Typed answers or automatic answer checking.
- AI features, or any paid or keyed service other than Supabase.
- Automated UI, database integration and end-to-end tests.
- Rate limiting, CAPTCHA or other abuse protection.

## 18. Known limitations

1. **Shared public workspace:** every visitor can see and add to all decks. Anyone with the URL can add content, and the app can't remove it in the MVP.
2. **Server actions are public:** RLS blocks direct database access, but not the app's own actions (SEC5). There is no rate limiting.
3. **Retry safeguard isn't full idempotency:** when a card's box doesn't match `fromBox`, the answer is discarded. This prevents double progression after a lost response, but if another visitor or tab changed the card at the same time, this answer is dropped silently (§14). In that case the session summary still counts the answer.
4. **No undo:** a mis-tapped answer can't be reversed, and a mistaken card can't be edited or deleted.
5. **Supabase free tier pauses** inactive projects. If the live app stops working, restore the project in the Supabase dashboard.

## 19. Requirement discovery decisions and rationale

| # | Decision | Rationale |
|---|---|---|
| D1 | One shared workspace, no authentication | Keeps the model to two tables; an anonymous per-browser id would add complexity without real security. Documented as a demo (R10, SEC7). |
| D2 | Server-only data access, RLS on with no policies, schema in a repo migration with full constraints | Keeps the secret key on the server; the database enforces the same rules as the app. |
| D3 | **No editing or deletion in the MVP** (see below) | Owner's decision, overriding the original recommendation. |
| D4 | A session is one pass, ordered by box, then `created_at`, then id | Meets "lower boxes first" with one deterministic, testable function; no scheduling. |
| D5 | Self-grading: Reveal, then Got it / Missed it | Avoids fuzzy matching of typed answers; standard flashcard behaviour. |
| D6 | Save each answer immediately; the server computes the box; compare-and-set retry safeguard; pending and error states | Progress survives closing the tab; the client can't set any box; retries don't double-apply. |
| D7 | Trimmed validation: deck name 1 to 80, front and back 1 to 200; ids validated; same rules in the database | 80 matches the assignment brief's sample SQL; one rule set in two places. |
| D8 | Vitest TDD on pure logic; manual smoke and regression tests for everything else | Domain rules live in the pure functions; mocking the database or adding E2E tests would use too much of a two-hour budget. |
| D9 | Button labels "Got it" / "Missed it" | Matches the brief's ticket 4 direction; code and tests use `correct` / `wrong`. |

### D3: disagreement with including deletion

During discovery, the recommendation was to include **deleting decks and cards** in the MVP (with editing excluded), because delete is cheap and lets users fix mistakes. **The product owner disagreed and removed deletion from the MVP.** Their reasons:

- Deletion brings confirmation dialogs, destructive operations, extra error handling and extra tests, all of which cost time in a two-hour build.
- With a **shared workspace and no authentication**, any visitor could delete another visitor's data. Without ownership, a delete button is a data-loss risk, not a convenience.
- Core functionality, test coverage and a successful deployment come first. Deletion stays a stretch goal after the mandatory requirements are done.

## 20. Definition of Done

The MVP is done when all of the following are true:

1. R1 to R10 are implemented and AC1 to AC23 pass (automated or manual, as marked).
2. `npm test` passes with at least T1 to T6 (target T1 to T24), and no test has been deleted or weakened.
3. `npm run lint` and `npm run build` succeed.
4. Both migrations (0001, 0002) have been applied in Supabase: both tables exist with their constraints, RLS is enabled with no policies, and only `service_role` has table privileges.
5. The app is deployed on Vercel with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set as environment variables. On the live URL a visitor can create a deck, add cards and study (S2, S3, S5, S6 pass in production).
6. The public GitHub repo contains the PRD and the tickets folder, has at least 6 commits with clear messages, used branches for tickets, and has **no `.env*` files or secrets** in its history.
7. Manual smoke tests S1 to S14 pass on the live deployment.
8. The README states that this is a public demo with shared data, and lists how to run, test and deploy.
