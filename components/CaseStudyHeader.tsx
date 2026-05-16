import Link from "next/link";
import { ArrowLeft, Link2, ExternalLink } from "lucide-react";
import type { Project } from "@/types/project";

export function CaseStudyHeader({ project }: { project: Project }) {
  return (
    <header className="px-6 pt-16 sm:pt-24 pb-8 border-b border-border">
      <div className="max-w-[760px] mx-auto">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] uppercase text-text-faint hover:text-accent transition-colors"
        >
          <ArrowLeft size={13} strokeWidth={1.5} />
          Back to work
        </Link>

        <h1 className="mt-10 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-text">
          {project.title}
        </h1>
        {project.subtitle && (
          <p className="mt-3 font-mono text-[11px] tracking-[0.08em] uppercase text-text-faint">
            {project.subtitle}
          </p>
        )}
        <p className="mt-6 text-xl text-text-dim leading-snug max-w-[60ch]">
          {project.oneLine}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] text-text-faint">
          <span>
            <span className="text-text-faint">Date</span>{" "}
            <span className="text-text-dim">{project.date}</span>
          </span>
          {project.statusNote && (
            <span>
              <span className="text-text-faint">Status</span>{" "}
              <span className="text-text-dim">{project.statusNote}</span>
            </span>
          )}
          <span className="ml-auto flex items-center gap-4">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-text hover:text-accent transition-colors"
              >
                {l.kind === "github" ? (
                  <Link2 size={12} strokeWidth={1.5} />
                ) : (
                  <ExternalLink size={12} strokeWidth={1.5} />
                )}
                {l.label}
              </a>
            ))}
          </span>
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] text-text-faint">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="before:content-['·'] before:mr-3 first:before:hidden"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
