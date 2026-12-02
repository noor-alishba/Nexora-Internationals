/**
 * Minimal, dependency-free Supabase REST (PostgREST) helpers for server code.
 * Using fetch keeps the bundle small and lets Next.js cache reads (ISR) with `revalidate`.
 *
 * SERVER ONLY: `supabaseInsertAsService` reads SUPABASE_SERVICE_ROLE_KEY. Only call these helpers
 * from Server Components, Route Handlers or Server Actions — never from "use client" files.
 */
import { supabaseAnonKey, supabaseUrl } from "@/lib/supabase/config";

/** New-style keys (sb_publishable_/sb_secret_) go in `apikey` only; legacy JWT keys also go in Authorization. */
function authHeaders(key: string): Record<string, string> {
  const h: Record<string, string> = { apikey: key };
  if (key.startsWith("eyJ")) h.Authorization = `Bearer ${key}`;
  return h;
}

export class SupabaseError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/**
 * GET /rest/v1/<table>?<query> with the publishable/anon key (RLS applies).
 * @param query PostgREST query string, e.g. "select=*,project_images(*)&is_published=eq.true"
 */
export async function supabaseSelect<T>(table: string, query: string, opts: { revalidate?: number; tags?: string[] } = {}): Promise<T[]> {
  if (!supabaseUrl || !supabaseAnonKey) throw new SupabaseError("Supabase is not configured", 0);
  const res = await fetch(`${supabaseUrl}/rest/v1/${table}?${query}`, {
    headers: { ...authHeaders(supabaseAnonKey), Accept: "application/json" },
    next: { revalidate: opts.revalidate ?? 3600, tags: opts.tags },
  });
  if (!res.ok) throw new SupabaseError(`Supabase select ${table} failed: ${res.status} ${await res.text()}`, res.status);
  return (await res.json()) as T[];
}

/** INSERT a row using the server-only service-role/secret key (bypasses RLS). */
export async function supabaseInsertAsService(table: string, row: Record<string, unknown>): Promise<void> {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !key) throw new SupabaseError("Supabase service role is not configured", 0);
  const res = await fetch(`${supabaseUrl}/rest/v1/${table}`, {
    method: "POST",
    headers: { ...authHeaders(key), "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) throw new SupabaseError(`Supabase insert ${table} failed: ${res.status} ${await res.text()}`, res.status);
}
