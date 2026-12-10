/**
 * Deep-seed content module — homepage hero carousel slides.
 *
 * Verbatim capture (zero content loss) of the inline `heroSlides` array that
 * previously lived inside src/components/home/HeroSection.tsx (4 slides).
 *
 * No framework imports and no `@/` aliases — safe under
 * `node --experimental-strip-types`.
 */

export interface HeroSlide {
  id: string;
  categoryLabel: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  videoSrc: string;
  fallbackVideoSrc?: string;
  posterSrc: string;
  ctaText: string;
  ctaHref: string;
  moreText: string;
  moreHref: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "01",
    categoryLabel: "AGRICULTURE & ALLIED SECTORS",
    titleLine1: "Empowering",
    titleLine2: "Rural India.",
    description:
      "2,896+ Registered Farmers • Sustainable Organic Bio-Inputs & Advisory",
    videoSrc: "/hero-agri.mp4",
    fallbackVideoSrc: "/hero-agri.mp4",
    posterSrc: "/Agri ex (Farmer Natural Farming traning)/Picture23.jpg",
    ctaText: "EXPLORE VERTICALS",
    ctaHref: "/verticals",
    moreText: "ABOUT US",
    moreHref: "/about",
  },
  {
    id: "02",
    categoryLabel: "SUSTAINABLE AQUACULTURE",
    titleLine1: "Sustaining",
    titleLine2: "Aquatic Life.",
    description:
      "1,985+ Aquariums Delivered • Fish Farming, Feed & Hatchery Management",
    videoSrc: "/hero-fish.mp4",
    fallbackVideoSrc: "/hero-fish.mp4",
    posterSrc: "/Aquacare All Type Aquariam Reletated Work/Picture57.jpg",
    ctaText: "AQUACULTURE SOLUTIONS",
    ctaHref: "/verticals/aquacare",
    moreText: "CONTACT US",
    moreHref: "/contact",
  },
  {
    id: "03",
    categoryLabel: "BIO-INPUTS & ORGANIC CARE",
    titleLine1: "Nurturing",
    titleLine2: "Soil Health.",
    description:
      "12+ Bio-Inputs & Sea Power Organic Soil Growth Promoters",
    videoSrc: "/hero-bioinput.mp4",
    fallbackVideoSrc: "/hero-bioinput.mp4",
    posterSrc: "/AQUATIC Nature Bio Input/Picture33.jpg",
    ctaText: "BIO-INPUT SOLUTIONS",
    ctaHref: "/verticals/aquaxtract",
    moreText: "EXPLORE VERTICALS",
    moreHref: "/verticals",
  },
  {
    id: "04",
    categoryLabel: "RESEARCH & AQUACONS",
    titleLine1: "Delivering",
    titleLine2: "AQUACONS.",
    description:
      "31+ NGOs & 29+ FPOs Supported • Detailed Project Reports (DPRs)",
    videoSrc: "/hero-consultancy.mp4",
    fallbackVideoSrc: "/hero-consultancy.mp4",
    posterSrc: "/AQUACONS Baseline Survey & Monitoring/Picture10.jpg",
    ctaText: "AQUACONS ADVISORY",
    ctaHref: "/verticals",
    moreText: "MEET LEADERSHIP",
    moreHref: "/team",
  },
];
