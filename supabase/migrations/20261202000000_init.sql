-- ════════════════════════════════════════════════════════════════════════════
--  Nexora Internationals — initial schema
--  Tables:  projects · project_images · contact_submissions
--  Storage: project-images bucket (optional — site images are currently served from /public)
--  Run in the Supabase SQL Editor, or with the Supabase CLI:  supabase db push
-- ════════════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ── Enums ───────────────────────────────────────────────────────────────────
do $$ begin
  create type public.project_kind as enum ('client', 'github');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.project_theme as enum ('navy', 'red', 'blue', 'white');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.project_priority as enum ('high', 'medium');
exception when duplicate_object then null; end $$;

-- ── updated_at helper ───────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ── projects ────────────────────────────────────────────────────────────────
create table if not exists public.projects (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind             public.project_kind not null,
  title            text not null check (char_length(title) between 2 and 200),
  category         text not null,
  priority         public.project_priority not null default 'medium',
  summary          text not null,
  description      text not null,
  features         text[] not null default '{}',
  pipeline         text[] not null default '{}',   -- GitHub: pipeline steps · Client: key pages designed
  tech             text[] not null default '{}',   -- GitHub: technologies · Client: skills & design tools
  repo_url         text check (repo_url is null or repo_url ~ '^https://'),
  source_url       text check (source_url is null or source_url ~ '^https://'),
  live_url         text check (live_url is null or live_url ~ '^https://'),
  visual           text,                            -- SVG illustration key for GitHub projects
  theme            public.project_theme not null default 'navy',
  client_name      text,
  location         text,
  home_order       integer not null default 0,     -- homepage deck order (client 1-4, then GitHub)
  portfolio_order  integer not null default 0,     -- Projects page order (client / GitHub interleaved)
  is_published     boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint github_projects_need_repo check (kind <> 'github' or repo_url is not null)
);

create index if not exists projects_home_order_idx      on public.projects (home_order)      where is_published;
create index if not exists projects_portfolio_order_idx on public.projects (portfolio_order) where is_published;
create index if not exists projects_kind_idx            on public.projects (kind);

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ── project_images (many per project) ───────────────────────────────────────
create table if not exists public.project_images (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects (id) on delete cascade,
  src           text not null,        -- public URL: "/Nexora-Portfolio%20Projects/…" or a Storage public URL
  storage_path  text,                 -- set only when the file lives in the project-images bucket
  alt           text not null,
  label         text not null,
  width         integer not null check (width > 0),
  height        integer not null check (height > 0),
  sort_order    integer not null default 0,
  is_cover      boolean not null default false,
  created_at    timestamptz not null default now(),
  unique (project_id, src)
);

create index if not exists project_images_project_sort_idx on public.project_images (project_id, sort_order);
-- at most one cover image per project
create unique index if not exists project_images_one_cover_idx on public.project_images (project_id) where is_cover;

-- ── contact_submissions (written by the server only) ─────────────────────────
create table if not exists public.contact_submissions (
  id          uuid primary key default gen_random_uuid(),
  full_name   text not null check (char_length(full_name) between 1 and 100),
  email       text not null check (char_length(email) between 3 and 150),
  phone       text check (phone is null or char_length(phone) <= 30),
  service     text,
  message     text not null check (char_length(message) <= 3000),
  payload     jsonb not null default '{}'::jsonb,
  source      text,
  user_agent  text,
  status      text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at  timestamptz not null default now()
);

create index if not exists contact_submissions_created_idx on public.contact_submissions (created_at desc);
create index if not exists contact_submissions_status_idx  on public.contact_submissions (status);

-- ════════════════════════════════════════════════════════════════════════════
--  Row Level Security
--  • Visitors (anon / authenticated) can READ published projects and their images.
--  • Nobody can write through the public API. Writes happen in the Supabase dashboard
--    or from server code with the service-role/secret key (which bypasses RLS).
--  • contact_submissions is not readable or writable by anon/authenticated at all.
-- ════════════════════════════════════════════════════════════════════════════
alter table public.projects            enable row level security;
alter table public.project_images      enable row level security;
alter table public.contact_submissions enable row level security;

drop policy if exists "Published projects are public" on public.projects;
create policy "Published projects are public"
  on public.projects for select
  to anon, authenticated
  using (is_published);

drop policy if exists "Images of published projects are public" on public.project_images;
create policy "Images of published projects are public"
  on public.project_images for select
  to anon, authenticated
  using (exists (select 1 from public.projects p where p.id = project_id and p.is_published));

-- No policies on contact_submissions → anon/authenticated are denied; only the service role can access it.
revoke all on public.contact_submissions from anon, authenticated;

-- ════════════════════════════════════════════════════════════════════════════
--  Storage (optional)
--  The 54 client images are already served by Vercel's CDN from /public, so they are NOT
--  duplicated here. This bucket is ready for future uploads (new projects / images added
--  from the dashboard). Public read; uploads only via the dashboard or the service role.
-- ════════════════════════════════════════════════════════════════════════════
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 15728640, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

drop policy if exists "Public read for project images" on storage.objects;
create policy "Public read for project images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'project-images');
-- No insert/update/delete policies: only the dashboard and the service role can change files.
