/**
 * Deep-seed content module: BRANDS.
 * ---------------------------------
 * Sources (verbatim, zero-loss):
 *   - src/app/products/page.tsx            (brandImages, brandBrands, brandDetailUrls)
 *   - src/app/products/nariva/page.tsx     (hero copy + brandValues)
 *   - src/app/products/mahima/page.tsx     (hero copy + productValues)
 *   - src/app/products/aquaxtract/page.tsx (hero copy + brandValues)
 *   - src/app/products/bio-inputs/page.tsx (hero copy + brandValues)
 *   - src/app/products/aquacare/page.tsx   (hero copy + brandValues)
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface BrandHeroContent {
  /** Brand id/slug — matches brandImages / brandDetailUrls keys & route segment. */
  id: string;
  /** Top green eyebrow strip on the brand hero (uppercase in source). */
  eyebrow: string;
  /** <h1> display name. */
  title: string;
  /** <h2> tagline line. */
  tagline: string;
  /** Small mono uppercase sub-tagline (product-range dash list). */
  sub: string;
  /** Paragraph description. */
  desc: string;
  /** Transparent logo src (public path). */
  logo: string;
  logoAlt: string;
  /** ShieldCheck badge values under the hero. */
  values: string[];
  /** Section-2 eyebrow label above the e-commerce grid. */
  catalogEyebrow: string;
  /** Section-2 heading (product count sentence). */
  catalogHeading: string;
}

export const brandHeroes: BrandHeroContent[] = [
  {
    id: "nariva",
    eyebrow: "FMCG TRADITIONAL NAMKEEN DIVISION",
    title: "Nariva Foods",
    tagline: "“Har Bite, Swad Anokha!”",
    sub: "12 SWAD, 1 VISHWAS • PURE • DESI SWAD • HANDCRAFTED BY RURAL WOMEN",
    desc: "Shuddh Ingredients • Desi Swad • Ghar Jaisa Pyaar. Handcrafted by empowered rural women using authentic traditional recipes across 12 delicious, crispy, and hygienic namkeen varieties.",
    logo: "/Our Domains  (Sub – Branches)/Picture218-removebg-preview.png",
    logoAlt: "Nariva Foods Logo",
    values: [
      "100% Natural Ingredients",
      "No Artificial Colours",
      "No Preservatives",
      "Made by Rural Women",
      "Hygienically Packed",
      "FSSAI Certified"
    ],
    catalogEyebrow: "NAMKEEN CATALOG",
    catalogHeading: "12 Traditional Namkeen Products"
  },
  {
    id: "mahima",
    eyebrow: "WHOLE GRAINS & FOOD PROCESSING DIVISION",
    title: "Mahima Alf",
    tagline: "“स्वाद भी, स्वास्थ्य भी”",
    sub: "PURE • NUTRITIOUS • MULTIGRAIN ATTA • DIGESTIVE SWEETS • FARM FRESH",
    desc: "Crafted everyday whole-grain nutrition, multigrain flour, low-GI specialty attas, digestive sweets, and authentic spices supporting smallholder farmers and rural livelihoods.",
    logo: "/Our Domains  (Sub – Branches)/Picture215-removebg-preview.png",
    logoAlt: "Mahima Alf Logo",
    values: [
      "100% Natural Ingredients",
      "Rich in Nutrition & Protein",
      "No Preservatives",
      "Good for Health & Wellness",
      "Supporting Farmers",
      "FSSAI Certified"
    ],
    catalogEyebrow: "NUTRITIONAL CATALOG",
    catalogHeading: "9 Premium Nutritional Products"
  },
  {
    id: "aquaxtract",
    eyebrow: "CIRCULAR ECONOMY WASTE-TO-WEALTH DIVISION",
    title: "Aquaxtract",
    tagline: "Organic Liquid Fertilizers & Fish Meal",
    sub: "FISH HYDROLYSATE • BIO-STIMULANTS • MEAL & BONE NUTRITION • 100% ORGANIC",
    desc: "Pioneering circular economy technology processing fish and organic nutrient streams into high-potency liquid bio-stimulants, nitrogen hydrolysates, and protein meals for sustainable agriculture.",
    logo: "/Our Domains  (Sub – Branches)/Picture209-removebg-preview.png",
    logoAlt: "AquaXtract Logo",
    values: [
      "Circular Waste-to-Wealth Processing",
      "100% Organic Hydrolysate",
      "High Nitrogen & Amino Acid",
      "Zero Toxic Residue",
      "Restores Soil Microbial Life",
      "Certified Bio-Stimulant"
    ],
    catalogEyebrow: "WASTE-TO-WEALTH CATALOG",
    catalogHeading: "8 Bio-Fertilizer & Meal Products"
  },
  {
    id: "bio-inputs",
    eyebrow: "AGRICULTURE BIO INPUTS DIVISION",
    title: "Bio Inputs",
    tagline: "Biological Crops & Soil Care",
    sub: "SEA POWER • AMINO GROW • BRAMASTRA • SOIL REJUVENATION • SAPLINGS",
    desc: "Manufacturing bio-fertilizers, organic soil conditioners, sea power extracts, and biological plant nutrition that revitalize Bundelkhand soil and maximize crop yields naturally.",
    logo: "/Our Domains  (Sub – Branches)/Picture216.png",
    logoAlt: "Bio Inputs Logo",
    values: [
      "Biological Soil Conditioners",
      "Microbial Bio-Fertilizers",
      "Crop Protection Formulae",
      "Higher Fruit & Yield Quality",
      "Eco-Friendly & Non-Toxic",
      "Farmers Trusted Choice"
    ],
    catalogEyebrow: "BIOLOGICAL SOLUTIONS CATALOG",
    catalogHeading: "10 Biological Soil & Crop Solutions"
  },
  {
    id: "aquacare",
    eyebrow: "AQUARIUM & AQUATIC SYSTEMS DIVISION",
    title: "Aquatic Aquacare",
    tagline: "Aquarium Design & Hardware",
    sub: "CUSTOM TANKS • BIO-FILTERS • MEDICINES & FEED • WATER CONDITIONERS",
    desc: "Complete aquatic ecosystem solutions — from custom home & commercial aquarium designing and biofloc fish pond equipment to specialized fish healthcare medicines and maintenance contracts.",
    logo: "/Our Domains  (Sub – Branches)/Picture211-removebg-preview.png",
    logoAlt: "Aquatic Aquacare Logo",
    values: [
      "Custom Acrylic & Glass Tanks",
      "Biological Filter Media",
      "Fish Medicines & Stress Healers",
      "Water Quality Test Kits",
      "High-Efficiency Pumps",
      "Maintenance Contracts"
    ],
    catalogEyebrow: "AQUATIC EQUIPMENT CATALOG",
    catalogHeading: "Aquarium & Fish Care Solutions"
  }
];

