/**
 * Where project data comes from.
 *
 * • Supabase configured (NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY) and the
 *   `projects` table has published rows → read from Supabase (cached, revalidated hourly).
 * • Otherwise, or if Supabase is unreachable → the static data in data/projects.ts.
 *
 * The site therefore always builds and renders, with or without a database.
 */
import {
  allProjects,
  withExternal,
  homeProjects,
  portfolioProjects,
  renumber,
  type Project,
  type ProjectImage,
  type ProjectVisual,
} from "@/data/projects";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { supabaseSelect } from "@/lib/supabase/rest";
import type { ProjectRow } from "@/lib/supabase/types";

type Ordered = { project: Project; home: number; portfolio: number; onHome: boolean };

function mapRow(r: ProjectRow): Ordered {
  const images: ProjectImage[] = [...(r.project_images ?? [])]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((i) => ({ src: i.src, alt: i.alt, label: i.label, width: i.width ?? undefined, height: i.height ?? undefined }));
  const coverRow = (r.project_images ?? []).find((i) => i.is_cover);
  const cover = coverRow
    ? { src: coverRow.src, alt: coverRow.alt, label: coverRow.label, width: coverRow.width ?? undefined, height: coverRow.height ?? undefined }
    : images[0];
  return {
    home: r.home_order,
    portfolio: r.portfolio_order,
    onHome: r.show_on_home ?? true,
    project: {
      id: r.slug,
      number: "00",
      kind: r.kind,
      title: r.title,
      category: r.category,
      priority: r.priority,
      summary: r.summary,
      description: r.description,
      features: r.features ?? [],
      pipeline: r.pipeline ?? [],
      tech: r.tech ?? [],
      repoUrl: r.repo_url ?? undefined,
      sourceUrl: r.source_url ?? undefined,
      liveUrl: r.live_url ?? undefined,
      visual: (r.visual as ProjectVisual | null) ?? undefined,
      theme: r.theme,
      service: r.service ?? undefined,
      sourceFolder: r.source_folder ?? undefined,
      client: r.client_name ?? undefined,
      location: r.location ?? undefined,
      cover: r.kind === "client" ? cover : undefined,
      images: images.length ? images : undefined,
      updatedAt: r.updated_at,
    },
  };
}

async function fromDatabase(): Promise<Ordered[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const rows = await supabaseSelect<ProjectRow>(
      "projects",
      "select=*,project_images(*)&is_published=eq.true&order=home_order.asc",
      { revalidate: 3600, tags: ["projects"] },
    );
    return rows.length ? rows.map(mapRow) : null;
  } catch (err) {
    console.warn("[projects] Supabase unavailable, using static data:", err instanceof Error ? err.message : err);
    return null;
  }
}

/** Homepage deck order: Client 1–4, then GitHub 1–7. Portfolio-only projects (show_on_home = false) are excluded. */
export async function getHomeProjects(): Promise<Project[]> {
  const db = await fromDatabase();
  if (!db) return homeProjects;
  return renumber(db.filter((o) => o.onHome).sort((a, b) => a.home - b.home).map((o) => o.project));
}

/** Projects page order: client / GitHub interleaved, plus the live websites (kept in code, not the database). */
export async function getPortfolioProjects(): Promise<Project[]> {
  const db = await fromDatabase();
  if (!db) return portfolioProjects;
  return renumber(withExternal([...db].sort((a, b) => a.portfolio - b.portfolio).map((o) => o.project)));
}

/** One project by its slug (`id`). */
export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const db = await fromDatabase();
  if (db) {
    const hit = db.find((o) => o.project.id === slug);
    if (hit) return hit.project;
  }
  return allProjects.find((p) => p.id === slug);
}

/** Slugs to pre-render at build time (static data — always available). */
export const staticProjectSlugs = () => allProjects.map((p) => p.id);
