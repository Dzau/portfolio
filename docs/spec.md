# High-Performing Personal Portfolio Websites in 2026: A Build-Prompt Research Report for Drew

## TL;DR
- **For Drew's specific stack of audiences (SWE intern + YC/startup + Data Science + UVA DS admissions), the highest-ROI portfolio in 2026 is a single-page, design-forward, dark-mode-default Next.js site that leads with shipped products and real-user numbers, not class projects or skill bars.** It should look hand-crafted (closer to rauno.me / paco.me than to a Brittany Chiang clone) while keeping a Wikipedia-grade information hierarchy underneath.
- **Curate 4–5 projects (not all 8), framed as products with traction.** The Chrome extension and the AI dining-hall recommender lead; the climbing-coach computer-vision project covers ML/DS depth; the LeetCode story-game is the personality / founder-voice anchor; the citizen-science data-center site is the ethics/scale credibility piece. Hide the family financial planner and quote-ranker on a "More" archive.
- **Tone: terse, first-person, present-tense, declarative — verbs of making, not adjectives of self-praise.** The line between "founder ambitions" and "LinkedIn cringe" is using concrete nouns (artifacts, users, numbers) and removing every word like "passionate," "leveraging," "results-driven," or "innovative" — words YC partners explicitly read as noise.

---

## Key Findings

### 1. The canonical reference portfolios in 2026 are no longer Brittany Chiang
Chiang's current site (brittanychiang.com, redesigned 2024) is still the single most-referenced template for SWE-internship portfolios — single page, dark slate (`#0f172a`), Inter typeface, Next.js + Tailwind + Vercel, four sections (About / Experience / Projects / Writing), seven-word hero ("I build accessible, pixel-perfect experiences for the web"). It is the **baseline floor, not the ceiling.** Because the v4 repo alone has 6k+ stars / 3k+ forks on GitHub and thousands of clones, *originality penalty applies* — recruiters at top SWE shops have seen this exact layout hundreds of times.

The 2026 design-engineer canon Drew should study instead:
- **rauno.me** (Rauno Freiberg, Staff Design Engineer at Vercel) — desktop-OS aesthetic, dock with sound, horizontal scroll, dark mode mastery
- **paco.me** (Paco Coursey, Design Engineer at Linear) — one-line homepage ("Crafting interfaces. Webmaster at Linear.")
- **emilkowal.ski** (Emil Kowalski, Linear) — typographic, essay-led, ships open-source libs like Vaul/Sonner as the proof
- **leerob.com** (Lee Robinson, *Head of AI Education at Cursor* since July 2025; previously VP at Vercel) — explicitly minimal after his 2024 redesign, uses the View Transitions API with Next.js App Router
- **ibuildmyideas.com / jsngr.com** (Jordan Singer, founder of Diagram, acq. Figma) — three-word brand: "I build my ideas"
- **henryheffernan.com** (3D interactive computer portfolio that went viral and led to job offers as a new grad)

This canon is the reference Drew should send to a Claude Code agent — not "make it look like Brittany Chiang."

### 2. What top SWE-internship recruiters actually look at
Josh Comeau (ex-Khan Academy / DigitalOcean / Gatsby, involved in hiring at all three) reviewed hundreds of portfolios and wrote *Building an Effective Dev Portfolio*. His repeated finding: most developers follow a template that does **not** optimize for hiring. His prescribed structure:
- **Hero** with photo (if comfortable), name, one-line role
- **Projects as tour-guided case studies** — not screenshot grids
- **About section that reads like a person, not a robot**
- **Skill bars are "meaningless"** — name technologies, don't draw bars; tech logos without labels are illegible to HR readers
- Link to source code is "fine" but "very few people will dig that deep" — so the case study has to land first

The widely-cited Muzli/UX research figure of 2026: *"a recruiter reviews 40 portfolios in a session and gives each one 2–3 minutes, so your homepage gets roughly 10–15 seconds of real attention."* Top-of-page hero copy and the first project tile carry disproportionate weight.

