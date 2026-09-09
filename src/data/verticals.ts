export interface Vertical {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: "Consultancy" | "Product & FMCG" | "Aquaculture" | "Rural & Finance" | "Skill & Education" | "Impact & NGO";
  focusAreas: string[];
  slug: string;
  /** Brand emblem path (public/ Our Domains (Sub – Branches)/…) — drives the /verticals logo emblem. */
  logo?: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  focusItems: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    title: "Agriculture & Agri-Enterprise",
    focusItems: [
      "Sustainable Agriculture",
      "Farm Advisory Services",
      "Organic Farming Inputs",
      "Horticulture Development",
      "Farmer Capacity Building",
      "Agri-Business Solutions"
    ]
  },
  {
    number: "02",
    title: "Aquaculture, Fisheries & Animal Husbandry",
    focusItems: [
      "Fish Farming & Pond Management",
      "Fisheries Consultancy",
      "Hatchery & Seed Production",
      "Livestock Support & Feed Advisory",
      "Aquatic Health & Water Quality",
      "Value-Chain Development"
    ]
  },
  {
    number: "03",
    title: "Food Processing & Manufacturing",
    focusItems: [
      "Value-Added Food Manufacturing",
      "Multigrain & Millet Products",
      "Traditional Namkeen Manufacturing",
      "Spices & Pickles Processing",
      "Hygienic Packaging & Branding",
      "Quality Assurance & FSSAI Compliance"
    ]
  },
  {
    number: "04",
    title: "Rural Enterprise & Livelihood Development",
    focusItems: [
      "Self Help Group (SHG) Development",
      "Women Entrepreneurship Incubation",
      "Micro-Enterprise Incubation",
      "Vocational Skill Training",
      "Market Linkage Support",
      "Community Upliftment Initiatives"
    ]
  },
  {
    number: "05",
    title: "Consultancy, Training & Impact Assessment",
    focusItems: [
      "Professional Project Consultancy",
      "Detailed Project Reports (DPR)",
      "Baseline Survey & Mapping",
      "Monitoring & Evaluation (M&E)",
      "Impact Assessment Studies",
      "Vocational & Academic Training"
    ]
  },
  {
    number: "06",
    title: "Products, Technology & Market Solutions",
    focusItems: [
      "Bio-Inputs & Soil Enhancers",
      "Waste-to-Wealth Processing",
      "Digital Technology Integration",
      "Aquarium Equipment Manufacturing",
      "Market Linkages & Logistics",
      "Distribution Network Expansion"
    ]
  }
];

