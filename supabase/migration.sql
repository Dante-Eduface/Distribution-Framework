-- Eduface Distribution Framework — database schema
-- Plak dit in de Supabase SQL Editor en klik Run.

-- Categorieën (A t/m M, 13 stuks)
create table categories (
  id           text primary key,          -- 'A', 'B', 'C', etc.
  label        text not null,
  color        text not null,             -- hex kleur
  position     integer not null,
  budget       numeric default 0,         -- handmatig budget per maand
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- Subcategorieën (items binnen een categorie)
create table items (
  id               uuid primary key default gen_random_uuid(),
  category_id      text references categories(id) on delete cascade,
  name             text not null,
  description      text default '',
  current_approach text default '',
  position         integer not null,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- Taken (binnen een subcategorie)
create table tasks (
  id          uuid primary key default gen_random_uuid(),
  item_id     uuid references items(id) on delete cascade,
  text        text not null,
  status      text default 'open'
              check (status in ('eenmalig','wekelijks','maandelijks','open','overleggen','klaar')),
  owner       text check (owner in ('jeroen','dante','samen') or owner is null),
  position    integer not null,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Tools & software per categorie
create table tools (
  id          uuid primary key default gen_random_uuid(),
  category_id text references categories(id) on delete cascade,
  name        text not null,
  description text default '',
  price       numeric default 0,
  note        text default '',
  selected    boolean default false,
  position    integer not null
);

-- Real-time inschakelen voor alle tabellen
alter publication supabase_realtime add table categories;
alter publication supabase_realtime add table items;
alter publication supabase_realtime add table tasks;
alter publication supabase_realtime add table tools;

-- Row Level Security: alles leesbaar en schrijfbaar voor iedereen met de anon key
-- (dit is een interne tool, geen publieke app)
alter table categories enable row level security;
alter table items enable row level security;
alter table tasks enable row level security;
alter table tools enable row level security;

create policy "public access" on categories for all using (true) with check (true);
create policy "public access" on items for all using (true) with check (true);
create policy "public access" on tasks for all using (true) with check (true);
create policy "public access" on tools for all using (true) with check (true);
