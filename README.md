# StudySprint

A small flashcard app: create decks, add cards (question on the front, answer on the back) and study them with Leitner boxes.

**Live demo:** https://study-sprint-steel-rho.vercel.app/

> **Public demo, shared workspace.** There is no login. Every visitor sees and changes the same decks and cards. Do not enter any personal or sensitive information.

## Stack

Next.js (App Router, TypeScript), Tailwind CSS, Supabase PostgreSQL, Vitest. Deployed on Vercel. Package manager: npm. No AI or paid APIs.

## Project documents

- Product requirements: [`docs/PRD.md`](docs/PRD.md)
- Tickets: [`docs/tickets/`](docs/tickets/)
- Project rules for coding agents: [`CLAUDE.md`](CLAUDE.md)

## Local setup

Requirements: Node.js (LTS), npm, and a free Supabase project.

1. Install dependencies:

   ```
   npm install
   ```

2. Create the database. In Supabase, open **SQL Editor** and run these files once, in order:

   1. `supabase/migrations/0001_init.sql`: tables, constraints, Row Level Security (no policies)
   2. `supabase/migrations/0002_service_role_grants.sql`: table privileges for the server role only

3. Create `.env.local` in the project root with these two variables (values from **Supabase → Project Settings → API Keys**):

   ```
   SUPABASE_URL=<your project URL>
   SUPABASE_SECRET_KEY=<your secret key, starts with sb_secret_>
   ```

   - Both are server-only. Do **not** add a `NEXT_PUBLIC_` prefix.
   - `.env.local` is git-ignored. Never commit it, paste it, or screenshot it.

4. Start the app at http://localhost:3000:

   ```
   npm run dev
   ```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the Vitest unit tests |
| `npm run lint` | Run ESLint |
| `npm run build` | Production build |

## Deployment

The app is deployed on Vercel from the `main` branch of this GitHub repository. Every push to `main` deploys automatically, and other branches get preview URLs.

To set up your own deployment:

1. Import the repository in Vercel (the framework preset is Next.js).
2. Under **Settings → Environment Variables**, add `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
3. Deploy. After changing environment variables, redeploy, because existing deployments don't pick them up.

## Security

- The Supabase secret key is read only from `process.env`, in server-only code, and never reaches the browser.
- Row Level Security is enabled with no policies, and only the server role has table privileges, so the database can't be reached directly from the browser.
- RLS does not restrict the app's own server actions. Any visitor can use them, which is how the shared workspace works.

## Known limitations

1. **Shared public workspace:** every visitor can see and add to all decks, and there is no way to remove content in the MVP.
2. **Server actions are public:** RLS blocks direct database access, but not the app's own actions. There is no rate limiting.
3. **The retry safeguard is not full idempotency:** an answer is saved only if the card's box hasn't changed since it was shown. This prevents double progression when a lost response is retried, but if another visitor or tab changed the same card at the same time, the answer is dropped.
4. **No undo, edit or delete:** a mis-tapped answer can't be reversed, and decks and cards can't be edited or deleted.
5. **Supabase free tier pauses inactive projects:** if the live app stops working, restore the project in the Supabase dashboard.
