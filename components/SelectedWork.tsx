import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getArchive, getSelected } from "@/lib/projects";

// Curated read order: current roles first, then the internship, then
// pro-bono work, then high-school leadership and the hackathon win.
const ORDER = [
  "research-assistant",
  "ds-ambassador",
  "sba-ai-internship",
  "dssd",
  "botball",
  "wecode",
];

export function SelectedWork() {
  const items = [...getSelected()].sort(
    (a, b) =>
      (ORDER.indexOf(a.slug) === -1 ? 99 : ORDER.indexOf(a.slug)) -
      (ORDER.indexOf(b.slug) === -1 ? 99 : ORDER.indexOf(b.slug)),
  );
  const hasArchive = getArchive().length > 0;
  return (
    <section
      id="selected"
      className="px-6 py-16 sm:py-24 md:py-32 border-t border-border"
    >
      <div className="max-w-[1200px] mx-auto">
        <header className="mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl text-text">
            Selected work &amp; experience
          </h2>
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-text-faint mt-3">
            Research, internships, pro-bono work, competition
          </p>
        </header>

        <ul className="divide-y divide-border border-y border-border">
          {items.map((p) => {
            const link =
              p.links.find((l) => l.kind === "live")?.href ??
              p.links.find((l) => l.kind === "github")?.href;
            const Wrapper = ({ children }: { children: React.ReactNode }) =>
              link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] sm:grid-cols-[14rem_1fr_auto] gap-x-6 gap-y-2 py-6 hover:bg-surface/40 transition-colors px-1"
                >
                  {children}
                </a>
              ) : (
                <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[14rem_1fr_auto] gap-x-6 gap-y-2 py-6 px-1">
                  {children}
                </div>
              );
            return (
              <li key={p.slug}>
                <Wrapper>
                  <div>
                    <div className="font-serif text-xl sm:text-2xl text-text">
                      {p.title}
                    </div>
                    {p.subtitle && (
                      <div className="font-mono text-[11px] tracking-[0.06em] uppercase text-text-faint mt-1.5">
                        {p.subtitle}
                      </div>
                    )}
                  </div>
                  <div className="col-start-1 sm:col-start-2 text-text-dim text-sm sm:text-base leading-snug max-w-[60ch]">
                    {p.oneLine}
                    {p.statusNote && (
                      <div className="font-mono text-[11px] text-text-faint mt-2">
                        {p.statusNote}
                      </div>
                    )}
                  </div>
                  <div className="row-start-1 col-start-2 sm:row-auto sm:col-auto self-start flex items-center gap-3 text-text-faint">
                    {p.date && (
                      <span className="font-mono text-[11px] tracking-[0.06em] uppercase hidden sm:inline whitespace-nowrap">
                        {p.date}
                      </span>
                    )}
                    {link && (
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.25}
                        className="group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                      />
                    )}
                  </div>
                </Wrapper>
              </li>
            );
          })}
        </ul>

        {hasArchive && (
          <p className="mt-8 font-mono text-[11px] text-text-faint">
            See more in the{" "}
            <Link href="/archive" className="underline hover:text-accent">
              archive
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
