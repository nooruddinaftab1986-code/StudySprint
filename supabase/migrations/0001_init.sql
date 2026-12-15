-- StudySprint: initial schema (PRD §9)
-- Run once in the Supabase SQL Editor.

-- Decks ---------------------------------------------------------------
create table public.decks (
  id         uuid        primary key default gen_random_uuid(),
  name       text        not null,
  created_at timestamptz not null default now(),
  constraint decks_name_length check (char_length(btrim(name)) between 1 and 80)
);

-- Cards ---------------------------------------------------------------
create table public.cards (
  id         uuid        primary key default gen_random_uuid(),
  deck_id    uuid        not null references public.decks (id) on delete cascade,
  front      text        not null,
  back       text        not null,
  box        int         not null default 1,
  created_at timestamptz not null default now(),
  constraint cards_front_length check (char_length(btrim(front)) between 1 and 200),
  constraint cards_back_length  check (char_length(btrim(back))  between 1 and 200),
  constraint cards_box_range    check (box between 1 and 5)
);

-- Speeds up loading a deck's cards (deck page and study mode).
create index cards_deck_id_idx on public.cards (deck_id);

-- Row Level Security ----------------------------------------------------
-- Enabled with NO policies: the browser (anon/publishable key) can neither
-- read nor write. Only server code using SUPABASE_SECRET_KEY has access.
alter table public.decks enable row level security;
alter table public.cards enable row level security;
