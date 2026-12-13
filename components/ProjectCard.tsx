import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectStatus } from "@/types/project";
import { getProjectHref } from "@/lib/projects";

type Props = {
  project: Project;
  variant?: "large" | "standard";
};

const STATUS_LABEL: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "Building",
  "in-beta": "In beta",
  demo: "Demo",
  complete: "Complete",
  paused: "Paused",
};

const STATUS_DOT: Record<ProjectStatus, string> = {
  shipped: "bg-text-dim",
  "in-progress": "bg-accent animate-pulse",
  "in-beta": "bg-accent",
  demo: "bg-text-dim",
  complete: "bg-text-dim",
  paused: "bg-text-faint",
};

// The whole card is clickable through a "stretched" link on the title, so the
// per-link row (Live / GitHub) can sit above it as real, separate links.
const stretched =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none";

export function ProjectCard({ project, variant = "standard" }: Props) {
  const isLarge = variant === "large";
  const href = getProjectHref(project);
  const isInternal = href?.startsWith("/") ?? false;

  const titleClass = `font-serif tracking-[-0.01em] text-text leading-[1.05] ${
    isLarge ? "text-[clamp(2rem,4vw,3rem)]" : "text-2xl sm:text-[1.65rem]"
  }`;

  const title = !href ? (
    project.title
  ) : isInternal ? (
    <Link href={href} className={stretched}>
      {project.title}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={stretched}
    >
      {project.title}
    </a>
  );

  return (
    <article
      className={`group relative h-full flex flex-col border border-border bg-surface transition-colors duration-200 ${
        href ? "hover:border-accent focus-within:border-accent" : ""
      } ${isLarge ? "p-8 sm:p-10 md:p-12" : "p-6 sm:p-7"}`}
    >
      <header className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h3 className={titleClass}>{title}</h3>
          {project.subtitle && (
            <p className="font-mono text-[11px] tracking-[0.06em] uppercase text-text-faint mt-2">
              {project.subtitle}
            </p>
          )}
        </div>
        {href && (
          <ArrowUpRight
            aria-hidden
            className="text-text-faint group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0"
            size={isLarge ? 28 : 22}
            strokeWidth={1.25}
          />
        )}
      </header>

      <p
        className={`text-text leading-snug max-w-[60ch] ${
          isLarge ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
        }`}
      >
        {project.oneLine}
      </p>

      {isLarge && project.notable && (
        <p className="mt-6 text-text-dim text-base leading-relaxed max-w-[60ch]">
          {project.notable}
        </p>
      )}

      <div className="mt-auto pt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
        {project.status && (
          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] uppercase text-text-dim">
            <span
              aria-hidden
              className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[project.status]}`}
            />
            {STATUS_LABEL[project.status]}
          </span>
        )}
        {project.statusNote && (
          <span className="font-mono text-[11px] tracking-[0.04em] text-text-faint">
            {project.statusNote}
          </span>
        )}
        {project.links.length > 0 && (
          <ul className="relative z-10 flex flex-wrap gap-x-4 font-mono text-[11px] tracking-[0.04em]">
            {project.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-dim underline decoration-text-faint underline-offset-4 hover:text-accent hover:decoration-accent transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] text-text-faint">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="before:content-['·'] before:mr-3 first:before:hidden"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
