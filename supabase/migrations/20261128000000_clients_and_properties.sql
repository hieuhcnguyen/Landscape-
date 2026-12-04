-- Phase 2: clients and properties (SPEC section 4).
-- Safe to run more than once: "if not exists" skips anything already created.

-- ─── clients ──────────────────────────────────────────────────────────────
create table if not exists public.clients (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (length(trim(name)) > 0),
  phone       text,
  email       text,
  notes       text,
  active      boolean not null default true
);

-- ─── properties ───────────────────────────────────────────────────────────
-- One client can have many properties (addresses).
create table if not exists public.properties (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  -- "on delete cascade": if Leo deletes a client, their properties go too.
  client_id   uuid not null references public.clients (id) on delete cascade,
  address     text not null check (length(trim(address)) > 0),
  notes       text  -- gate code, dog, "don't mow near the flower bed", etc.
);

-- Makes "get all properties for this client" fast.
create index if not exists properties_client_id_idx on public.properties (client_id);

-- ─── Security: Row Level Security (RLS) ───────────────────────────────────
-- With RLS on, a table returns NOTHING unless a policy allows it.
-- Logged-in users get the "authenticated" role; visitors get "anon".
-- We only write policies for "authenticated", so logged-out visitors get nothing.
-- (There is no public sign-up, so "logged in" means Dad or Leo.)

alter table public.clients    enable row level security;
alter table public.properties enable row level security;

drop policy if exists "Logged-in users can do everything with clients" on public.clients;
create policy "Logged-in users can do everything with clients"
  on public.clients
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Logged-in users can do everything with properties" on public.properties;
create policy "Logged-in users can do everything with properties"
  on public.properties
  for all
  to authenticated
  using (true)
  with check (true);

-- Let logged-in users reach these tables through the Supabase API.
-- (Newer Supabase projects don't always grant this automatically.)
grant select, insert, update, delete on public.clients    to authenticated;
grant select, insert, update, delete on public.properties to authenticated;
