/**
 * Supabase configuration — read from environment variables only. Never hard-code keys here.
 *
 *   NEXT_PUBLIC_SUPABASE_URL        https://<project-ref>.supabase.co          (safe in the browser)
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY   publishable key (sb_publishable_…) or legacy anon JWT   (safe in the browser;
 *                                   Row Level Security decides what it can read)
 *   SUPABASE_SERVICE_ROLE_KEY       secret key (sb_secret_…) or legacy service_role JWT     (SERVER ONLY —
 *                                   never prefix with NEXT_PUBLIC_, never import from a client component)
 */
export const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "");
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** True when the public URL + publishable/anon key are set. */
export const isSupabaseConfigured = () => Boolean(supabaseUrl && supabaseAnonKey);

/** True when server-side writes (e.g. storing contact enquiries) are possible. */
export const hasSupabaseServiceRole = () => Boolean(supabaseUrl && process.env.SUPABASE_SERVICE_ROLE_KEY);
