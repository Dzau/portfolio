import type { Project } from "@/types/project";

// Every claim here comes from Drew's facts sheet (resume v4) or story bank.
// No metric, date or status goes in unless it is on one of those. Private
// repos (DataWatch_VA, cruxcoach, …) get no GitHub link.

export const projects: Project[] = [
  // --- Featured (bento grid) ---------------------------------------------
  {
    slug: "datawatch-va",
    title: "DataWatch VA",
    subtitle: "Citizen-science platform · civic tech",
    oneLine:
      "A citizen-science platform where residents document data-center impacts with geotagged photo and audio evidence.",
    notable:
      "It integrates EPA AirNow and OpenWeatherMap across 4 data pipelines, and serves a 41-organization coalition for Virginia SCC filings and zoning hearings through a privacy-controlled export pipeline.",
    tags: ["React", "Supabase", "PostGIS", "Leaflet"],
    tier: "featured",
    featured: "large",
    links: [
      {
        label: "Live",
        href: "https://nova-data-center-imp-02en.bolt.host",
        kind: "live",
      },
    ],
  },
  {
    slug: "riflery-scoring-trainer",
    title: "Riflery Scoring Trainer",
    subtitle: "Offline PWA · on-device scoring",
    oneLine:
      "An offline PWA that auto-scores rifle targets on-device with Otsu thresholding, blob detection and transform fitting.",
    tags: ["Vanilla JS", "Capacitor", "PWA"],
    tier: "featured",
    featured: "standard",
    links: [
      {
        label: "Live",
        href: "https://dzau.github.io/riflery_scoring_practice/",
        kind: "live",
      },
      {
        label: "GitHub",
        href: "https://github.com/Dzau/riflery_scoring_practice",
        kind: "github",
      },
    ],
  },
  {
    slug: "cruxcoach",
    title: "CruxCoach",
    subtitle: "Climbing pose analysis",
    oneLine:
      "Climbing pose analysis that tracks 33 skeletal landmarks per frame and generates training plans.",
    tags: ["MediaPipe", "OpenCV"],
    tier: "featured",
    featured: "standard",
    links: [],
  },
  {
    slug: "wetrade",
    title: "WeTrade",
    subtitle: "Team research project · TJHSST",
    oneLine:
      "An LSTM on 4 technical indicators plus news sentiment from 4M+ articles, deployed to live paper trading with automated position sizing and risk controls.",
    tags: ["PyTorch", "LSTMs", "NLP"],
    date: "2024–25",
    tier: "featured",
    featured: "standard",
    // GitHub link held back: the public Dzau/wetrade README still states a
    // live-trading profit figure and calls it HFT. Re-add once Drew updates it:
    // { label: "GitHub", href: "https://github.com/Dzau/wetrade", kind: "github" }
    links: [],
  },
  {
    slug: "penguins-etl",
    title: "penguins-etl",
    subtitle: "Containerized ETL pipeline · UVA DS 2022",
    oneLine:
      "A containerized ETL pipeline for the Palmer Penguins dataset, tested with pytest and built by a CI workflow.",
    tags: ["Python", "Docker", "pytest", "GitHub Actions"],
    tier: "featured",
    featured: "standard",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Dzau/penguins-etl",
        kind: "github",
      },
    ],
  },

  // --- Selected work & experience (list) ---------------------------------
  {
    slug: "research-assistant",
    title: "UVA Global Studies",
    subtitle: "Research Assistant · Prof. Tayyab Safdar",
    oneLine:
      "Building an original dataset of Chinese ambassadors and chargés d'affaires across the Global South (2008 – present), coding how their engagement with military, political and economic elites shifted. I run the literature review, scale the coding with LLM-assisted extraction, and test for structural breaks at the 2008 crisis, the BRI and COVID; the work is extending to U.S. engagement.",
    tags: ["Research", "LLM-assisted extraction", "Structural breaks"],
    date: "Aug 2026 – now",
    tier: "selected",
    links: [],
  },
  {
    slug: "ds-ambassador",
    title: "UVA School of Data Science",
    subtitle: "Data Science Ambassador",
    oneLine: "Represent the B.S. in Data Science program at admissions events.",
    tags: ["Outreach"],
    date: "Sep 2026 – now",
    tier: "selected",
    links: [],
  },
  {
    slug: "sba-ai-internship",
    title: "U.S. Small Business Administration",
    subtitle: "Intern",
    oneLine:
      "Wrote a 40-page AI integration proposal spanning 6 federal agencies (projected 35% reduction in manual review time). Led the agency's first AI system, improving document processing across 3 workflows. Credit assessment streamlining adopted by the SBA Office of Capital Access.",
    tags: ["Applied AI", "Federal", "Process design"],
    date: "Jun – Aug 2024",
    tier: "selected",
    links: [],
  },
  {
    slug: "dssd",
    title: "Data Science for Sustainable Development",
    subtitle: "Data Science Track",
    oneLine:
      "Pro-bono data tools for UVA Sustainability (energy and building data) and the UVA Biocomplexity Institute (geospatial healthcare access, CDC flu forecasting models).",
    tags: ["Pro bono", "Geospatial", "Forecasting"],
    tier: "selected",
    links: [],
  },
  {
    slug: "botball",
    title: "Botball Robotics",
    subtitle: "President · TJHSST",
    oneLine:
      "Led 15+ students building C/C++ autonomous robots; placed 4th of 48 at the International Botball Tournament (GCER).",
    tags: ["Leadership", "C/C++", "Robotics"],
    tier: "selected",
    links: [],
  },
  {
    slug: "wecode",
    title: "WeCode",
    subtitle: "Best Web Hack · HackTJ 2024",
    oneLine:
      "A website that teaches coding and uses AI to adapt lessons to each user's interests and experience. Built in a 24-hour hackathon; won Best Web Hack at HackTJ 2024.",
    tags: ["HTML/CSS", "JavaScript", "Go"],
    date: "2024",
    tier: "selected",
    links: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeatured(): Project[] {
  return projects.filter((p) => p.tier === "featured");
}

export function getSelected(): Project[] {
  return projects.filter((p) => p.tier === "selected");
}

export function getArchive(): Project[] {
  return projects.filter((p) => p.tier === "archive");
}

export function getCaseStudies(): Project[] {
  return projects.filter((p) => p.hasCaseStudy);
}

/** Where a project's card or palette entry should send the reader, if anywhere. */
export function getProjectHref(p: Project): string | undefined {
  if (p.hasCaseStudy) return `/projects/${p.slug}`;
  return (
    p.links.find((l) => l.kind === "live")?.href ??
    p.links.find((l) => l.kind === "github")?.href
  );
}
