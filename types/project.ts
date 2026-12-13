export type ProjectTier = "featured" | "selected" | "archive";

export type ProjectStatus =
  | "shipped"
  | "in-progress"
  | "in-beta"
  | "demo"
  | "complete"
  | "paused";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "github" | "store" | "writeup" | "external";
};

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  oneLine: string;
  notable?: string;
  tags: string[];
  /** Omit when the facts sheet gives no status: nothing is rendered. */
  status?: ProjectStatus;
  statusNote?: string;
  /** Human-readable date label, e.g. "Jun – Aug 2024". Omit when unknown. */
  date?: string;
  tier: ProjectTier;
  featured?: "large" | "standard";
  links: ProjectLink[];
  hasCaseStudy?: boolean;
  audience?: string;
};
