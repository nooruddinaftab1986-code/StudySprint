# 05: Vercel deployment and final verification

Status: ready-for-agent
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

- [ ] S1 to S14 pass on the live Vercel URL.
- [ ] A visitor can create a deck, add cards and study, and boxes persist after a refresh.
- [ ] `git status` is clean and up to date with `origin/main`; the repo has 6 or more commits.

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
