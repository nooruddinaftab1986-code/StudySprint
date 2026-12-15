# StudySprint

A flashcard application supporting study decks, flashcards and study mode with Leitner boxes.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Vitest
- Vercel
- Package manager: npm
- No AI integration or paid APIs

## Commands

- `npm run dev`
- `npm test`
- `npm run lint`
- `npm run build`

## Development Rules

- Work on one ticket at a time.
- Show an implementation plan and wait for approval before coding.
- Write tests first for all logic using TDD.
- Never delete or weaken a test to make it pass.
- Read secrets only from `process.env`.
- Never print or commit `.env` files.
- `SUPABASE_SECRET_KEY` must only be used in server-side code.
- Validate all inputs on the server.
- Card front and back are required and must not exceed 200 characters.
- Ask for approval before installing any new npm package.
- Keep files under approximately 200 lines.
- Prefer simple, readable and maintainable code.

## Agent skills

### Issue tracker

Local markdown: PRD at `docs/PRD.md`, one file per ticket in `docs/tickets/`. No GitHub Issues. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
