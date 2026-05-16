import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "audio-transcriber",
    title: "Audio Transcriber",
    subtitle: "Chrome extension · AI agent",
    oneLine:
      "Multi-pass AI agent that critiques and corrects Whisper output. A Chrome extension I use daily.",
    notable:
      "Most transcription tools do single-pass cleanup or none. This runs a critic → fixer → verifier loop against Whisper output to dedupe loops, strip hallucinations, and correct misheard words.",
    tags: ["Chrome MV3", "Groq Whisper v3", "Claude Sonnet 4.6", "Web Audio"],
    status: "in-progress",
    statusNote: "Last shipped 2026-05-13",
    date: "2026-05",
    tier: "featured",
    featured: "large",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
    hasCaseStudy: true,
  },
  {
    slug: "uva-dine",
    title: "UVA Dine",
    subtitle: "Nutrition recommender",
    oneLine:
      "AI dietitian for UVA dining halls. Pick a goal — high-protein, low-cal, balanced — get today's best three picks.",
    notable:
      "Reverse-engineered the CampusDish JSON endpoint and rate-cached it server-side so menus survive the lunch rush.",
    tags: ["Next.js 15", "Claude Haiku 4.5", "CampusDish API", "Vercel"],
    status: "in-progress",
    statusNote: "Launching fall 2026",
    audience: "~17,000 UVA students on a meal plan",
    date: "2026-05",
    tier: "featured",
    featured: "standard",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
    hasCaseStudy: true,
  },
  {
    slug: "cruxcoach",
    title: "CruxCoach",
    subtitle: "Vision-model climbing coach",
    oneLine:
      "Upload a climbing video, get technique feedback from a vision-model coach.",
    notable:
      "Browser-side frame extraction sends 4 stills from the middle 80% of the video to a vision model — no server-side video processing.",
    tags: ["React", "Vite", "Claude vision", "Recharts"],
    status: "in-beta",
    statusNote: "In beta with friends at the gym",
    date: "2026-04",
    tier: "featured",
    featured: "standard",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
  },
  {
    slug: "amber-waves",
    title: "Cyberpunk: Amber Waves",
    subtitle: "Algorithm RPG",
    oneLine:
      "LeetCode-grade problems wrapped inside a 2046 dystopian narrative. Built because the existing interview-prep tools are joyless.",
    notable:
      "Player code runs in an isolated Web Worker against a deep-equality test harness. Algorithm visualizations are pure-function frame builders driven by step state.",
    tags: ["TypeScript", "React", "Web Workers", "Framer Motion", "Tailwind"],
    status: "demo",
    statusNote: "Demo playable · Acts 2–5 in production",
    date: "2026-03",
    tier: "featured",
    featured: "standard",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
  },
  {
    slug: "wetrade",
    title: "WeTrade",
    subtitle: "LSTM trading system",
    oneLine:
      "Automated long-term trading system. LSTM neural network combining technical analysis and news sentiment.",
    notable:
      "Long-horizon investing made accessible to non-professionals — the model trades on a multi-month signal, not a day-trade pattern.",
    tags: ["Python", "TensorFlow", "NLP sentiment", "pandas"],
    status: "shipped",
    statusNote: "Shipped May 2025",
    date: "2025-05",
    tier: "featured",
    featured: "standard",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
  },
  {
    slug: "datawatch-va",
    title: "DataWatch VA",
    subtitle: "Civic tech · citizen science",
    oneLine:
      "Citizen-science web app for Northern Virginia residents to geolocate data-center impact reports for regulatory filings.",
    tags: ["React", "Supabase + PostGIS", "MediaDevices", "EPA AirNow"],
    status: "shipped",
    statusNote:
      "Built as a class final, kept online because the problem is live",
    date: "2026-05",
    tier: "selected",
    links: [
      {
        label: "Live",
        href: "https://nova-data-center-imp-02en.bolt.host",
        kind: "live",
      },
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
  },
  {
    slug: "wecode",
    title: "WeCode Platform",
    subtitle: "Best Web Hack · HackTJ 2024",
    oneLine: "Personalized coding-education platform. Built in 24 hours.",
    tags: ["React", "24-hour hackathon"],
    status: "shipped",
    statusNote: "Best Web Hack, HackTJ 2024",
    date: "2024-07",
    tier: "selected",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
  },
  {
    slug: "botball",
    title: "Botball Robotics",
    subtitle: "Team president · 10th place international",
    oneLine:
      "Ran the TJHSST Botball team to a 10th-place finish at the international tournament.",
    tags: ["Leadership", "C", "Robotics"],
    status: "complete",
    statusNote: "TJHSST · 2024",
    date: "2024-07",
    tier: "selected",
    links: [],
  },
  {
    slug: "responsible-dad",
    title: "Responsible Dad",
    subtitle: "Family CFO dashboard",
    oneLine:
      "Multi-member family-finance dashboard for the family CFO tracking accounts, budgets, and transactions across spouse, kids, and aging parents.",
    tags: ["TypeScript", "React 18", "Supabase", "Tremor"],
    status: "in-progress",
    statusNote: "~55% to v1",
    date: "2026-05",
    tier: "archive",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
  },
  {
    slug: "quote-keeper",
    title: "Quote Keeper",
    subtitle: "Daily-quote app · AI recommendations",
    oneLine:
      "A daily-quote experience over a curated Unsplash background with AI-recommended additions seeded from your top-ranked quotes.",
    tags: ["React", "Firebase Auth + Firestore", "Cloud Functions", "Claude"],
    status: "in-progress",
    date: "2026-04",
    tier: "archive",
    links: [
      { label: "GitHub", href: "https://github.com/Dzau", kind: "github" },
    ],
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
