-- StudySprint: table privileges for the server (PRD §9, SEC4)
-- Run once in the Supabase SQL Editor, after 0001_init.sql.
--
-- Projects with "automatically expose new tables" turned off grant no
-- table privileges to the API roles, so even the secret key (service_role)
-- gets "permission denied". Grant only what the app needs, only to
-- service_role. anon and authenticated stay without access (plus RLS).

grant usage on schema public to service_role;

grant select, insert on table public.decks to service_role;
grant select, insert, update on table public.cards to service_role;
