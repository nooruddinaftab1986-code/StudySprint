# 01: Project setup and deck management

Status: done
Blocked by: None (can start immediately)
Spec: docs/PRD.md (§5 R1, R2, R10; §8; §9; §11; §12; §13)

## Objective

Create a working, deployable Next.js app where a visitor can create a deck and see the list of decks, saved in Supabase through server-only code. This is the tracer bullet through every layer: UI, server action, data access, database and tests.

## Scope

**In scope**
- Set up the Next.js App Router project with TypeScript, Tailwind, ESLint and Vitest, all using npm. `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work.
- A server-only Supabase data-access module that reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env` and is never imported by client code.
- The full database migration (`supabase/migrations/0001_init.sql`): both the `decks` and `cards` tables, every constraint from PRD §9, and RLS enabled with no policies. The `cards` table is created now so later tickets don't need another migration.
- Deck list (home) screen: a create-deck form and the list of decks, newest first, with an empty state. Each deck links to its deck page; the deck page itself is built in ticket 02.
- A `createDeck` server action that validates with `validateDeckName`, inserts the deck and shows field errors or a general error.
- Layout footer with the public-demo notice (AC23).

**Out of scope:** the deck page contents, cards, study mode, visual polish (ticket 04), deployment (ticket 05).

## Related requirements and acceptance criteria

- Requirements: R1, R2, R10; SEC1 to SEC4, SEC7; NFR1, NFR6
- Acceptance criteria: AC1, AC2, AC3, AC4, AC23

## Dependencies

- **Blocked by:** none.
- **Needs approval to install:** `next`, `react`, `react-dom`, `typescript`, `tailwindcss` (plus its PostCSS setup), `eslint` with `eslint-config-next`, `@supabase/supabase-js`, `vitest`. These are all listed in PRD NFR6.
- **Manual steps for the user, not the agent:**
  - Create the Supabase project.
  - Run the migration SQL in the Supabase SQL Editor.
  - Create `.env.local` with `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
  - The agent must never read, print or create real secret values.

## Implementation requirements

1. `validateDeckName(input)` is a pure function: trim the value, then check that it is 1 to 80 characters. The errors are "Deck name is required" and "Deck name must be 80 characters or fewer".
2. The data-access module is server-only, so importing it from a client component fails the build. It exposes `listDecks()` (newest first) and `createDeck(name)`.
3. The server action validates again on the server even if the client already checked, saves the trimmed name, and refreshes the deck list (revalidate).
4. A database error returns a generic message. Nothing secret is logged.
5. The migration matches PRD §9 exactly:
   - trimmed-length checks: name 1 to 80, front and back 1 to 200
   - box 1 to 5, default 1
   - `not null` on required columns
   - a foreign key from cards to decks, with on delete cascade
   - RLS enabled on both tables
6. Write the tests first (TDD) for all logic. Keep files under about 200 lines.

## Automated test requirements

| Test | Scenario |
|---|---|
| T18 | Empty and whitespace-only deck names are rejected with "Deck name is required" |
| T19 | An 80-character name is accepted |
| T20 | An 81-character name is rejected with "Deck name must be 80 characters or fewer" |
| T21 | The name is returned trimmed |

## Manual verification

- S1: with an empty database, the "No decks yet. Create your first deck." message is shown.
- S2: create "Biology"; it appears first in the list. A blank name shows the required error and creates nothing.
- S12: the footer shows the public-demo and shared-data notice.
- S13: `git status` does not list `.env.local`.
- Check the Supabase table editor: the new row exists and its name is trimmed.

## Definition of Done

- [x] AC1, AC2, AC3, AC4 and AC23 pass.
- [x] T18 to T21 pass; `npm test`, `npm run lint` and `npm run build` succeed.
- [x] The migrations (0001 init, 0002 service_role grants) are committed and applied in Supabase; RLS is on for both tables.
- [x] No secrets or `.env*` files are tracked; the secret key is only used in server-only code.
- [x] The branch is merged into `main`.

## Git

- Branch: `ticket-1`
- Commit: `feat: project setup, create and list decks`

## Comments

**Closed 2026-12-15.** All Definition of Done items met.

- Automated: T18 to T21 plus one extra trim-boundary test (7 tests) pass; `tsc`, `npm run lint` and `npm run build` succeed.
- Manual, against the live Supabase database: S1 empty state; S2 "Biology" created (submitted with surrounding spaces, stored trimmed), listed, and still present after a reload and a server restart; blank name shows "Deck name is required" and an 81-character name shows "Deck name must be 80 characters or fewer", with no rows created; S12 footer notice; S13 `.env.local` ignored.
- Deviation: added `0002_service_role_grants.sql` because the Supabase project does not auto-grant table privileges to API roles ("permission denied for table decks"). PRD §9 updated.
- Package note: the Next.js 16.5 scaffold uses `@tailwindcss/turbopack` (approved) instead of a PostCSS setup; `server-only` added (approved).
