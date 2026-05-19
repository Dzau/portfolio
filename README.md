# Drew Zauel — Portfolio

Live: <https://zauel-portfolio.netlify.app>

Personal portfolio. Single-page, dark-mode, design-forward. Built to read fast
for SWE recruiters, YC partners, and DS hiring managers — products with traction
first, stack second.

## Stack

- **Next.js 16** (App Router, React Server Components)
- **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-variable design tokens)
- **MDX** for project case studies
- **Motion** for component animation
- **Instrument Serif / Geist / Geist Mono** via `next/font`
- Deploy: **Vercel**

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build
```

## Structure

```
app/
  page.tsx                  Single-page: Hero -> Bento -> Selected -> About -> Footer
  projects/[slug]/page.tsx  MDX-rendered case studies
  archive/page.tsx          Side experiments
  opengraph-image.tsx       Dynamic 1200x630 OG card
  sitemap.ts / robots.ts    SEO
components/                  Hero, BentoGrid, ProjectCard, CommandPalette, ...
content/projects/*.mdx      Case-study copy
lib/projects.ts             Single source of truth for all project metadata
lib/site.ts                 Name, links, hero copy, timestamp
```

## Editing content

- **Add / reorder projects:** `lib/projects.ts` — change `tier`
  (`featured` / `selected` / `archive`) and `featured` (`large` / `standard`).
- **Hero copy, links, email:** `lib/site.ts`.
- **About prose:** `components/About.tsx`.
- **Case studies:** `content/projects/<slug>.mdx`; set `hasCaseStudy: true` in
  `lib/projects.ts` to wire the card to a deep-dive page.
- **Résumé:** drop a real `public/resume.pdf`.

## Signature interaction

`⌘K` (or click the bottom-right button) opens a command palette for jumping to
any project, page, or link.

## Deploy

```bash
vercel link
vercel --prod
```

Add the custom domain in Vercel project settings.
