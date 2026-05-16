import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

type Props = {
  project: Project;
  variant?: "large" | "standard";
};

const STATUS_LABEL: Record<Project["status"], string> = {
  shipped: "Shipped",
  "in-progress": "Building",
  "in-beta": "In beta",
  demo: "Demo",
  complete: "Complete",
  paused: "Paused",
};

const STATUS_DOT: Record<Project["status"], string> = {
  shipped: "bg-text-dim",
  "in-progress": "bg-accent animate-pulse",
  "in-beta": "bg-accent",
  demo: "bg-text-dim",
  complete: "bg-text-dim",
  paused: "bg-text-faint",
};

export function ProjectCard({ project, variant = "standard" }: Props) {
  const isLarge = variant === "large";
  const cardHref = project.hasCaseStudy
    ? `/projects/${project.slug}`
    : (project.links.find((l) => l.kind === "live")?.href ??
      project.links.find((l) => l.kind === "github")?.href ??
      `/projects/${project.slug}`);
  const isInternal = cardHref.startsWith("/");

  const inner = (
    <article
      className={`group relative h-full flex flex-col border border-border bg-surface hover:border-accent transition-colors duration-200 ${
        isLarge ? "p-8 sm:p-10 md:p-12" : "p-6 sm:p-7"
      }`}
    >
      <header className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h3
            className={`font-serif tracking-[-0.01em] text-text leading-[1.05] ${
              isLarge
                ? "text-[clamp(2rem,4vw,3rem)]"
                : "text-2xl sm:text-[1.65rem]"
            }`}
          >
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="font-mono text-[11px] tracking-[0.06em] uppercase text-text-faint mt-2">
              {project.subtitle}
            </p>
          )}
        </div>
        <ArrowUpRight
          className="text-text-faint group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0"
          size={isLarge ? 28 : 22}
          strokeWidth={1.25}
        />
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
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] uppercase text-text-dim">
          <span
            aria-hidden
            className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[project.status]}`}
          />
          {STATUS_LABEL[project.status]}
        </span>
        {project.statusNote && (
          <span className="font-mono text-[11px] tracking-[0.04em] text-text-faint">
            {project.statusNote}
          </span>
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

  if (isInternal) {
    return (
      <Link href={cardHref} className="block h-full focus-visible:outline-none">
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={cardHref}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full focus-visible:outline-none"
    >
      {inner}
    </a>
  );
}
