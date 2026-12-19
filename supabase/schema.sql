-- Apna Gharana — Supabase schema
-- Run in Supabase SQL Editor once the project is created.
-- NOTE (Supabase policy from 30 Oct 2026): new public tables are NOT
-- auto-exposed to the Data API, so explicit GRANTs below are required.

create table if not exists public.properties (
  id          text primary key,
  slug        text unique,
  title       text not null,
  purpose     text not null check (purpose in ('sale','rent')),
  type        text not null,
  city        text not null,
  area        text not null,
  address     text default '',
  price       bigint not null,
  area_marla  numeric not null default 0,
  beds        int not null default 0,
  baths       int not null default 0,
  kitchens    int not null default 0,
  floors      int not null default 0,
  parking     int not null default 0,
  furnished   boolean not null default false,
  verified    boolean not null default false,
  featured    boolean not null default false,
  status      text not null default 'available' check (status in ('available','sold','draft')),
  images      text[] not null default '{}',
  video_url   text default '',
  features    text[] not null default '{}',
  nearby      text[] not null default '{}',
  description text default '',
  created_at  date not null default current_date
);

create table if not exists public.inquiries (
  id          bigint generated always as identity primary key,
  property_id text references public.properties(id) on delete set null,
  name        text not null,
  phone       text not null,
  message     text default '',
  created_at  timestamptz not null default now()
);

alter table public.properties enable row level security;
alter table public.inquiries  enable row level security;

-- Public can read available listings; only signed-in admin can write.
create policy "public read available" on public.properties
  for select to anon, authenticated using (status = 'available');
create policy "admin full access" on public.properties
  for all to authenticated using (true) with check (true);

-- Anyone may submit an inquiry; only admin can read them.
create policy "public insert inquiry" on public.inquiries
  for insert to anon, authenticated with check (true);
create policy "admin read inquiries" on public.inquiries
  for select to authenticated using (true);

grant select on public.properties to anon;
grant select, insert, update, delete on public.properties to authenticated, service_role;
grant insert on public.inquiries to anon;
grant select, insert, update, delete on public.inquiries to authenticated, service_role;
grant usage, select on sequence public.inquiries_id_seq to anon, authenticated, service_role;
