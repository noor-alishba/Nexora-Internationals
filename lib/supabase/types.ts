/** Row types matching supabase/migrations/ (init + portfolio_projects) */

export type ProjectKindDb = "client" | "github";

export type ProjectImageRow = {
  id: string;
  project_id: string;
  src: string;
  storage_path: string | null;
  alt: string;
  label: string;
  width: number | null;
  height: number | null;
  sort_order: number;
  is_cover: boolean;
  created_at: string;
};

export type ProjectRow = {
  id: string;
  slug: string;
  kind: ProjectKindDb;
  title: string;
  category: string;
  priority: "high" | "medium";
  summary: string;
  description: string;
  features: string[];
  pipeline: string[];
  tech: string[];
  repo_url: string | null;
  source_url: string | null;
  live_url: string | null;
  visual: string | null;
  theme: "navy" | "red" | "blue" | "white";
  client_name: string | null;
  location: string | null;
  home_order: number;
  show_on_home: boolean;
  service: string | null;
  source_folder: string | null;
  portfolio_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  project_images?: ProjectImageRow[];
};

export type ContactSubmissionInsert = {
  full_name: string;
  email: string;
  phone?: string | null;
  service?: string | null;
  message: string;
  /** Every submitted field, so the form can change without a migration. */
  payload: Record<string, string>;
  source?: string | null;
  user_agent?: string | null;
};
