"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  Home,
  Link2,
  Mail,
  Search,
  User,
} from "lucide-react";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Item = {
  id: string;
  label: string;
  hint?: string;
  href: string;
  external?: boolean;
  group: "Navigation" | "Projects" | "Contact" | "Easter eggs";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const items: Item[] = useMemo(() => {
    const projectItems: Item[] = projects.map((p) => ({
      id: `p-${p.slug}`,
      label: p.title,
      hint: p.subtitle ?? p.oneLine.slice(0, 60),
      href: p.hasCaseStudy
        ? `/projects/${p.slug}`
        : (p.links.find((l) => l.kind === "live")?.href ??
          p.links.find((l) => l.kind === "github")?.href ??
          "/"),
      external: !p.hasCaseStudy,
      group: "Projects",
      icon: Briefcase,
    }));

    return [
      {
        id: "nav-home",
        label: "Home",
        href: "/",
        group: "Navigation",
        icon: Home,
      },
      {
        id: "nav-work",
        label: "Featured work",
        href: "/#work",
        group: "Navigation",
        icon: Briefcase,
      },
      {
        id: "nav-about",
        label: "About",
        href: "/#about",
        group: "Navigation",
        icon: User,
      },
      {
        id: "nav-archive",
        label: "Archive",
        hint: "Older + side experiments",
        href: "/archive",
        group: "Navigation",
        icon: FileText,
      },
      ...projectItems,
      {
        id: "c-email",
        label: "Email Drew",
        hint: site.email,
        href: `mailto:${site.email}`,
        external: true,
        group: "Contact",
        icon: Mail,
      },
      {
        id: "c-github",
        label: "GitHub",
        hint: "@drewzauel",
        href: site.github,
        external: true,
        group: "Contact",
        icon: Link2,
      },
      {
        id: "c-linkedin",
        label: "LinkedIn",
        href: site.linkedin,
        external: true,
        group: "Contact",
        icon: Link2,
      },
      {
        id: "c-x",
        label: "X (Twitter)",
        href: site.x,
        external: true,
        group: "Contact",
        icon: Link2,
      },
      {
        id: "c-resume",
        label: "Download résumé",
        hint: "PDF",
        href: site.resume,
        external: true,
        group: "Contact",
        icon: FileText,
      },
      {
        id: "e-play",
        label: "Play Cyberpunk: Amber Waves",
        hint: "Easter egg",
        href: "/projects/amber-waves",
        group: "Easter eggs",
        icon: Briefcase,
      },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint?.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const navigate = (item: Item) => {
    setOpen(false);
    if (item.external) {
      if (item.href.startsWith("mailto:")) {
        window.location.href = item.href;
      } else {
        window.open(item.href, "_blank", "noopener,noreferrer");
      }
    } else {
      router.push(item.href);
    }
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[active];
      if (item) navigate(item);
    }
  };

  const groups = filtered.reduce<Record<string, Item[]>>((acc, i) => {
    (acc[i.group] ||= []).push(i);
    return acc;
  }, {});

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 border border-border bg-surface px-3 py-2 font-mono text-[11px] text-text-dim hover:text-accent hover:border-accent transition-colors"
      >
        <Search size={13} strokeWidth={1.5} />
        <span className="hidden sm:inline">⌘K</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
        >
          <button
            type="button"
            aria-label="Close command menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-bg/85 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-xl border border-border-strong bg-surface shadow-2xl">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <Search size={16} strokeWidth={1.5} className="text-text-faint" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to a project, page, or link…"
                className="flex-1 bg-transparent text-text placeholder:text-text-faint outline-none font-sans text-base"
              />
              <kbd className="font-mono text-[10px] tracking-wider text-text-faint border border-border px-1.5 py-0.5">
                ESC
              </kbd>
            </div>

            <div className="max-h-[60vh] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <p className="px-4 py-6 text-center font-mono text-xs text-text-faint">
                  No results.
                </p>
              )}
              {Object.entries(groups).map(([group, list]) => (
                <div key={group} className="mb-2">
                  <p className="px-4 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase text-text-faint">
                    {group}
                  </p>
                  <ul>
                    {list.map((item) => {
                      const idx = filtered.indexOf(item);
                      const isActive = idx === active;
                      const Icon = item.icon;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActive(idx)}
                            onClick={() => navigate(item)}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                              isActive
                                ? "bg-surface-2 text-text"
                                : "text-text-dim hover:text-text"
                            }`}
                          >
                            <Icon size={15} strokeWidth={1.5} />
                            <span className="flex-1 truncate">
                              <span className="text-text">{item.label}</span>
                              {item.hint && (
                                <span className="ml-2 text-text-faint font-mono text-[11px]">
                                  {item.hint}
                                </span>
                              )}
                            </span>
                            {item.external && (
                              <ArrowUpRight
                                size={13}
                                strokeWidth={1.5}
                                className="text-text-faint shrink-0"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 px-4 py-2 border-t border-border font-mono text-[10px] text-text-faint">
              <span>
                <kbd className="border border-border px-1">↑↓</kbd> navigate
                <span className="mx-2">·</span>
                <kbd className="border border-border px-1">↵</kbd> open
              </span>
              <span>Drew · 2026</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
