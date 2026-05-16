import { site } from "@/lib/site";
import { EmailCopyButton } from "./EmailCopyButton";

export function Footer() {
  return (
    <footer className="px-6 pt-16 pb-12 border-t border-border mt-auto">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-3xl sm:text-4xl text-text leading-[1.05]">
              Let&apos;s build something.
            </p>
            <div className="mt-5">
              <EmailCopyButton />
            </div>
          </div>

          <nav
            aria-label="External links"
            className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs"
          >
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text hover:text-accent transition-colors"
            >
              GitHub <span className="text-text-faint">↗</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text hover:text-accent transition-colors"
            >
              LinkedIn <span className="text-text-faint">↗</span>
            </a>
            <a
              href={site.x}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text hover:text-accent transition-colors"
            >
              X <span className="text-text-faint">↗</span>
            </a>
            <a
              href={site.resume}
              className="text-text hover:text-accent transition-colors"
            >
              Resume <span className="text-text-faint">PDF</span>
            </a>
          </nav>
        </div>

        <div className="mt-16 pt-6 border-t border-border flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between font-mono text-[11px] text-text-faint">
          <span>
            © 2026 Drew Zauel. Built with Next.js. View source on{" "}
            <a
              href="https://github.com/Dzau/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-accent"
            >
              GitHub
            </a>
            .
          </span>
          <span>
            <span className="text-text-faint">Last updated</span>{" "}
            <span className="text-text-dim">{site.lastUpdated}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
