import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Link2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { getArchive } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "Side experiments and works-in-progress that didn't make the front page.",
};

export default function ArchivePage() {
  const items = getArchive();
  return (
    <>
      <main className="flex-1 px-6 pt-16 sm:pt-24 pb-16">
        <div className="max-w-[760px] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] uppercase text-text-faint hover:text-accent transition-colors"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Back home
          </Link>

          <h1 className="mt-10 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-text">
            Archive
          </h1>
          <p className="mt-6 text-lg text-text-dim leading-relaxed max-w-[58ch]">
            Side experiments and works-in-progress that aren&apos;t front-page
            material yet. Kept here for honesty — not everything ships, and the
            ones that find users get promoted.
          </p>

          {items.length === 0 && (
            <p className="mt-14 font-mono text-[11px] text-text-faint">
              Nothing in the archive right now.
            </p>
          )}

          <ul className="mt-14 divide-y divide-border border-y border-border empty:hidden">
            {items.map((p) => {
              const gh = p.links.find((l) => l.kind === "github")?.href;
              return (
                <li key={p.slug} className="py-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-xl sm:text-2xl text-text">
                      {p.title}
                    </h2>
                    <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-text-faint shrink-0">
                      {p.date}
                    </span>
                  </div>
                  {p.subtitle && (
                    <p className="font-mono text-[11px] tracking-[0.06em] uppercase text-text-faint mt-1.5">
                      {p.subtitle}
                    </p>
                  )}
                  <p className="mt-3 text-text-dim leading-relaxed max-w-[64ch]">
                    {p.oneLine}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {p.statusNote && (
                      <span className="font-mono text-[11px] text-text-faint">
                        {p.statusNote}
                      </span>
                    )}
                    {gh && (
                      <a
                        href={gh}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text hover:text-accent transition-colors"
                      >
                        <Link2 size={12} strokeWidth={1.5} />
                        GitHub
                      </a>
                    )}
                    <span className="font-mono text-[11px] text-text-faint">
                      {p.tags.join(" · ")}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