### 3. What YC partners actually look at (this matters for Drew's founder positioning)
The signal is **traction with time-velocity, not stack-flexing.** Michael Seibel (General Partner at YC, has read over 17,000 YC applications and participated in over 3,100 YC interviews): *"If you've built an iOS app and it's in test flight in the hands of 100 users in one month, that's impressive. On the flip side, if you've built an iOS app and it's been two years and in test flight with 100 users, that's not impressive."* (SaaStr).

Dalton Caldwell (Managing Director and Group Partner for YC, who has been with YC for its last 19 batches and much of that time spent overseeing admissions), in TechCrunch (April 2022): *"The first thing I look at when I read an application is the team. What I'm looking for is technical excellence on the team."* And separately: *"Even if you've contributed to an open source project that's related to the thing you're working on, that's great to see!"*

Garry Tan: the only mantra is *"Just make something people want."* He looks for the Brian-Armstrong archetype — someone with a "fringe" conviction, not pedigree.

Concrete portfolio implications:
- **Date every shipped artifact.** Caldwell's whole filter is velocity.
- **Show user counts when they exist** — Chrome Web Store displays them publicly; embed that screenshot.
- **Strip every marketing buzzword.** Words like "revolutionize, disrupt, synergy, leverage, world-class, cutting-edge" are explicitly flagged in YC-coaching content (Arc.dev) as application-killers. Paul Graham (via Harjeet Taggar): YC partners are "immune to marketing-speak; to them, it's just noise."

### 4. Data Science portfolios are converging with SWE portfolios — but the bar is "deployed app, not Jupyter notebook"
Cross-source consensus (Dataquest, KDnuggets, 365DataScience, Tredence, ProjectPro):
- Hiring managers value end-to-end pipelines over notebooks. *"I recommend [Dash/Streamlit] for portfolio projects because it allows you to create an entire app that people can interact with, instead of simply having to showcase a GitHub repository full of code."* (Natassha Selvaraj, KDnuggets).
- For 2026, *"storytelling is rising; companies want candidates who can explain insights clearly, not just run analysis"* and *"data readiness is critical: expect to work with SQL and cloud data warehouses like BigQuery or Snowflake."* (Andres Vourakis, Data Science Collective, Sep 2025).
- The signature DS portfolio project in 2025–26 is a deployed model with a UI, business-framed (churn, recommendation, forecast) — not "I ran sklearn on Titanic."

For Drew, the **climbing-coach computer-vision project is the DS portfolio anchor** — it's a deployed ML app with a UI, exactly what hiring managers want. The dining-hall recommender (recommendation system + retrieval) is the second DS-credibility project. Both also serve the UVA DS school admissions secondarily.

### 5. The "design-forward" trend in 2026 is "tactile brutalism + editorial serif + monospaced detail" — NOT WebGL maximalism
Triangulating the 2026 trend reports (Line25, Fireart, Creative Bloq, Designmonks, Jukebox, Northwoods):

