/**
 * Deep-seed content module — numeric stat strips rendered on the homepage.
 *
 * Verbatim capture (zero content loss) of the inline `stats` array that
 * previously lived inside src/components/sections/StatsBar.tsx (4 items).
 *
 * Note: the About page renders an additional 3-stat row (Company Impact) that
 * is driven by the `impactMetrics` collection (11 docs, seeded from
 * src/data/impactStats.ts) — see src/app/about/page.tsx.
 *
 * No framework imports and no `@/` aliases — safe under
 * `node --experimental-strip-types`.
 */

export interface StatItem {
  value: string;
  label: string;
  desc: string;
}

export const homeStats: StatItem[] = [
  {
    value: "31+",
    label: "NGOs Supported",
    desc: "Supported with project consultancy, DPRs, SOPs & impact assessments.",
  },
  {
    value: "29+",
    label: "FPOs Engaged",
    desc: "Engaged for capacity building, market linkages & input distribution.",
  },
  {
    value: "2,896+",
    label: "Farmers Registered",
    desc: "Empowered through sustainable agriculture, bio-inputs & livelihood support.",
  },
  {
    value: "1,985+",
    label: "Aquariums Delivered",
    desc: "Delivered complete aquatic solutions, maintenance & hatchery support.",
  },
];

/** Header copy rendered above the home stat strip (StatsBar branded header). */
export const statsBarHeader = {
  eyebrow: "COMPANY ACHIEVEMENTS",
  headingLine1: "We only deliver excellence.",
  description:
    "We focus on sustainable agriculture, aquaculture, bio-inputs, and rural entrepreneurship across 49+ districts.",
  watchTour: {
    label: "Watch Tour",
    href: "#projects",
  },
  connectCta: {
    label: "Connect With Us",
    href: "#contact",
  },
} as const;
