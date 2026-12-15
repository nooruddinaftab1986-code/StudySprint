# 05: Vercel deployment and final verification

Status: done
Blocked by: 01
Spec: docs/PRD.md (§12 SEC1 to SEC3, SEC7; §15.4; §18; §20)

## Objective

Deploy StudySprint to Vercel as soon as ticket 01 works, so that every later push to `main` redeploys automatically, and document how to run and deploy the app.

## Scope

**In scope**
- `README.md` covering:
  - what the app is, with a **public demo / shared workspace / no personal data** notice
  - the stack
  - local setup: `npm install`, applying the migration in Supabase, and creating `.env.local` with the two variable **names** only
  - commands: `dev`, `test`, `lint`, `build`
  - deployment steps
  - known limitations (copied from PRD §18)
- Production deploy on Vercel from the GitHub repo, with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set as Vercel environment variables.
- Checking that production connects to Supabase, and a production smoke test.

**Out of scope:** custom domains, CI pipelines (a GitHub Action is a stretch goal), analytics.

## Related requirements and acceptance criteria

- Requirements: R10 (README part), SEC1 to SEC3, SEC7; PRD §20 Definition of Done items 5 to 8
- Acceptance criteria: AC1, AC4 and AC23 on production; the rest are re-verified in the final regression below.

## Dependencies

- **Blocked by:** 01 only.
- **Manual steps for the user:**
  - Push the repo to a public GitHub repo on branch `main`.
  - Import it in Vercel.
  - Enter the environment variable values in the Vercel dashboard. The agent never handles real secret values.
  - Redeploy after any change to environment variables.

## Implementation requirements

1. The README contains no real URLs, keys or passwords, only placeholders.
2. Before deploying, confirm that `npm run build` passes locally and that no `.env*` file is tracked (`git ls-files`).
3. The only environment variables are `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, with no `NEXT_PUBLIC_` versions.

## Automated test requirements

- No new tests. `npm test` must pass before deploying.

## Manual verification (first deploy, after ticket 01)

- The production URL loads; S1, S2 and S12 pass on production.
- The new deck appears in the Supabase table editor.
- S13: the GitHub repo has no `.env*` files or keys anywhere in its history.
- S14: browser devtools (page source, JS bundles, network) show no secret key.

## Final production regression (after tickets 02, 03 and 04 are merged)

This doesn't block closing this ticket. It's the release check from PRD §20.

Run on 2026-12-15 against https://study-sprint-steel-rho.vercel.app/ after tickets 02, 03 and 04 were merged (commit a2d0735). Forms were submitted without JavaScript and `recordAnswer` was called over HTTP exactly as the browser does.

- [x] S1: verified locally in ticket 01 (production already had decks, so the empty list can't be shown there).
- [x] S2: blank name shows "Deck name is required"; an 81-character name shows "Deck name must be 80 characters or fewer"; neither creates a deck. "  Chemistry  " is created trimmed and listed first.
- [x] S3: empty front, whitespace back, 201-character back, and 201-character front with empty back each show the right field errors and create nothing; three valid cards are added in Box 1 (padding trimmed).
- [x] S4 / AC21: the empty deck shows "Add cards to start studying" with no Study button; its study page shows the same message.
- [x] S5 (server side) / AC10: the first render shows "Card 1 of 3", the question only (the answer is not in the markup) and Reveal, with no answer buttons. Answers move cards 1→2, 1→2→3, and a miss keeps Box 1.
- [x] S6: the deck page shows the saved boxes (2, 3, 1).
- [x] S7 (server side): sending the same answer twice moves the card only once (retry safeguard).
- [x] S9 (server side): the next session is ordered Box 1, 2, 3.
- [x] S10: a malformed id and an unknown UUID show "Deck not found".
- [x] S11: home, deck and study pages at a true 360 px width (headless Edge, iframe) have no horizontal scrolling.
- [x] S12: the public-demo footer is shown.
- [x] S13: no `.env*` file and no key pattern anywhere in git history; `.env.local` is ignored.
- [x] S14: the HTML, JS and CSS of three live pages (about 1.8 MB) contain no secret key, no `SUPABASE_SECRET_KEY` and no Supabase URL.
- [x] A visitor can create a deck, add cards and study, and boxes persist after a refresh.
- [x] `git status` is clean and up to date with `origin/main`; the repo has 6 or more commits.

**Needs a person with a browser (not automatable here without a new package):**
- [ ] S5 click-through: Reveal flips the card, Got it / Missed it advance, and the summary shows the counts.
- [ ] S7 in the UI: a fast double-click on Got it changes the box once.
- [ ] S8: go offline in devtools, answer, see "Couldn't save your answer." and Try again, then go back online and retry.
- [ ] S9 in the UI: Study again and Back to deck.
- [ ] Keyboard-only run (ticket 04).

## Definition of Done

- [x] The live Vercel URL works for creating and listing decks.
- [x] The environment variables are set in Vercel only; no secrets are in the repo or the client bundle.
- [x] `README.md` is committed with setup steps, the public-demo notice and known limitations.
- [x] Pushing to `main` triggers an automatic redeploy.

## Git

- Branch: `ticket-5`
- Commit: `docs: README and Vercel deployment`

## Comments

**Deployment verified 2026-12-15** (after ticket 01). Live URL: https://study-sprint-steel-rho.vercel.app/

- The live URL returns 200 from Vercel and lists decks read from Supabase ("Biology" and "test"); the public-demo footer is shown (S1, S2 list, S12).
- GitHub reports a successful "Vercel" commit status on `main`, so the Git integration auto-deploys pushes to `main`.
- S14: the page HTML and all JS chunks contain no secret key, no `SUPABASE_SECRET_KEY` and no Supabase URL.
- S13: no `.env*` file and no Supabase key pattern anywhere in git history.
- Vercel environment variables were set by the user in the dashboard; their presence is inferred from the working database connection (not inspected directly).
- `README.md` added with the live URL, setup, environment variable names, migrations, commands, deployment and known limitations.
- **Pending:** the final production regression above, after tickets 02, 03 and 04 are merged. Status stays open until then.
