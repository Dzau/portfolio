# Drew Zauel — Portfolio

Target URL: <https://zauel-portfolio.netlify.app> (the URL on Drew's resume).
As of 2026-12-13 that Netlify site still serves the old Hugo site built from
`Dzau/my-portfolio`, not this repo. See "Deploy" below.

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
- Deploy: **Netlify** (`netlify.toml`)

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
- **Résumé:** off by default (`site.resume = null`). The resumes include a
  phone number, so only turn it on with Drew's OK: add `public/resume.pdf` and
  set `resume: "/resume.pdf"` in `lib/site.ts`.
- **Facts:** every claim must come from Drew's facts sheet / story bank.
  Nothing marked [CONFIRM] there goes on the site.

## Signature interaction

`⌘K` (or click the bottom-right button) opens a command palette for jumping to
any project, page, or link.

## Deploy

Netlify builds this repo with `netlify.toml` (`pnpm build`, publish `.next`,
Node 22, pnpm 11). Nothing builds it automatically yet: the repo has no
deploy hooks, and no host has posted a deployment or commit status to it.

To put this site on `zauel-portfolio.netlify.app` (dashboard steps, done by
Drew): open that site in Netlify → Site configuration → Build & deploy →
Continuous deployment → Manage repository → link `Dzau/portfolio`, production
branch `main`. From then on, every push to `main` publishes, so do content work
on a branch and merge when it is approved.
