import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-6 py-32">
      <div className="max-w-[480px] text-center">
        <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-accent">
          404
        </p>
        <h1 className="mt-6 font-serif text-[clamp(2.5rem,7vw,4rem)] leading-[1.05] text-text">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 text-text-dim leading-relaxed">
          The link is broken or the page moved. The work is still on the
          homepage.
        </p>
        <Link
          href="/"
          className="mt-10 inline-block font-mono text-xs text-text hover:text-accent transition-colors"
        >
          <span className="text-text-faint">→</span> Back home
        </Link>
      </div>
    </main>
  );
}