/** Card tile image per brand on /products (slug → src). VERBATIM. */
export const brandImages: Record<string, string> = {
  nariva: "/Farmer Traning & Visit/Picture156.jpg",
  mahima: "/Our Domains  (Sub – Branches)/Picture218.jpg",
  aquaxtract: "/images/eco_aquaxtract.png",
  "bio-inputs": "/Mahima ALF (Food Product & Marketing)/Picture81.jpg",
  aquacare: "/AQUATIC Nature Bio Input/Picture43.jpg",
  "NARIVA Foods": "/Mahima ALF (Food Product & Marketing)/Picture71.jpg",
  "Mahima ALF": "/AQUATIC Nature Bio Input/Picture37.jpg",
  "AquaXtract": "/images/eco_aquaxtract.png",
  "Bio Inputs": "/MSME & Startup Particepation/Picture90.jpg",
  "AquaCare": "/Fisheries Tranning/Picture111.jpg"
};

/** Detail page URL per brand key on /products. VERBATIM. */
export const brandDetailUrls: Record<string, string> = {
  nariva: "/products/nariva",
  mahima: "/products/mahima",
  aquaxtract: "/products/aquaxtract",
  "bio-inputs": "/products/bio-inputs",
  aquacare: "/products/aquacare",
  "NARIVA Foods": "/products/nariva",
  "Mahima ALF": "/products/mahima",
  "AquaXtract": "/products/aquaxtract",
  "Bio Inputs": "/products/bio-inputs",
  "AquaCare": "/products/aquacare"
};

export interface BrandTab {
  id: string;
  name: string;
  count: number;
  href?: string;
}

/**
 * Filter tabs on /products. VERBATIM.
 * NOTE: "Bio Inputs" name says "(12 Biological Solutions)" but count is 10 —
 * that inconsistency exists verbatim in the source and is preserved on purpose.
 */
export const brandBrands: BrandTab[] = [
  { id: "all", name: "All Products", count: 45 },
  { id: "nariva", name: "NARIVA Foods (12 Namkeen)", count: 12, href: "/products/nariva" },
  { id: "mahima", name: "Mahima ALF (9 Healthy Foods)", count: 9, href: "/products/mahima" },
  { id: "aquaxtract", name: "AquaXtract (8 Waste-to-Wealth)", count: 8, href: "/products/aquaxtract" },
  { id: "bio-inputs", name: "Bio Inputs (12 Biological Solutions)", count: 10, href: "/products/bio-inputs" },
  { id: "aquacare", name: "AquaCare (Aquarium & Feed)", count: 4, href: "/products/aquacare" }
];