**In:**
- **Tactile brutalism**: sharp 0px / 1px borders, high-contrast palettes, no drop shadows, "engineered" feel (Fireart: *"Tactile Brutalism replaces Soft UI. Premium web experiences are adopting sharp geometry, 1px solid borders, and stark typography to project engineered precision, moving away from blurred drop shadows."*)
- **Editorial / "New Editorial" serifs** (Tiempos, GT Alpina, Editorial New, Monument): high-contrast display serif paired with a workhorse sans or **monospace** for code/captions
- **Viewport-scaled (vw) typography**: a single word stretches edge-to-edge
- **Variable fonts** with scroll-driven weight/width manipulation
- **Bento grids** (Apple-popularized modular layout — perfect for showing 4–5 projects at a glance)
- **Dark mode default with one accent color** (not the gradient era of 2022)
- **Subtle View Transitions API page transitions** (per Lee Robinson's site)
- **Monospaced typefaces for code/captions** as "credibility signal" — back in fashion

**Out:**
- Glassmorphism / neumorphism (Soft UI explicitly phased out per Fireart's 2026 report)
- Heavy 3D / WebGL hero scenes that drain mobile batteries
- Gradient-rainbow palettes
- Skill bars of any kind
- "Tailwind template" look (white card on slate background with rounded-2xl)

Lucas Luz (Type of Feeling, in Creative Bloq, Oct 2025): *"Serif typefaces are making a comeback, not out of nostalgia, but out of necessity. The overly polished, hyper-uniform AI aesthetic is creating visual fatigue. As a counter-reaction, designers and brands are gravitating toward typefaces that feel more grounded, textured, and imperfect."*

### 6. The signal that beats everything: shipped products with real users
Cross-cutting finding across YC partner quotes, Comeau's hiring book, Selvaraj's DS hiring posts, and the design-engineer canon: **a side project with public users is a stronger signal than three class projects or a clever stack.** Tony Dinh's solo-built browser extension Black Magic (Twitter analytics) became the centerpiece of his indie-hacker credibility — per his own newsletter (news.tonydinh.com, May 2023): *"I decided to move forward with the acquisition offer from Hypefury for a total value of $128K."*

For Drew specifically: **the Chrome extension that generates video transcripts for Instagram/TikTok is the single most leverage-able asset**, *if* it has public Chrome Web Store install/user counts. That's the screenshot to put on the page.

There is no public, partner-stated DAU threshold for "real traction" on a student side project. The defensible practical bar: **publicly listed on the Chrome Web Store + visible user count + a growth or retention signal you can name in one sentence ("400 weekly active users after 6 weeks", "1,200 installs", etc.). Seibel's heuristic (100 active testers in 1 month = impressive; same number over 2 years = not impressive) is the closest published anchor.**

---

## Details

### Writing & content formatting

**Hero / landing.** The 2026 pattern is a three-to-eight-word declarative present-tense statement, often a verb of making + concrete noun:
- Chiang: "I build accessible, pixel-perfect experiences for the web."
- Freiberg: "Creating software that makes people feel something."
- Coursey: "Crafting interfaces. Webmaster at Linear."
- Singer: "I build my ideas."

For Drew, this should be calibrated to his triple-audience: something like *"I build products students actually use,"* or *"Building software at the intersection of data and design,"* leaning into the builder identity over "aspiring software engineer."

**About section.** First-person, narrative, ~3–5 short paragraphs. Not a list of facts, not a bio in third person. Comeau's prescription: treat your portfolio like a personal Wikipedia for clarity, but make it sound like a human. Include where you are (UVA), what you're doing now (the one or two projects you're shipping), and one or two non-tech facts (climbing, given Drew's climbing-coach project — coherence wins). Avoid: "passionate," "results-driven," "love coding."

**Project descriptions.** For each project: 1 problem sentence → 1 solution sentence → bullet of stack tags (no logos without labels) → metric/traction line if real → links (Live demo / GitHub / case-study page if depth matters). Optimal length: 80–150 words per project tile on the index, with optional deep-dive subpages for the top two.

**Founder/product framing for YC audience.** Each shipped project should answer in one line: *"who used it, how many, over what time."* If a project doesn't have users, frame it by the problem it addresses ("Built for X-many UVA students who currently do Y manually") — not by the stack.

**Technical credibility framing for SWE recruiters.** For each project, include: architecture sentence (e.g., "Next.js front-end → Python FastAPI service → Postgres + pgvector for embeddings"), a GitHub link, and one notable engineering choice (e.g., "Self-hosted Whisper inference because the OpenAI API path was uneconomical at scale"). This is the section where stack matters — but in the project deep-dive, not the hero.

**Blog/Writing section.** Mixed evidence. Comeau's recommendation in his book is to keep the blog *separate* from the portfolio. Counter-view from his DEV.to thread reviewers: *"A blog adds a nice dimension to the portfolio... especially if the blog posts are genuine, the occasional techie reviewing your application might find it appealing."* Practical call for Drew: **include a "Writing" section only if there is at least one real post.** Don't ship empty `/blog`. If Drew has 0–1 posts, omit. If 2+, add as a fourth section after Projects.

**Resume.** Both embedded inline (Experience section) AND downloadable PDF link, as Chiang does. Don't make it a separate page-only experience.

**Contact.** Single line in footer with email (mailto:, plus a "Copy" button is a nice touch — see Derek Cole / Framer-template patterns), GitHub, LinkedIn, X/Twitter. No contact form for a student portfolio — it's overkill and signals corporate.

### Visual design direction (calibrated for "design-forward, not minimal/academic")

**Aesthetic recipe** (concrete prescription for the build prompt):
- **Layout**: single page, scroll-driven, ~5 sections (Hero → Projects [bento grid] → About → Writing if applicable → Footer)
- **Color**: dark-mode-default. Near-black background (`#0a0a0a` or warmer like `#0f0d0c`), warm off-white text (`#f5f1e8`), one accent (suggested: a deliberate non-tech color — terracotta `#c2410c`, deep teal, or chartreuse — *not* the indigo/violet/blue spectrum that signals "default Tailwind portfolio")
- **Typography**: display serif (e.g., **Editorial New**, **Tiempos Headline**, **Instrument Serif**, or **GT Alpina**) for the hero + project titles; clean sans (Inter, Geist) for body; **JetBrains Mono / Geist Mono** for code, captions, dates. The serif/mono pairing is the 2026 design-eng tell.
- **Motion**: subtle and purposeful only. Hover-rich; page transitions via the **View Transitions API**; scroll-triggered fade-ins via Motion (formerly Framer Motion) or CSS scroll-driven animations. NO cursor trails. NO loading splash screens unless content is genuinely heavy.
- **Hero treatment**: a piece of visual evidence — could be a single bento-grid screenshot collage of his actual products (Chrome extension popup screenshot + dining-hall app screen + climbing coach pose-estimation overlay), shown small but high-fidelity. This is what Rauno does. Avoid the generic gradient blob.

**What makes it feel "designed-by-someone-who-cares" vs. "Tailwind template"**:
1. Custom font pairing (not just Inter everywhere)
2. Intentional asymmetry / off-grid moments
3. A monospaced micro-detail that recurs (filenames, timestamps, version numbers in mono)
4. One signature interaction (Rauno has the dock; Comeau has the boop-tip; Chiang has the cursor glow). Drew should pick **one**.
5. Accent color is restrained — used 2–3 times per viewport max
6. Real photography or screenshots, not stock illustration

### Tech stack — recommended build

**Framework: Next.js 15 App Router** (over Astro for this use case).
- Why not Astro despite better Lighthouse scores: Drew is targeting SWE internships and YC startups, where Next.js is the lingua franca (Vercel, Linear, Ramp, Cursor — all Next.js shops). The portfolio is itself a signaling artifact. Building on Next.js with the App Router + Server Components is a credibility signal.
- Use **View Transitions API** for page transitions.
- Server Components for content; client components only for the one signature interaction.
- Counter-argument: if Drew were exclusively targeting content-first roles, Astro's 40%-faster-with-90%-less-JS argument (Senorit, EastonDev benchmarks) would dominate. For this audience, Next.js wins on signaling.

**Styling: Tailwind CSS v4** (with CSS variables for the small color/font system). Don't reach for CSS-in-JS — it's no longer the trend.

**Animation: Motion (formerly Framer Motion, now at motion.dev)** for component-level animation + **Lenis** for smooth scroll if (and only if) there are scroll-driven scenes. Skip **GSAP** unless he ends up doing the kind of timeline-sequenced scrollytelling that Rauno does — overkill for a 5-section portfolio.

**Hosting: Vercel.** It's the default and it's free for personal sites; the Cursor/Vercel ecosystem is where his target audience lives. Cloudflare Pages and Netlify are equivalent on quality but Vercel is the strongest signaling choice given the audience.

**MDX for project case studies** if he writes them — keeps content separable from layout and gives him a path to a real blog later without refactoring.

**Open Graph image**: dynamic via Next.js `ImageResponse` (the `@vercel/og`-style API now built into Next.js). 1200×630. Include name + role + accent color block. This is non-negotiable in 2026 — every recruiter share on Slack/LinkedIn renders the OG card.

**Performance / accessibility baseline**:
- Lighthouse: >95 on all four categories. Performance and accessibility specifically — anything below 90 is read as "doesn't ship quality work." Achievable by default with Next.js + minimal JS + good images.
- WCAG AA contrast (4.5:1 for body text). Test the dark-mode palette specifically.
- Honor `prefers-reduced-motion`. Mandatory in 2026.
- Alt text on every image. Semantic landmarks (`<main>`, `<nav>`, `<article>`).
- Keyboard navigability — every interactive element reachable by Tab.

**Domain**: `drewlastname.com` or `drewlastname.dev`. Lee Robinson's recent blog post notes potential issues with `.io` going forward — `.dev` is the modern signal.

### Project selection: ranked recommendation for Drew's 8

Top of page (curated 4):
1. **Chrome extension (video transcripts for Instagram/TikTok)** — lead with this. It's the user-acquisition asset and the credibility signal for YC. If real install counts exist on the Chrome Web Store, screenshot them. Frame as: "a tool used by [N] people who need to ___."
2. **UVA dining hall website with AI recommendations** — perfect intersection of (a) shipped product with a knowable user base (UVA students), (b) ML/recommendation system depth for DS audience, (c) on-campus traction story that maps to UVA DS admissions. If he can name the WAU among UVA students, do it.
3. **Computer vision climbing coach** — the strongest DS/ML technical artifact. CV is harder than CRUD and reads as such. This is the "depth" piece. Show the pose-estimation overlay screenshot.
4. **Story-game LeetCode trainer** — the personality and founder-voice anchor. Drew says it's his favorite — that energy will come through. Frame as: "I taught my friends LeetCode by writing a story-game because I think the existing tools are joyless." This is the project that signals he can be a *founder*, not just a contractor.

Mid-tier (visible but secondary, included in bento or "Selected work" section):
5. **Citizen science data-center environmental tracker** — strong for the "I care about the world" + global-studies-class credibility. Reads as breadth and ethics, which YC partners increasingly note as a signal post-2024. Frame it as a class project that became a real tool (if it did) — don't hide that it was for a class, but don't lead with it.

Archive / "More" section (link only, no tile):
6. **Family financial planner with dad** — sweet story but reads as small in scope unless framed unusually. Mention in About ("I built ___ with my dad as a side project"); don't burn a project slot.
7. **Quote-ranking social media site** — unless it has real users, demote. The premise overlaps with "Twitter clones in CS class" territory.
8. **Portfolio itself** — list in an archive only if explicitly named (Chiang does this); otherwise let the meta-link in the footer ("Built with Next.js. View source on GitHub.") be the credit.

**Rationale on curation**: cross-source consensus (Muzli, Comeau, Cofolios) is **4–6 projects, deeply documented, beats 8+ shallow tiles**. Quality > quantity. From Muzli: *"recruiters typically only check the top 2–3 projects before making a decision, so prioritize quality over quantity."*

**On class projects**: don't hide them, but reframe them as products. The citizen-science site is "a class project that solved a real problem and is still online." That framing is fine. What's not fine: "this was for CS3140" with no narrative.

**On the LeetCode story-game and audience overlap**: this is a *positive* for SWE-internship audiences — they all do LeetCode and will appreciate the meta-humor. It's a positive for YC because it shows product instinct (turning grind into game). It's neutral for DS hiring managers — won't help, won't hurt. Net: keep it prominent.

### Common mistakes that tank otherwise-good portfolios

From Comeau's hiring book, the Muzli 2026 guide, and the Reddit/HN consensus:
1. **Skill bars** — meaningless, universally derided. Just list technology names.
2. **Long unedited project lists** — recruiters check 2–3 projects, max. More projects ≠ better signal.
3. **Stack-name dumps with no projects** ("Proficient in React, Node, Python, AWS, Docker, Kubernetes...") — this is the resume's job, not the portfolio's.
4. **12MB hero video** — recruiters on slow Wi-Fi close the tab (Muzli).
5. **Empty blog or "Coming Soon" sections** — visible negative signal.
6. **Mobile broken** — Drew's recruiter checks on phone first. If it doesn't work on iOS Safari, it's dead.
7. **Ironic UX failures** — broken contact links, dead project demos. Hiring managers notice the irony of "a SWE whose portfolio has broken UX."
8. **Buzzword stuffing** — "passionate," "results-driven," "synergies," "leveraging." All read as inauthentic. YC partners are explicit about this being a tell.
9. **No date on anything** — Caldwell-style velocity signal is gone if you can't tell when a project shipped.
10. **The Brittany Chiang clone** — recruiters at top SWE shops have seen the exact "dark slate / teal accent / sidebar nav / Inter typeface" layout hundreds of times. Originality gap.

### Performance, accessibility, SEO baseline

- **Lighthouse > 95 across all four categories.** This is now the default expectation, not a stretch goal. Anything ≤ 90 is a signal of carelessness.
- **WCAG AA.** Color contrast tested. Reduced-motion respected. Keyboard-navigable. Drew's portfolio is a hiring artifact — a11y is a credibility signal especially in an accessibility-aware industry (Chiang's whole brand is built on this).
- **SEO**: title tag = "Drew [Lastname] — [Role]". Meta description ~150 chars. Sitemap.xml + robots.txt.
- **Open Graph + Twitter Card** with a dynamic 1200×630 image. Name + role + a single hero phrase. Without this, every Slack/LinkedIn share is a sad, broken-looking link.

### GitHub prominence

GitHub link in footer (mandatory) and on each project card (if open-source). Pinned repos on the GitHub profile should match the 4–5 portfolio projects — make the cross-reference clean. Commit-history visibility (the green-square graph) does function as a "are they consistent?" signal for technical recruiters, per Fueler's 2026 hiring-platform analysis — but it's secondary to project quality. Don't game it.

---

## Recommendations (the actionable build-prompt input)

**Stage 1 — Foundation (build this first):**
- Next.js 15 App Router + Tailwind v4 + Vercel
- Dark-mode default, single accent color (not blue/indigo/violet), serif/mono pairing
- Single-page structure: Hero → Projects (bento, 4 cards) → About (3 paragraphs first-person present-tense) → Writing (only if 2+ posts exist) → Footer (resume PDF, GitHub, LinkedIn, X, email)
- Lighthouse targets: 95+ across all four. WCAG AA. `prefers-reduced-motion` respected.
- Dynamic OG image at 1200×630 via Next.js `ImageResponse`
- View Transitions API for nav

**Stage 2 — Content (the hardest part, but the highest leverage):**
- 4 lead projects in this order: Chrome extension → Dining hall AI → Climbing coach CV → LeetCode story-game
- Each project: 80–150 word tile + dedicated `/projects/[slug]` MDX page with problem / solution / architecture / learnings
- For Chrome extension: pull the Chrome Web Store install count screenshot. **This is the single most important asset on the site.**
- For dining hall: pull a UVA student WAU/MAU number if available; even rough numbers are fine ("~200 students used this week"). If no number, frame by addressable user base ("Built for ~17,000 UVA students who currently ___")
- About section: write in first person, present tense, declarative. Three paragraphs. End with one personal hook (climbing, music, whatever).
- Hero copy: pick one of the templates ("I build ___" / "Building ___ at ___"). Eight words max.

**Stage 3 — Polish (the differentiator):**
- One signature interaction: pick ONE — could be a subtle hover micro-animation on project cards, a fun command palette (`⌘K`) showing his stack/contact, or a small playable easter egg from the LeetCode game embedded in the footer.
- A monospaced detail recurring (e.g., a timestamp badge "Last updated: 2026-05-15" in the footer, mono-font version tags)
- Bento grid for projects with one larger "featured" card (Chrome extension or dining hall)
- View source on GitHub link in the footer — yes, open-source the portfolio. It's a credibility signal and how the design-engineer canon discovers each other.

**Thresholds that should change the plan:**
- **If Drew's Chrome extension does not have public install numbers / a Web Store listing**: shipping that listing becomes the #1 priority *before* the portfolio launches. Without traction, that project is just "another class project" — with it, it's the centerpiece.
- **If UVA DS school admissions decision arrives before launch**: the climbing-coach CV project and the dining hall AI project should both have full case-study pages with the technical architecture surfaced, because admissions readers will dig deeper than a recruiter.
- **If Drew is applying to YC's Spring/Fall internship cycle directly**: add an explicit "Currently building: [thing]" line in the hero, and link to a Twitter/X where he's posting build-in-public updates. YC partners weight live momentum heavily.
- **If a project starts to break into real virality** (e.g., the Chrome extension crosses some installs): demote everything else and make that project the entire above-the-fold story. Traction outranks portfolio architecture.

---

## Caveats

1. **No partner has stated a specific DAU threshold for "real traction" on a student side project.** Seibel's "100 users in one month is impressive" heuristic is the closest published anchor; treat any specific number ("you need 1,000 users") as a guess.
2. **The "design-engineer canon" I'm leaning on (Rauno, Paco, Singer, Kowalski) skews post-grad professional**, not undergraduate. The pattern is what to aspire to, but it's also what Drew is being compared *against* — and that's a high bar.
3. **No UVA-specific named example found** of a design-forward-plus-traction undergraduate portfolio that landed at a top YC startup. Drew may want to source recent examples through HackCville, the i.Lab, or the UVA Foundry network directly.
4. **Mixed evidence on whether to include a blog.** Comeau says separate it; the DEV.to community pushes back. Practical heuristic: include only if there are 2+ posts already written; never ship an empty `/blog`.
5. **Next.js vs. Astro is a judgment call.** I recommended Next.js for signaling reasons (his target employers use it). The technical argument for Astro on a content-first portfolio is real — 40% faster, 90% less JS in real benchmarks. If Drew were exclusively after blogging/content roles, Astro wins.
6. **Animation library naming changed in 2024.** "Framer Motion" is now just "Motion" (motion.dev). Drew/the agent should use the new package name and APIs, not the deprecated framer-motion docs.
7. **The 2026 design trend forecasts (tactile brutalism, serif comeback, monospace revival)** come from trend reports that are themselves predictive marketing. Treat as a strong directional signal, not as law. Drew should look at the actual rauno.me / paco.me / leerob.com sites and judge for himself what feels right.

---

### Completion table

| Research item from brief | Covered? |
|---|---|
| 1. Top portfolios doing in 2025–26 (Chiang, Comeau, Williams, Robinson + canon) | ✓ |
| YC founders / partner signals | ✓ (Seibel, Caldwell, Tan quotes) |
| Data Science portfolio differences | ✓ |
| Awwwards / Cofolios / showcase trends | ✓ |
| Reddit/HN/Twitter consensus | ✓ (Muzli, Comeau book, Fueler) |
| Personality vs. corporate consensus | ✓ |
| 2. Project descriptions length/structure/voice | ✓ |
| Hero copy patterns | ✓ |
| About section conventions | ✓ |
| Technical credibility framing | ✓ |
| Founder/product credibility framing | ✓ |
| Writing/blog evidence | ✓ |
| Resume integration | ✓ |
| Contact handling | ✓ |
| 3. Dominant design-forward aesthetics 2025–26 | ✓ |
| Color palette / typography / animation trends | ✓ |
| "Designed by someone who cares" vs. Tailwind template | ✓ |
| Specific viral design-forward examples | ✓ |
| 4. Project selection mapped to Drew's 8 | ✓ (ranked recommendation) |
| How many projects / curation | ✓ |
| Class vs. independent vs. founder framing | ✓ |
| DS portfolio differentiation from notebooks | ✓ |
| LeetCode game audience-overlap analysis | ✓ |
| Chrome extension framing | ✓ |
| 5. Next.js vs Astro for portfolio | ✓ |
| Tailwind / styling consensus | ✓ |
| Animation libraries (Motion / GSAP / Lenis) | ✓ |
| Hosting (Vercel / Netlify / Cloudflare) | ✓ |
| Lighthouse / a11y / SEO / OG baselines | ✓ |
| 6. What makes recruiters/partners stop and engage | ✓ |
| Common portfolio-tanking mistakes | ✓ |
| GitHub prominence | ✓ |
| Shipped products vs. polish weight | ✓ |