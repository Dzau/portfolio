import Link from "next/link";
import { Fragment } from "react";
// Primary audience is Data Science. To retarget the page at SWE internships,
// swap this import to `aboutSweInternship` (same shape, nothing else changes).
import { aboutDataScience as about } from "@/lib/about";
import type { AboutParagraph } from "@/lib/about";

const linkClass =
  "text-text underline decoration-text-faint underline-offset-4 hover:decoration-accent hover:text-accent transition-colors";

function renderParagraph(p: AboutParagraph) {
  // Split on `{0}`, `{1}`, … placeholders and substitute the matching link.
  const parts = p.body.split(/(\{\d+\})/g);
  return parts.map((part, i) => {
    const match = part.match(/^\{(\d+)\}$/);
    if (match) {
      const link = p.links?.[Number(match[1])];
      if (link) {
        return (
          <Link key={i} href={link.href} className={linkClass}>
            {link.text}
          </Link>
        );
      }
      return null;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function About() {
  return (
    <section
      id="about"
      className="px-6 py-16 sm:py-24 md:py-32 border-t border-border"
    >
      <div className="max-w-[760px] mx-auto">
        <header className="mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl text-text">About</h2>
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-text-faint mt-3">
            {about.eyebrow}
          </p>
        </header>

        <div className="space-y-6 text-text-dim text-lg leading-[1.7] font-sans">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{renderParagraph(p)}</p>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 font-mono text-[11px]">
          {about.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-text-faint tracking-[0.08em] uppercase">
                {stat.label}
              </div>
              <div className="text-text mt-2">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
