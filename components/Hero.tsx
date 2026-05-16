import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="px-6 pt-24 pb-20 sm:pt-32 sm:pb-28 md:pt-40 md:pb-36"
    >
      <div className="max-w-[1100px] mx-auto">
        <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-text-faint mb-8">
          <span className="text-accent">●</span> Drew Zauel · UVA Data Science
        </p>

        <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.02em] text-text max-w-[18ch]">
          {site.hero}
        </h1>

        <p className="font-sans text-lg sm:text-xl text-text-dim mt-8 max-w-[52ch] leading-relaxed">
          {site.subline}{" "}
          <span className="text-text-dim">
            I&apos;m focused on tools that get real use — not class projects,
            not clones.
          </span>
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-text-faint">
          <a
            href="#work"
            className="text-text hover:text-accent transition-colors"
          >
            <span className="text-text-faint">→</span> See the work
          </a>
          <span aria-hidden className="text-text-faint">
            /
          </span>
          <a href="#about" className="hover:text-text transition-colors">
            About
          </a>
          <span aria-hidden className="text-text-faint">
            /
          </span>
          <a
            href={`mailto:${site.email}`}
            className="hover:text-text transition-colors"
          >
            Contact
          </a>
          <span
            aria-hidden
            className="text-text-faint ml-auto hidden sm:inline"
          >
            Last updated {site.lastUpdated}
          </span>
        </div>
      </div>
    </section>
  );
}
