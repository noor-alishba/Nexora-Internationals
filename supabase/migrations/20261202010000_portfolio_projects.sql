-- ════════════════════════════════════════════════════════════════════════════
--  Portfolio-only projects
--  • show_on_home: false for projects that appear ONLY on the Projects page
--    (the homepage deck stays at its 11 projects).
--  • service / source_folder: kind of design work and the /public folder of the images.
--  • width / height become optional (only used as a placeholder ratio in the image viewer).
--  Run after 20261202000000_init.sql.
-- ════════════════════════════════════════════════════════════════════════════
alter table public.projects add column if not exists show_on_home  boolean not null default true;
alter table public.projects add column if not exists service       text;
alter table public.projects add column if not exists source_folder text;

create index if not exists projects_show_on_home_idx on public.projects (home_order) where is_published and show_on_home;

alter table public.project_images alter column width  drop not null;
alter table public.project_images alter column height drop not null;
