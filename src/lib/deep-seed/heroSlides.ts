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
    posterSrc: "",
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
    videoSrc: "/2.mp4",
    fallbackVideoSrc: "/2.mp4",
    posterSrc: "",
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
    videoSrc: "/3.mp4",
    fallbackVideoSrc: "/3.mp4",
    posterSrc: "",
    ctaText: "BIO-INPUT SOLUTIONS",
    ctaHref: "/verticals/aquaxtract",
    moreText: "EXPLORE VERTICALS",
    moreHref: "/verticals",
  },
  {
    id: "04",
    categoryLabel: "SUSTAINABLE WATER CONSERVATION",
    titleLine1: "Conserving",
    titleLine2: "Water Life.",
    description:
      "Watershed Restoration, Pond Ecology & Sustainable Water Resource Management",
    videoSrc: "/4.mp4",
    fallbackVideoSrc: "/4.mp4",
    posterSrc: "",
    ctaText: "EXPLORE VERTICALS",
    ctaHref: "/verticals",
    moreText: "CONTACT US",
    moreHref: "/contact",
  },
  {
    id: "05",
    categoryLabel: "SUSTAINABLE LIVELIHOODS IN ANIMAL",
    titleLine1: "Sustainable",
    titleLine2: "Animal Care.",
    description:
      "Dairy, Livestock Nutrition & Rural Animal Husbandry Livelihood Programs",
    videoSrc: "/5.mp4",
    fallbackVideoSrc: "/5.mp4",
    posterSrc: "",
    ctaText: "EXPLORE VERTICALS",
    ctaHref: "/verticals",
    moreText: "CONTACT US",
    moreHref: "/contact",
  },
  {
    id: "06",
    categoryLabel: "FISH FARMING MANAGEMENT",
    titleLine1: "Fish Farming",
    titleLine2: "Management.",
    description:
      "Seed Distribution, Pond Advisory, Water Quality & Yield Optimization",
    videoSrc: "/6.mp4",
    fallbackVideoSrc: "/6.mp4",
    posterSrc: "",
    ctaText: "FISH FARMING SOLUTIONS",
    ctaHref: "/verticals/aquavex",
    moreText: "EXPLORE VERTICALS",
    moreHref: "/verticals",
  },
];
