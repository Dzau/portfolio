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
      body: "I'm a first-year at the University of Virginia studying Data Science, holding a 4.0. I build and ship deployed AI and data products — not notebooks. In summer 2024 I was the AI Integration Intern at the U.S. Small Business Administration, where I authored a 40-page AI-integration proposal for fraud detection spanning 6 federal agencies and led the agency's first AI-integration initiative — projected to cut manual review time ~35% and lift document-processing throughput ~50% across 3 workflows, with the framework adopted by SBA's Office of Capital Access. Since then I built {0}, a full-stack civic-tech platform on React, Supabase, PostGIS, and Leaflet that auto-attaches EPA AirNow AQI and OpenWeatherMap wind data to citizen reports; it's deployed live, equips a 41-organization coalition for Virginia SCC filings and zoning proceedings, and I presented it at the UVA Global Futures Symposium.",
      links: [{ text: "DataWatch VA", href: "#work" }],
    },
    {
      body: "The modeling work has measured results. CruxCoach is an AI climbing-analysis app whose pipeline runs MediaPipe pose estimation, tracking 33 skeletal landmarks per frame, against a training engine grounded in published climbing research from Eva Lopez, Lattice Training, and Anderson & Anderson. {0}, shipped May 2025, is a PyTorch LSTM that fuses MACD, RSI, OBV, and SMA with news-sentiment NLP over a scraper that has analyzed 4M+ financial articles — 62% directional accuracy in backtesting and 4% profit in its first week of live paper trading. On UVA's MARS team I was the computer engineer for the 2025 NASA Lunabotics Challenge, where we placed 5th of 35 universities. As president of the TJHSST {1} club I led the team to 4th at the GCER international competition in 2024, and my team won Best Web Hack at HackTJ 2024 with {2}. The throughline hasn't changed: model the problem, ship the thing, watch how people use it, and be able to explain exactly why it works.",
      links: [
        { text: "WeTrade", href: "#work" },
        { text: "Botball", href: "#selected" },
        { text: "WeCode", href: "#selected" },
      ],
    },
  ],
  stats: [
    { label: "Now", value: "First-year · UVA Data Science" },
    { label: "Focus", value: "Applied ML / data products, deployed" },
    {
      label: "Experience",
      value: "AI Integration Intern, U.S. SBA",
    },
    { label: "Looking for", value: "Data Science internships, 2026" },
  ],
};

// --- BACKUP: SWE internships -----------------------------------------------
// Same facts, weighted for SWE reviewers: architecture and engineering
// choices lead instead of the modeling story. Swap by changing one import
// line in components/About.tsx.

export const aboutSweInternship: AboutCopy = {
  eyebrow: "First-year · UVA Data Science",
  paragraphs: [
    {
      body: "I'm a first-year at the University of Virginia studying Data Science, holding a 4.0. I ship full-stack products with real users and care about the systems underneath. {0} is a civic-tech platform I built end to end on React, Supabase, PostGIS, and Leaflet: it ingests citizen reports and auto-attaches EPA AirNow AQI and OpenWeatherMap wind data on submission, runs spatial queries in Postgres, and is deployed live serving a 41-organization coalition for Virginia SCC filings and zoning proceedings — I presented it at the UVA Global Futures Symposium. In summer 2024, as the AI Integration Intern at the U.S. Small Business Administration, I authored a 40-page AI-integration proposal for fraud detection across 6 federal agencies and led the agency's first AI-integration initiative; it's projected to cut manual review time ~35% and lift document-processing throughput ~50% across 3 workflows, and the framework was adopted by SBA's Office of Capital Access.",
      links: [{ text: "DataWatch VA", href: "#work" }],
    },
    {
      body: "The build loops are agentic and the engineering shows. CruxCoach runs a MediaPipe pose-estimation pipeline that tracks 33 skeletal landmarks per frame and scores technique against a training engine grounded in published climbing research. {0}, shipped May 2025, is a PyTorch LSTM fusing MACD, RSI, OBV, and SMA with news-sentiment NLP, fed by a scraper that has analyzed 4M+ financial articles — 62% directional accuracy in backtesting and 4% profit in its first week of live paper trading. On UVA's MARS team I was the computer engineer for the 2025 NASA Lunabotics Challenge, where we placed 5th of 35 universities. As president of the TJHSST {1} club I led the team to 4th at the GCER international competition in 2024, and my team took Best Web Hack at HackTJ 2024 with {2}, built in 24 hours. Stack: React, Next.js, Node, TypeScript, Go, C++, Supabase, Docker, AWS. The throughline: pick a real problem, design the system, ship it, and iterate on how people actually use it — not class projects, not clones.",
      links: [
        { text: "WeTrade", href: "#work" },
        { text: "Botball", href: "#selected" },
        { text: "WeCode", href: "#selected" },
      ],
    },
  ],
  stats: [
    { label: "Now", value: "First-year · UVA Data Science" },
    { label: "Focus", value: "Full-stack products, shipped" },
    {
      label: "Experience",
      value: "AI Integration Intern, U.S. SBA",
    },
    { label: "Looking for", value: "SWE internships, 2026" },
  ],
};
