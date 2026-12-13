import type { ComponentType } from "react";

// Case-study MDX files, keyed by project slug. To add one: create
// `<slug>.mdx` here, add a line below, and set `hasCaseStudy: true` on the
// project in lib/projects.ts. An explicit map (instead of a template-literal
// import) keeps the build clean when there are no case studies.
export const caseStudies: Record<
  string,
  () => Promise<{ default: ComponentType }>
> = {
  // "datawatch-va": () => import("./datawatch-va.mdx"),
};
