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
// Audience: Summer 2027 data science internships. Every fact here is from
// Drew's facts sheet (resume v4) or story bank; anything marked [CONFIRM]
// there stays off the site. Leads with the research role, as the DS resume
// does, then the SBA internship, then the projects.

export const aboutDataScience: AboutCopy = {
  eyebrow: "B.S. Data Science · UVA · May 2029",
  paragraphs: [
    {
      body: "I study Data Science at the University of Virginia (B.S. expected May 2029, GPA 3.7). I'm a research assistant in UVA Global Studies with Prof. Tayyab Safdar, building an original dataset of Chinese ambassadors and chargés d'affaires across the Global South from 2008 to the present. I code how their engagement with military, political and economic elites shifted, run the literature review, scale the coding with LLM-assisted extraction, and test for structural breaks at the 2008 crisis, the BRI and COVID. I'm also a Data Science Ambassador for the School of Data Science.",
    },
    {
      body: "In summer 2024 I interned at the U.S. Small Business Administration. I wrote a 40-page AI integration proposal spanning 6 federal agencies (projected 35% reduction in manual review time) and led the agency's first AI system, improving document processing across 3 workflows; the credit assessment streamlining was adopted by the SBA Office of Capital Access.",
    },
    {
      body: "I also build data tools. {0} is a citizen-science platform on React, Supabase, PostGIS and Leaflet where residents document data-center impacts with geotagged photo and audio evidence; it serves a 41-organization coalition for Virginia SCC filings and zoning hearings. {1}, a team research project at TJHSST, paired an LSTM on 4 technical indicators with news sentiment from 4M+ articles and ran in live paper trading. Through DSSD I build pro-bono data tools for UVA Sustainability and the UVA Biocomplexity Institute.",
      links: [
        { text: "DataWatch VA", href: "#work" },
        { text: "WeTrade", href: "#work" },
      ],
    },
  ],
  stats: [
    { label: "Now", value: "Research Assistant, UVA Global Studies" },
    { label: "Studying", value: "B.S. Data Science · GPA 3.7" },
    { label: "Experience", value: "Intern, U.S. SBA (2024)" },
    { label: "Looking for", value: "Summer 2027 internships" },
  ],
};

// --- BACKUP: SWE internships -----------------------------------------------
// Same facts, weighted for SWE reviewers: the builds lead, as on the SWE
// resume. Swap by changing one import line in components/About.tsx.

export const aboutSweInternship: AboutCopy = {
  eyebrow: "B.S. Data Science · UVA · May 2029",
  paragraphs: [
    {
      body: "I study Data Science at the University of Virginia (B.S. expected May 2029, GPA 3.7) and build full-stack and on-device tools. {0} is a citizen-science platform on React, Supabase, PostGIS and Leaflet where residents document data-center impacts with geotagged photo and audio evidence. It integrates EPA AirNow and OpenWeatherMap across 4 data pipelines and serves a 41-organization coalition for Virginia SCC filings and zoning hearings through a privacy-controlled export pipeline. CruxCoach uses MediaPipe and OpenCV to track 33 skeletal landmarks per frame and generate climbing training plans. The {1} is an offline PWA, in vanilla JS and Capacitor, that auto-scores rifle targets on-device with Otsu thresholding, blob detection and transform fitting.",
      links: [
        { text: "DataWatch VA", href: "#work" },
        { text: "Riflery Scoring Trainer", href: "#work" },
      ],
    },
    {
      body: "I'm a research assistant in UVA Global Studies, scaling the coding of an original diplomatic dataset with LLM-assisted extraction, and a Data Science Ambassador for the School of Data Science. In summer 2024 I interned at the U.S. Small Business Administration, where I wrote a 40-page AI integration proposal spanning 6 federal agencies (projected 35% reduction in manual review time) and led the agency's first AI system, improving document processing across 3 workflows. At TJHSST I was president of Botball Robotics, leading 15+ students building C/C++ autonomous robots; we placed 4th of 48 at the International Botball Tournament (GCER). My team won Best Web Hack at HackTJ 2024.",
    },
  ],
  stats: [
    { label: "Now", value: "Research Assistant, UVA Global Studies" },
    { label: "Studying", value: "B.S. Data Science · GPA 3.7" },
    { label: "Experience", value: "Intern, U.S. SBA (2024)" },
    { label: "Looking for", value: "Summer 2027 internships" },
  ],
};
