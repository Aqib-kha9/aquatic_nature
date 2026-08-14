export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  category?: string;
  highlights?: string[];
}

export const GROWTH_TIMELINE: TimelineEvent[] = [
  {
    date: "28 MAR 2023",
    title: "Company Incorporated",
    description: "AQUATIC Nature Private Limited incorporated under Companies Act, 2013.",
    category: "Foundation"
  },
  {
    date: "SEP 2023",
    title: "AQUACONS Launched",
    description: "Consultancy vertical AQUACONS launched to provide DPRs, SOPs, and DPR services for agri & fisheries.",
    category: "Consultancy"
  },
  {
    date: "APR 2024",
    title: "AquaVex Launched",
    description: "AquaVex brand introduced for innovative aquatic feed, seed production, and technical advisory.",
    category: "Aquaculture"
  },
  {
    date: "AUG 2024",
    title: "Aquatic Finance & Dev established",
    description: "Aquatic Finance & Development Pvt. Ltd. established for micro-financing rural SHGs and women enterprises.",
    category: "Finance & SHG"
  },
  {
    date: "NOV 2024",
    title: "AgriX Launched",
    description: "AgriX brand launched for Agri & Fisheries student workshops, internships, and skill training.",
    category: "Skill Development"
  },
  {
    date: "JAN 2025",
    title: "AquaBloom Launched",
    description: "AquaBloom brand launched focusing on natural and organic agricultural inputs.",
    category: "Bio-Inputs"
  },
  {
    date: "OCT 2025",
    title: "Corporate Logo Redesigned",
    description: "New corporate logo and brand identity unveiled reflecting nature, water, and growth graph.",
    category: "Branding"
  },
  {
    date: "DEC 2025",
    title: "Mahima ALF Launched",
    description: "Mahima ALF Enterprises launched featuring premium multigrain products and women-led FMCG.",
    category: "FMCG Products"
  },
  {
    date: "FEB 2026",
    title: "AquaVital Launched",
    description: "AquaVital brand introduced for plant-based protein and natural health nutrition.",
    category: "Nutrition"
  },
  {
    date: "MAR 2026",
    title: "Livoxa Foundation Established",
    description: "Livoxa Foundation established for community empowerment, conservation, and inclusive growth.",
    category: "Community Impact"
  },
  {
    date: "JUN 2026",
    title: "AquaXtract Launched",
    description: "AquaXtract biological solution launched for processing fish market and poultry waste into eco fertilizers.",
    category: "Circular Economy"
  },
  {
    date: "2027–2028",
    title: "PAN India Expansion",
    description: "Strategic expansion planned across all major Indian states with new business verticals and global partnerships.",
    category: "Pan India Expansion"
  }
];
