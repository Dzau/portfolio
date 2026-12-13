# Portfolio Writing & Voice Guide

The reusable voice spec for **every word** on zauel-portfolio.netlify.app — hero, About,
project tiles, case studies, status notes, footer. If you're writing or
editing copy on this site, follow this. It exists so the site keeps reading
like one sharp human across every page, and so the About section can be
retargeted per audience without losing the voice.

Source of truth for facts: Drew's facts sheet and story bank (kept with his
internship materials, not in this repo). `lib/about.ts`, `lib/projects.ts` and
`lib/site.ts` must match them. Never invent biographical or traction facts,
never use an item marked [CONFIRM], and never bring back the cut figures
(SBA ~50% throughput, WeTrade 92% / 6% / 4%). If a number isn't on the facts
sheet, don't write it.

> **Note (2026-12-13):** the examples in sections 2–7 predate the December
> facts pass. They quote claims that are no longer on the site ("first-year",
> "Botball 10th", UVA Dine's "~17,000 students", 2026 internship targets).
> Use them for voice and structure only, never for facts.

---

## 1. The voice in one paragraph

First person, present tense, declarative. Verbs of making, not adjectives of
self-praise. Concrete nouns — users, dates, model architectures, place
finishes — carry the credibility; adjectives don't. Short paragraphs, short
sentences, no throat-clearing. It should read like a builder explaining what
they shipped to another builder, not like a LinkedIn summary or a cover
letter. Every shipped artifact gets a date.

This is the register of the 2026 design-engineer canon (Paco Coursey, Lee
Robinson, Emil Kowalski, Rauno Freiberg): "I work on X. I build Y." Thematic,
not chronological. Confident because it's specific, not because it's loud.

---

## 2. Hard rules

- **First person, present tense.** "I build," "I ship," "I run." Past tense
  only for dated, finished things ("shipped May 2025," "ran the team to 10th").
- **Declarative.** State what is. No hedging ("I try to," "I'm hoping to"),
  no hype ("game-changing," "next-level").
- **Concrete nouns over adjectives.** "~17,000 UVA students," "an LSTM that
  fuses technical signals with news-sentiment NLP," "10th at the international
  tournament in 2024" — not "impactful," "robust," "scalable," "powerful."
- **Date every shipped artifact.** A reader should be able to tell *when*
  from the copy or the adjacent status note. Velocity is a signal; undated
  work throws it away.
- **No personal-hook section.** Per Drew's explicit instruction, the About
  section is the work and the throughline only — no hobbies/personal
  paragraph, no "outside code" stat. Climbing may appear *only* as the reason
  CruxCoach exists (on the CruxCoach case study), never as an About personal
  beat.
- **Honesty over inflation.** Drew is in the UVA B.S. Data Science program
  (Aug 2025 – May 2029 expected). State the degree and graduation year as the
  facts sheet does; never invent a city, class standing, GPA, or user numbers.

### Banned words

Never use, anywhere on the site:

> passionate · results-driven · leveraging / leverage · revolutionize ·
> disrupt · synergy · world-class · cutting-edge · innovative · motivated ·
> dynamic · fast-paced · detail-oriented · "love coding"

Also avoid the softer cousins: *seamless, robust, scalable, impactful,
powerful, state-of-the-art, passion project, bleeding-edge, ninja/rockstar,
journey* (as in "my coding journey"). These read as filler to technical
reviewers and YC partners alike — to them, marketing-speak is noise.

---

## 3. Hero copy pattern

Three-to-eight-word, present-tense, verb-of-making statement, plus one
concrete subline naming what's shipping *now*.

- Pattern: `[verb-ing] [concrete thing] [optional: at/for whom].`
- Canon references: "Crafting interfaces. Webmaster at Linear." (Coursey);
  "I'm a developer and writer. I work at Cursor teaching about AI." (Lee
  Robinson); "I build my ideas." (Singer).
- Current site hero: *"Building software at the intersection of data and
  design."* + subline naming the two live projects. Keep it that shape. If
  the hero changes, it stays ≤ 8 words and names making, not aspiring.

The subline should always point at a **currently shipping** named project
with the verb in present continuous ("Currently shipping X and Y").

---

## 4. Project one-liner formula

Every project tile follows: **problem → solution → tech → traction → date.**

`oneLine` = the problem-and-solution in one or two sentences, in plain
language a non-specialist understands.
`notable` = the one engineering or modeling choice worth bragging about,
stated as a fact, not a boast.
`tags` = the stack, named (no logos-without-labels, no skill bars).
`statusNote` = traction or state, **with a date**.

Good (from the live site):

> **UVA Dine** — "AI dietitian for UVA dining halls. Pick a goal —
> high-protein, low-cal, balanced — get today's best three picks."
> notable: "Reverse-engineered the CampusDish JSON endpoint and rate-cached
> it server-side so menus survive the lunch rush."
> audience: "~17,000 UVA students on a meal plan" · statusNote: "Launching
> fall 2026"

That tile does all five: problem (what to eat), solution (three picks per
goal), tech (CampusDish reverse-engineering, server cache), traction
(addressable user base), date (fall 2026). Copy that structure.

If a project has no users yet, frame it by the **addressable problem**
("Built for ~17,000 UVA students who currently do X by hand"), never by the
stack alone.

---

## 5. Status-note conventions

`statusNote` is the small mono line that carries the velocity signal. It is
always one short clause, and it always implies *when*.

- Shipped & done: `"Shipped May 2025"`, `"Best Web Hack, HackTJ 2024"`
- Live but evolving: `"Last shipped 2026-05-13"`, `"Launching fall 2026"`
- Pre-release: `"In beta with friends at the gym"`, `"Demo playable · Acts
  2–5 in production"`
- Honest about scope: `"Built as a class final, kept online because the
  problem is live"`, `"~55% to v1"`

Rules: use real dates (`YYYY-MM` or `YYYY-MM-DD` in mono contexts, or a
plain "May 2025"). Never write "Coming soon" with no date, never ship an
empty section, never imply more polish than exists. Honest-about-scope notes
("class final, kept online") are *good* — they show judgment, not weakness.

---

## 6. About-section structure per audience

The About section is **two tight paragraphs + a four-cell mono stat strip**.
No personal hook. Copy lives in `lib/about.ts` as structured data; the
component is audience-agnostic and just renders whichever block is imported.
Swap audiences by changing one import line in `components/About.tsx`.

**Paragraph 1 — who / where / what now + velocity.** First-year at UVA,
what he builds (deployed products, framed for the audience), the 2–3 things
shipping right now with one concrete detail each. Lead with the fact that
he's a first-year — the velocity is the point.

**Paragraph 2 — the throughline + track record.** The pre-college dated
record (WeTrade May 2025, Botball 10th international 2024, HackTJ 2024 Best
Web Hack), then the one-sentence throughline that ties past to present.

**Stat strip — four real cells.** `Now` / `Focus` / `Track record` /
`Looking for`. True values only. No "Outside code."

### Audience weighting

| Audience | What leads in para 1 | `Focus` / `Looking for` |
|---|---|---|
| **Data Science** (primary) | "deployed AI and data products — not notebooks"; modeling story; able to *explain why it works* | Deployed AI/data products · Data Science internships, 2026 |
| **SWE internship** (backup) | architecture and engineering choices (browser-side frame extraction, MV3 loop, server rate-cache) | Full-stack products, shipped · SWE internships, 2026 |
| **UVA DS admissions** (tertiary) | same DS block — admissions readers dig deeper, so the case-study pages carry the depth; the About stays the DS variant | (use the DS block) |

DS reviewers spend ~3 minutes and reward end-to-end deployed products and
clear explanation over Kaggle/notebook work; storytelling is a rising
hiring signal. The DS About must make Drew read as someone who ships
deployed ML/data products and can explain them — never as someone who runs
sklearn in a notebook. The SWE variant keeps every fact but leads with the
engineering decision instead of the model.

---

## 7. Before / after (drawn from this site)

**About eyebrow**
- Before: `UVA · Class of 2028 · Charlottesville` — fabricated class year
  and city, and a class year isn't a credential.
- After: `First-year · UVA Data Science` — true, and the first-year fact is
  the velocity signal.

**About, opening line**
- Before: "I'm a second-year at UVA studying Data Science and Computer
  Science. I spend most of my time shipping side projects…" — wrong year,
  "side projects" undersells.
- After: "I'm a first-year at the University of Virginia studying Data
  Science. I build and ship deployed AI and data products — not notebooks."
  — true, and frames against the DS-reviewer bar in one sentence.

**About, personal paragraph**
- Before: "I climb a lot… Outside code I'm usually at the gym, on a
  sandstone slab somewhere, or talking my way into a kitchen — I cook
  seriously." — fabricated (cooking), and an unwanted personal hook.
- After: *deleted.* The throughline sentence does the closing work:
  "model the problem, ship the thing, watch how people use it, and be able
  to explain exactly why it works."

**Stat cell**
- Before: `Outside code → Climbing · Cooking` — fabricated and off-brief.
- After: `Track record → HackTJ '24 Best Web Hack · Botball 10th intl` —
  real, dated, work-relevant.

**Generic project line (illustrative)**
- Before: "A cutting-edge, robust app leveraging AI to revolutionize how
  students eat." — five banned words, zero facts.
- After: "AI dietitian for UVA dining halls… Reverse-engineered the
  CampusDish JSON endpoint and rate-cached it server-side so menus survive
  the lunch rush." — one concrete mechanism beats five adjectives.

---

## 8. Quick checklist before shipping any copy

- [ ] First person, present tense, declarative
- [ ] Zero banned words (run the §2 list)
- [ ] Every shipped artifact has a date or dated status note
- [ ] Concrete nouns/numbers carry the claim, not adjectives
- [ ] No personal-hook content in About
- [ ] Facts cross-checked against `lib/projects.ts` / `lib/about.ts` —
      nothing invented, nothing rounded up
- [ ] Reads like a builder talking to a builder, not a cover letter

---

## Sources

Research synthesized (not copied) from:

- **Design-engineer voice canon:** paco.me (Paco Coursey, Linear);
  leerob.com/about (Lee Robinson, Cursor); emilkowal.ski (Emil Kowalski,
  Linear); rauno.me (Rauno Freiberg, Vercel) — observed for brevity,
  present-tense first-person register, thematic-not-chronological structure.
- **Data Science portfolio guidance:** Dataquest, "Build a Data Science
  Portfolio" (hiring managers review in ~3 minutes; documentation and
  communication weighted); Andres Vourakis, "Ultimate Guide to Building a
  Data Science Portfolio That Lands Interviews," Data Science Collective /
  Medium, 2025 (Kaggle/passion-project-only portfolios fail to stand out;
  deployment awareness and clear insight communication are rising signals);
  Natassha Selvaraj / KDnuggets (deployed interactive apps over GitHub-only
  repos; storytelling).
- **Hiring-manager portfolio prescription:** Josh Comeau, *Building an
  Effective Dev Portfolio* (About should read like a person not a robot;
  skill bars are meaningless; name technologies plainly).
- **YC partner signals (via `docs/spec.md`):** Michael Seibel and Dalton
  Caldwell on time-velocity as the core signal; Paul Graham / Harjeet
  Taggar on partners being immune to marketing-speak — hence the dated
  artifacts and the banned-word list.
