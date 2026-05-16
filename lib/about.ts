// About-section copy, structured so it can be swapped per audience without
// touching the component. `About.tsx` imports `aboutDataScience` by default
// (Drew's primary audience). To retarget the page at SWE internships,
// change the single import line in `components/About.tsx` from
// `aboutDataScience` to `aboutSweInternship` — nothing else changes.
//
// Voice rules live in /docs/writing-guide.md. Keep it: first-person,
// present-tense, declarative; concrete nouns and dates over adjectives;
// no personal-hook section.

export type AboutLink = {
  /** Text rendered inline inside the paragraph. */
  text: string;
  /** Internal anchor or route, e.g. "/projects/cruxcoach" or "#selected". */
  href: string;
};

export type AboutParagraph = {
  /**
   * Paragraph text. Use `{0}`, `{1}`, … placeholders where an inline link
   * should be substituted, matched positionally against `links`.
   */
  body: string;
  /** Inline links substituted into the placeholders, in order. */
  links?: AboutLink[];
};

export type AboutStat = {
  label: string;
  value: string;
};

export type AboutCopy = {
  /** Mono eyebrow under the "About" heading. Real, current facts only. */
  eyebrow: string;
  paragraphs: AboutParagraph[];
  stats: AboutStat[];
};

// --- PRIMARY: Data Science roles / internships -----------------------------
// Audience priority: DS internships (2026) > SWE internships > UVA DS
// admissions. DS reviewers spend ~3 minutes and reward deployed,
// end-to-end products and clear explanation over notebooks. So this copy
// leads with what ships and how it's built, then the throughline + record.

export const aboutDataScience: AboutCopy = {
  eyebrow: "First-year · UVA Data Science",
  paragraphs: [
    {
      body: "I'm a first-year at the University of Virginia studying Data Science. I build and ship deployed AI and data products — not notebooks. Right now that's an AI dining-hall recommender for ~17,000 UVA students built on a reverse-engineered CampusDish feed, {0}, a vision-model climbing coach that scores technique from browser-extracted video frames, and {1}, a Chrome extension that runs Whisper output through a multi-pass Claude critic loop. Each one is a working pipeline with a user-facing front end, dated and online.",
      links: [
        { text: "UVA Dine", href: "/projects/uva-dine" },
        { text: "Audio Transcriber", href: "/projects/audio-transcriber" },
      ],
    },
    {
      body: "Before college I built models that did real work. {0}, shipped May 2025, is an automated long-term trading system — an LSTM that fuses technical signals with news-sentiment NLP to trade on a multi-month horizon. As president of the TJHSST {1} team I ran us to 10th place at the international tournament in 2024, and my team won Best Web Hack at HackTJ 2024 with {2}. The throughline hasn't changed: model the problem, ship the thing, watch how people use it, and be able to explain exactly why it works.",
      links: [
        { text: "WeTrade", href: "#work" },
        { text: "Botball", href: "#selected" },
        { text: "WeCode", href: "#selected" },
      ],
    },
  ],
  stats: [
    { label: "Now", value: "First-year · UVA Data Science" },
    { label: "Focus", value: "Deployed AI / data products" },
    {
      label: "Track record",
      value: "HackTJ '24 Best Web Hack · Botball 10th intl",
    },
    { label: "Looking for", value: "Data Science internships, 2026" },
  ],
};

// --- BACKUP: SWE internships -----------------------------------------------
// Same facts, weighted for SWE reviewers: architecture and engineering
// choices lead instead of the modeling story. Swap by changing one import
// line in components/About.tsx.

export const aboutSweInternship: AboutCopy = {
  eyebrow: "First-year · UVA Computer Science & Data Science",
  paragraphs: [
    {
      body: "I'm a first-year at the University of Virginia. I ship full-stack products with real users and care about the engineering underneath. {0} is an AI dining-hall recommender on a reverse-engineered CampusDish JSON feed, server-rate-cached so menus survive the lunch rush; {1} extracts video frames in the browser and sends only four stills to a vision model, so there's no server-side video pipeline; {2} is an MV3 Chrome extension that orchestrates a critic → fixer → verifier loop over Whisper output. Next.js, TypeScript, and Python, each one dated and deployed.",
      links: [
        { text: "UVA Dine", href: "/projects/uva-dine" },
        { text: "CruxCoach", href: "#work" },
        { text: "Audio Transcriber", href: "/projects/audio-transcriber" },
      ],
    },
    {
      body: "I've been shipping for years. {0}, from May 2025, is an automated trading system built around an LSTM that combines technical analysis with news-sentiment NLP. I ran the TJHSST {1} team to 10th place at the international tournament in 2024, and my team took Best Web Hack at HackTJ 2024 with {2}, built in 24 hours. The throughline: pick a real problem, design the system, ship it, and iterate on how people actually use it — not class projects, not clones.",
      links: [
        { text: "WeTrade", href: "/projects/wetrade" },
        { text: "Botball", href: "#selected" },
        { text: "WeCode", href: "#selected" },
      ],
    },
  ],
  stats: [
    { label: "Now", value: "First-year · UVA CS & Data Science" },
    { label: "Focus", value: "Full-stack products, shipped" },
    {
      label: "Track record",
      value: "HackTJ '24 Best Web Hack · Botball 10th intl",
    },
    { label: "Looking for", value: "SWE internships, 2026" },
  ],
};
