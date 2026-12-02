# Supabase setup — Nexora Internationals

> Status: the schema, seed data and integration code are ready. **No Supabase project is connected
> yet** — that needs your Supabase account and keys. Until the variables below are set, the website
> runs entirely from `data/projects.ts` (nothing breaks).

## What the database is used for

| Feature | Needs a database? | Table |
|---|---|---|
| Portfolio projects (titles, descriptions, categories, kind, ordering) | Optional — lets you edit projects in the Supabase dashboard without a code change | `projects` |
| Multiple images per project | Optional — with `projects` | `project_images` |
| Contact-form enquiries | **Recommended** — a permanent record even if email delivery fails | `contact_submissions` |

Nothing else on the site (services, FAQs, pages) needs a database.

### Tables

- **projects** — one row per project. `kind` = `client` | `github`. `show_on_home` decides whether it is in the
  homepage deck (only the 11 original deck projects); `home_order` orders the deck and `portfolio_order` the
  Projects page (GitHub projects spread through the client work). `service` is the kind of design work
  (UI/UX, packaging, logo…). `is_published` hides a project without deleting it.
- **project_images** — many rows per project (`project_id` → `projects.id`, `on delete cascade`), with
  `sort_order`, `width`/`height`, `alt`, `label`, and at most one `is_cover` per project.
- **contact_submissions** — every enquiry plus its full `payload` (jsonb) and a `status`
  (`new` / `read` / `replied` / `archived`) you can update from the dashboard.

### Security (Row Level Security is ON for all tables)

- Visitors can **read** published projects and their images — nothing else.
- Nobody can write through the public API. Changes are made in the Supabase dashboard, or by the server
  with the secret/service-role key.
- `contact_submissions` is **not** readable or writable with the public key at all; only the server
  (route `app/api/contact/route.ts`) inserts into it, using `SUPABASE_SERVICE_ROLE_KEY`.
- The secret/service-role key is only read in server code (`lib/supabase/rest.ts`) and must never be
  prefixed with `NEXT_PUBLIC_` or committed.

### Storage

The client project images are already in `public/` and served by Vercel's CDN with automatic
image optimisation, so they are **not** copied to Supabase Storage (no duplication). The migration
creates an optional public-read bucket `project-images` for future uploads; to use it, upload a file
in the dashboard and put its public URL in `project_images.src` (and the path in `storage_path`).
If you use Storage images, add your Supabase host to `images.remotePatterns` in `next.config.mjs`:

```js
images: { remotePatterns: [{ protocol: "https", hostname: "your-project-ref.supabase.co", pathname: "/storage/v1/object/public/**" }] }
```

## Step-by-step

1. Create a project at <https://supabase.com/dashboard> → **New project** (pick a region close to your
   visitors; save the database password somewhere safe).
2. **SQL Editor → New query** → paste all of `supabase/migrations/20261202000000_init.sql` → **Run**.
3. **SQL Editor → New query** → paste all of `supabase/migrations/20261202010000_portfolio_projects.sql` → **Run**.
4. **SQL Editor → New query** → paste all of `supabase/seed.sql` → **Run**.
   This inserts 32 projects (25 client design projects + 7 GitHub projects) and 214 images.
   It is safe to run again (it upserts).
5. Check **Table Editor → projects**: 32 rows, of which 11 have `show_on_home = true` (the homepage deck).
   **project_images**: 214 rows.
6. **Project Settings → API**, copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Publishable key (or legacy `anon` key) → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Secret key (or legacy `service_role` key) → `SUPABASE_SERVICE_ROLE_KEY` (**server only**)
7. Put them in `.env.local` for local testing and in **Vercel → Settings → Environment Variables** for
   production, then redeploy.

Using the Supabase CLI instead: `supabase link --project-ref <ref>` then `supabase db push`
(applies `supabase/migrations`), and run `supabase/seed.sql` in the SQL editor.

## Verifying the connection

- Run `npm run dev`. If the projects come from Supabase there is no warning in the terminal; if Supabase
  is unreachable you'll see `[projects] Supabase unavailable, using static data: …` and the site falls
  back to `data/projects.ts`.
- Quick test: in Table Editor change one project's `summary`, wait up to an hour (pages revalidate
  hourly) or redeploy, and the site shows the new text.
- Send a test message through the contact form → a new row appears in `contact_submissions`.

## How the code is organised

| File | Purpose |
|---|---|
| `supabase/migrations/20261202000000_init.sql` | Tables, indexes, RLS policies, storage bucket |
| `supabase/seed.sql` | Generated from `data/projects.ts` |
| `lib/supabase/config.ts` | Reads env vars; `isSupabaseConfigured()` |
| `lib/supabase/rest.ts` | Dependency-free REST helpers (select with ISR caching, server-only insert) |
| `lib/supabase/types.ts` | Row types matching the schema |
| `lib/projects-source.ts` | Supabase first, static data as fallback; home / portfolio ordering |
| `app/api/contact/route.ts` | Stores enquiries in `contact_submissions` when the service key is set |

Adding a project later: insert a row in `projects` (set `home_order` / `portfolio_order`) and its rows in
`project_images`. To also keep the static fallback in sync, add it to `data/projects.ts`.