export const SUBSIDIARIES: Vertical[] = [
  {
    id: "aquacons",
    name: "AQUACONS",
    subtitle: "AQUATIC Nature Consultancy Services",
    description: "Professional consultancy for agriculture, aquaculture, fisheries, rural development, research, DPR preparation, and impact assessment.",
    category: "Consultancy",
    focusAreas: ["Project DPR & SOPs", "Impact Assessment", "Baseline Surveys", "Capacity Building"],
    slug: "aquacons",
    logo: "/Our Domains  (Sub – Branches)/Picture208-removebg-preview.png"
  },
  {
    id: "aquaxtract",
    name: "AquaXtract",
    subtitle: "Integrated Waste-to-Wealth Ecosystem",
    description: "Processes fish market and poultry processing waste to manufacture sustainable, organic liquid fertilizers, fish hydrolysate, and feed meals.",
    category: "Product & FMCG",
    focusAreas: ["Organic Liquid Fertilizer", "Fish Hydrolysate", "Fish Meal & Bone Meal", "Bio-Stimulant"],
    slug: "aquaxtract",
    logo: "/Our Domains  (Sub – Branches)/Picture209-removebg-preview.png"
  },
  {
    id: "aquavex",
    name: "AquaVex",
    subtitle: "Sustainable Aquaculture & Feed Solutions",
    description: "Focuses on high-quality fish feed production, seed distribution, technical pond advisory, and yield optimization.",
    category: "Aquaculture",
    focusAreas: ["Fish Feed Production", "Fish Seed Quality", "Technical Field Support", "Higher Yield Advisory"],
    slug: "aquavex",
    logo: "/Our Domains  (Sub – Branches)/Picture219-removebg-preview.png"
  },
  {
    id: "aquatic-finance",
    name: "AQUATIC Fin. & Development",
    subtitle: "Financial & Enterprise Empowerment",
    description: "Provides financial support, micro-finance linkages, and enterprise development for Rural Women Groups, SHGs, and local entrepreneurs.",
    category: "Rural & Finance",
    focusAreas: ["Micro-Finance Linkages", "SHG Group Support", "Women Entrepreneurship", "Rural Business Grants"],
    slug: "aquatic-finance",
    logo: "/Our Domains  (Sub – Branches)/Picture214.jpg"
  },
  {
    id: "agrix",
    name: "AgriX",
    subtitle: "Skill & Farmer Exposure Programs",
    description: "Conducts practical training, hands-on skill development, workshops, and field exposure for Agriculture & Fishery students and farmers.",
    category: "Skill & Education",
    focusAreas: ["Student Internships", "Farmer Skill Workshops", "Practical Exposure", "Vocational Training"],
    slug: "agrix",
    logo: "/Our Domains  (Sub – Branches)/Picture212-removebg-preview.png"
  },
  {
    id: "aquatic-aquacare",
    name: "AQUATIC Aqua Care",
    subtitle: "Aquarium & Aquatic Ecosystem Services",
    description: "Complete aquatic management, custom aquarium designing, installation, bio-filter setups, fish medicines, and maintenance contracts.",
    category: "Aquaculture",
    focusAreas: ["Custom Tank Design", "Aquarium Maintenance", "Fish Medicines & Feed", "Water Conditioners"],
    slug: "aquacare",
    logo: "/Our Domains  (Sub – Branches)/Picture210-removebg-preview (1).png"
  },
  {
    id: "aquavital",
    name: "AquaVital",
    subtitle: "Plant-Based Protein & Nutrition",
    description: "Delivers natural, high-protein plant-based nutrition products for healthy living and wellness.",
    category: "Product & FMCG",
    focusAreas: ["Plant-Based Protein", "Natural Supplements", "Nutritional Wellness", "Healthy Living"],
    slug: "aquavital",
    logo: "/Our Domains  (Sub – Branches)/Picture216.png"
  },
  {
    id: "mahima-alf",
    name: "Mahima ALF Enterprises",
    subtitle: "Premium FMCG Whole Grains & Foods",
    description: "Crafts everyday nutritional products including Multigrain Atta, Daliya, Sattu, Methi Laddu, and traditional spices.",
    category: "Product & FMCG",
    focusAreas: ["Multigrain Atta & Daliya", "Sugar Sild Atta", "Sattu & Methi Laddu", "Special Spices"],
    slug: "mahima",
    logo: "/Our Domains  (Sub – Branches)/Picture215-removebg-preview.png"
  },
  {
    id: "livoxa-foundation",
    name: "LIVOXA Foundation",
    subtitle: "Sustainable Development & Social Impact",
    description: "Non-profit foundation dedicated to inclusive community growth, environmental conservation, and rural empowerment.",
    category: "Impact & NGO",
    focusAreas: ["Community Upliftment", "Climate Resilience", "Resource Conservation", "Inclusive Growth"],
    slug: "livoxa",
    logo: "/Our Domains  (Sub – Branches)/Picture217-removebg-preview.png"
  },
  {
    id: "nariva-foods",
    name: "NARIVA Foods",
    subtitle: "Desi Swad Traditional Namkeen",
    description: "FMCG Namkeen brand offering 12 delicious, hygienic, and traditional snacks prepared by rural women.",
    category: "Product & FMCG",
    focusAreas: ["Ratlami & Long Sev", "Bhopali Special", "Falari & Methi Sev", "100% Natural Ingredients"],
    slug: "nariva",
    logo: "/Our Domains  (Sub – Branches)/Picture218-removebg-preview.png"
  },
  {
    id: "agrixa",
    name: "AgriXa Career Academy",
    subtitle: "Academic Support & Competitive Exam Coaching",
    description: "Specialized academic support, subject guidance, competitive exam preparation, and career mentorship for Agri & Fishery students.",
    category: "Skill & Education",
    focusAreas: ["Academic Guidance", "Competitive Exam Coaching", "Career Mentorship", "Student Classes"],
    slug: "agrixa",
    logo: "/Our Domains  (Sub – Branches)/Picture213-removebg-preview.png"
  }
];

export const CORE_VALUES = [
  {
    title: "INNOVATION",
    desc: "Driving creative, science-backed, and effective solutions across all sectors."
  },
  {
    title: "SUSTAINABILITY",
    desc: "Committed to preserving nature, soil health, and water resources for future generations."
  },
  {
    title: "EMPOWERMENT",
    desc: "Empowering rural communities, farmers, women SHGs, and young entrepreneurs."
  },
  {
    title: "INTEGRITY",
    desc: "Maintaining total transparency, honesty, and ethical responsibility in all operations."
  },
  {
    title: "IMPACT",
    desc: "Delivering measurable, positive, long-term economic and environmental impact."
  }
];
