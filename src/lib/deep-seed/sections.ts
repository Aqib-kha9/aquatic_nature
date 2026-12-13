/**
 * Deep-seed content module: home "sections" blocks.
 * --------------------------------------------------
 * Sources (verbatim, zero-loss):
 *   - src/components/sections/WhyChooseUs.tsx       (about story, vision, mission, bottomFeatures)
 *   - src/components/sections/PrincipalMessage.tsx  (chairman vision block)
 *   - src/components/sections/Facilities.tsx        (services snapshot / core pillars)
 *   - src/components/sections/VirtualTour.tsx       (ground impact card)
 *   - src/components/sections/ToppersSpotlight.tsx  (achievements, 5 items)
 *   - src/components/sections/Events.tsx            (ongoingProjects, 6 items)
 *
 * This module is alias-free so it can be imported directly by Node
 * (node --experimental-strip-types) and by the Next.js runtime.
 * Icon names are stored as string keys (e.g. "BookOpen") so no UI
 * component import is required here; the consuming layer maps the key
 * to the actual lucide icon component.
 */

/* ────────────────────────────────────────────────────────────────
 * WhyChooseUs — ABOUT STORY (section id "about")
 * ──────────────────────────────────────────────────────────────── */

export interface BottomFeature {
  /** lucide icon key — "BookOpen" | "ShieldCheck" | "GraduationCap" | "Users" */
  icon: string;
  title: string;
  desc: string;
}

export interface AboutSectionContent {
  sectionId: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  body: string;
  visionShort: string;
  visionFull: string;
  missionShort: string;
  missionFull: string;
  imageSrc: string;
  imageAlt: string;
  bottomFeatures: BottomFeature[];
  discoverMoreLabel: string;
  discoverMoreHref: string;
}

export const aboutSection: AboutSectionContent = {
  sectionId: "about",
  eyebrow: "ABOUT US",
  headingLine1: "ABOUT",
  headingLine2: "aquatic NATURE",
  body: "AQUATIC Nature Private Limited is an integrated rural and agricultural development platform headquartered in Bhopal, Madhya Pradesh. Established in 2023, we provide multi-vertical solutions in sustainable agriculture, aquaculture, bio-inputs, women-led food processing, and rural financial inclusion. Our goal is to empower local communities and assist government & NGO initiatives through evidence-based planning, DPR preparation, and ground-level execution across 49+ districts.",
  visionShort: "To be a trusted partner in sustainable agriculture, aquaculture & rural development via evidence-based planning.",
  visionFull:
    "Our goal is to establish ourselves as a reliable partner in the implementation and dissemination of knowledge pertaining to sustainable agriculture, aquaculture, and rural development. We aim to achieve this by providing comprehensive solutions, empowering local communities, and assisting government initiatives through professional impact assessments, monitoring, and evidence-based planning.",
  missionShort: "Empowering farmers, women & youth while supporting government initiatives through sustainable ground execution.",
  missionFull:
    "To provide comprehensive solutions in agriculture, aquaculture, and rural development while empowering farmers, women, and youth, and assisting government initiatives through professional impact assessment, monitoring, and sustainable implementation.",
  imageSrc: "/images/about-aquatic-nature.jpg",
  imageAlt: "AQUATIC Nature sustainable agriculture and aquaculture field operations",
  bottomFeatures: [
    {
      icon: "BookOpen",
      title: "SUSTAINABLE FARMING",
      desc: "Bio-inputs, soil testing & organic conditioners for higher crop productivity."
    },
    {
      icon: "ShieldCheck",
      title: "CONSULTANCY & DPRs",
      desc: "Detailed DPR reports & project advisory for 20+ NGOs, FPOs & SHGs."
    },
    {
      icon: "GraduationCap",
      title: "SKILL & TRAINING",
      desc: "570+ students & 2,000+ farmers trained through AQUATIC AgriX."
    },
    {
      icon: "Users",
      title: "WOMEN ENTERPRISES",
      desc: "Empowering rural women through Mahima ALF food processing & livelihoods."
    }
  ],
  discoverMoreLabel: "DISCOVER MORE ABOUT US",
  discoverMoreHref: "/about"
};

/* ────────────────────────────────────────────────────────────────
 * PrincipalMessage — CHAIRMAN'S VISION & LEADERSHIP
 * ──────────────────────────────────────────────────────────────── */

export interface PrincipalSectionContent {
  portraitSrc: string;
  portraitAlt: string;
  overlayLabel: string;
  name: string;
  role: string;
  credential: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  visionQuote: string;
  bio: string;
  readBioLabel: string;
  hideBioLabel: string;
  footerName: string;
  footerTitle: string;
  connectLabel: string;
  connectHref: string;
}

export const principalSection: PrincipalSectionContent = {
  portraitSrc: "/images/Dr.Ankit_R.Upadhyay.jpeg",
  portraitAlt: "Dr. Ankit R. Upadhyay - Chairman AQUATIC Nature Private Limited",
  overlayLabel: "CHAIRMAN & STRATEGIC LEADER",
  name: "Dr. Ankit R. Upadhyay",
  role: "Chairman | AQUATIC Nature Private Limited",
  credential: "Ph.D. in Environmental Science",
  eyebrow: "CHAIRMAN'S VISION & LEADERSHIP",
  headingLine1: "Comprehensive Solutions",
  headingLine2: "in agri & rural Development",
  visionQuote:
    "Our goal is to establish ourselves as a reliable partner in the implementation and dissemination of knowledge pertaining to sustainable agriculture, aquaculture, and rural development by providing comprehensive solutions, empowering local communities, and assisting government initiatives through professional impact assessments, monitoring, and evidence-based planning.",
  bio: "As the Chairman of AQUATIC Nature Private Limited, Dr. Ankit R. Upadhyay provides strategic leadership to advance the Company's mission of sustainable development, environmental conservation, and rural transformation. With over 5 years of professional experience in rural development and sustainability planning, he guides the organization in delivering innovative solutions across agriculture, aquaculture, environmental management, and community development. He is also a motivational speaker who inspires youth, entrepreneurs, and communities to build a more sustainable and prosperous future.",
  readBioLabel: "Read Bio",
  hideBioLabel: "Hide Bio",
  footerName: "Dr. Ankit R. Upadhyay",
  footerTitle: "Chairman, AQUATIC Nature Pvt. Ltd. • Ph.D. Environmental Science",
  connectLabel: "CONNECT WITH US",
  connectHref: "#contact"
};

/* ────────────────────────────────────────────────────────────────
 * Facilities — SERVICES SNAPSHOT & CORE PILLARS
 * ──────────────────────────────────────────────────────────────── */

export interface FacilityFeaturedCard {
  videoSrc: string;
  posterSrc: string;
  badgeLabel: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
}

export interface FacilitySubUnit {
  title: string;
  highlight: string;
  suffix: string;
  sub: string;
  videoSrc: string;
  posterSrc: string;
}

export interface FacilitiesSectionContent {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  blurb: string;
  featured: FacilityFeaturedCard;
  subUnits: FacilitySubUnit[];
}

export const facilitiesSection: FacilitiesSectionContent = {
  eyebrow: "SERVICES SNAPSHOT & CORE PILLARS",
  headingLine1: "Integrated Rural & Agri",
  headingLine2: "Development Platform",
  blurb: "Covering agriculture, fisheries, skill development, livelihood, entrepreneurship, nutrition, and financial inclusion across rural India.",
  featured: {
    videoSrc: "/hero-consultancy.mp4",
    posterSrc: "/Mahima ALF (Food Product & Marketing)/Picture66.jpg",
    badgeLabel: "CORE VERTICAL",
    titleLine1: "Consultancy &",
    titleLine2: "Documentation (AQUACONS)",
    desc: "DPR Preparation • Policy & Project Advisory • Concept Notes • SOPs • CSR Implementation across 49+ Districts."
  },
  subUnits: [
    {
      title: "AQUATIC",
      highlight: "AgriX",
      suffix: "Unit",
      sub: "TRAINING & STUDENT INTERNSHIPS",
      videoSrc: "/hero-agri.mp4",
      posterSrc: "/Mahima ALF (Food Product & Marketing)/Picture67.jpg"
    },
    {
      title: "Bio",
      highlight: "Input",
      suffix: "Supply",
      sub: "ECO-FRIENDLY SOIL HEALTH",
      videoSrc: "/hero-bioinput.mp4",
      posterSrc: "/Mahima ALF (Food Product & Marketing)/Picture69.jpg"
    },
    {
      title: "Mahima",
      highlight: "ALF",
      suffix: "Enterprises",
      sub: "WOMEN FOOD PROCESSING",
      videoSrc: "",
      posterSrc: "/AQUACONS Baseline Survey & Monitoring/Picture16.jpg"
    }
  ]
};

/* ────────────────────────────────────────────────────────────────
 * VirtualTour — EXPERIENCE AQUATIC NATURE / GROUND IMPACT
 * ──────────────────────────────────────────────────────────────── */

export interface VirtualTourSectionContent {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  blurb: string;
  cardImgSrc: string;
  cardBadge: string;
  cardTitleLine1: string;
  cardTitleLine2: string;
}

export const virtualTourSection: VirtualTourSectionContent = {
  eyebrow: "EXPERIENCE AQUATIC NATURE",
  headingLine1: "GROUND IMPACT",
  headingLine2: "& FIELD OVERVIEW",
  blurb: "Take a look at our field operations across agriculture, fisheries, bio-input distribution, and women-led processing units.",
  cardImgSrc: "/AQUATIC Finance & Development Pvt. Ltd/Picture50.jpg",
  cardBadge: "Integrated Field Video",
  cardTitleLine1: "Transforming Agriculture & Rural Ecosystems",
  cardTitleLine2: "Across 49+ Districts"
};

/* ────────────────────────────────────────────────────────────────
 * ToppersSpotlight — COMPANY ACHIEVEMENTS (5 items)
 * ──────────────────────────────────────────────────────────────── */

export interface AchievementItem {
  id: string;
  metric: string;
  unit: string;
  title: string;
  desc: string;
  image: string;
  tag: string;
  highlights: string[];
  statLabel: string;
}

export const toppersAchievements: AchievementItem[] = [
  {
    id: "01",
    metric: "15 NGOs & 10 FPOs",
    unit: "Consultancy & Institutional Support",
    title: "AQUACONS Consultancy",
    desc: "Successfully provided consultancy services to 15 NGOs, 10 FPOs, and 20+ SHGs. Supported organizations in project planning, DPR preparation, impact assessment, and SOP development and reporting.",
    image: "/AQUACONS Baseline Survey & Monitoring/Picture13.jpg",
    tag: "AQUACONS",
    highlights: ["15 NGOs & 10 FPOs", "20+ SHGs Supported", "DPR & SOP Reporting"],
    statLabel: "Consultancy Impact"
  },
  {
    id: "02",
    metric: "570+ Students & 2,000+ Farmers",
    unit: "Training & Internship Impact",
    title: "AQUATIC AgriX Training",
    desc: "Enabled 570+ students through structured internship and training programs. Reached 2,000+ farmers with capacity-building, field training and advisory services.",
    image: "/Agri ex (Farmer Natural Farming traning)/Picture25.jpg",
    tag: "AQUATIC AgriX",
    highlights: ["570+ Students Trained", "2,000+ Farmers Reached", "Field Exposure & Advisory"],
    statLabel: "Training Impact"
  },
  {
    id: "03",
    metric: "950+ Aquarium Services",
    unit: "Aquarium & Aquatic Services",
    title: "AQUATIC AquaCare",
    desc: "Delivered 950+ aquarium services, including designing, installation, maintenance and aquatic health support for homes, offices and institutions.",
    image: "/Aquacare All Type Aquariam Reletated Work/Picture59.jpg",
    tag: "AQUATIC AquaCare",
    highlights: ["950+ Services Delivered", "Homes, Offices & Institutions", "Aquatic Health Support"],
    statLabel: "Aquatic Projects"
  },
  {
    id: "04",
    metric: "7+ Food Products Launched",
    unit: "Food Processing & Value Addition",
    title: "Mahima ALF Enterprises",
    desc: "Successfully launched 7+ food products, focusing on nutrition, quality and women-led manufacturing converting farm produce into high-quality food.",
    image: "/Mahima ALF (Food Product & Marketing)/Picture66.jpg",
    tag: "Mahima ALF Enterprises",
    highlights: ["7+ Food Products", "Women-Led Manufacturing", "Nutritious & Safe Quality"],
    statLabel: "Food Products"
  },
  {
    id: "05",
    metric: "Bundelkhand Region Focus",
    unit: "Sustainable Agriculture Inputs",
    title: "AQUATIC Nature Bio Input",
    desc: "Supported farmers across the Bundelkhand region by providing bio-inputs, organic solutions and sustainable farming guidance, contributing to improved productivity and soil health.",
    image: "/AQUATIC Nature Bio Input/Picture35.jpg",
    tag: "AQUATIC Nature Bio Input",
    highlights: ["Bundelkhand Farmer Support", "Organic Bio-Inputs", "Soil Health & Yields"],
    statLabel: "Agriculture Coverage"
  }
];

export const toppersHeader = {
  eyebrow: "COMPANY ACHIEVEMENTS",
  headingLine1: "Company Achievements",
  headingLine2: "& Impact Summary"
} as const;

/* ────────────────────────────────────────────────────────────────
 * Events — ONGOING PROJECTS (6 items) on the home page
 * ──────────────────────────────────────────────────────────────── */

export interface OngoingProject {
  id: number;
  tag: string;
  title: string;
  desc: string;
  location: string;
  timeline?: string;
  img: string;
  highlights: string[];
  status?: "ongoing" | "completed";
}

export const ongoingProjects: OngoingProject[] = [
  {
    id: 1,
    tag: "Women Livelihood",
    title: "Women Training Center – Airajpur",
    desc: "Established a Women Training Center at Airajpur, focusing on skill development, livelihood enhancement and entrepreneurship for rural women.",
    location: "Airajpur",
    timeline: "2025 – Present",
    img: "/images/project_placeholder.svg",
    highlights: ["Women Entrepreneurship", "Livelihood Training", "Skill Certification"],
    status: "ongoing"
  },
  {
    id: 2,
    tag: "Government Project M&E",
    title: "Impact Assessment – Jal Jeevan Mission (Bhabhra Block)",
    desc: "Conducting a comprehensive impact assessment study in Bhabhra Block under the Jal Jeevan Mission, evaluating service delivery, community outcomes and sustainability.",
    location: "Bhabhra Block",
    timeline: "Oct 2025 – Present",
    img: "/images/project_placeholder.svg",
    highlights: ["Service Delivery Study", "Community Outcomes", "Water Sustainability"],
    status: "ongoing"
  },
  {
    id: 3,
    tag: "Community Development",
    title: "Community & Rural Development Initiative – Atul Gramin Prakriti, Maihar",
    desc: "Actively working with Atul Gramin Prakriti, Maihar on community-based natural resource management and rural development activities.",
    location: "Maihar",
    timeline: "2025 – Present",
    img: "/images/project_placeholder.svg",
    highlights: ["Natural Resource Mgmt", "Rural Development", "Community Action"],
    status: "ongoing"
  },
  {
    id: 4,
    tag: "Youth Internship",
    title: "Internship Certification Program",
    desc: "Launched structured Internship Certification, ensuring standardized learning outcomes, skill validation and professional recognition for participating students.",
    location: "AQUATIC AgriX",
    timeline: "Apr 2025 – Present",
    img: "/images/project_placeholder.svg",
    highlights: ["Skill Validation", "Standardized Learning", "Student Recognition"],
    status: "ongoing"
  },
  {
    id: 5,
    tag: "Consultancy & DPR",
    title: "DPR Development & Project Planning",
    desc: "Currently engaged in 10 Detailed Project Report (DPR) assignments across agriculture, fisheries, livelihood and rural development sectors.",
    location: "AQUACONS",
    timeline: "2025 – Present",
    img: "/images/project_placeholder.svg",
    highlights: ["10 DPR Assignments", "Fisheries & Livelihood", "Technical Planning"],
    status: "ongoing"
  },
  {
    id: 6,
    tag: "Fisheries Department",
    title: "Fisheries & Women Livelihood Impact Assessment",
    desc: "Conducting impact assessment of women livelihood activities in collaboration with the Fisheries Department, focusing on income generation, skill enhancement and sustainability.",
    location: "Fisheries Vertical",
    timeline: "Nov 2025 – Present",
    img: "/images/project_placeholder.svg",
    highlights: ["Fisheries Dept Advisory", "Income Generation", "Skill Enhancement"],
    status: "ongoing"
  }
];

export const completedProjects: OngoingProject[] = [
  {
    id: 101,
    tag: "Consultancy & DPR",
    title: "Institutional Consultancy for 15 NGOs, 10 FPOs & 20+ SHGs",
    desc: "Completed end-to-end project planning, Detailed Project Report (DPR) preparation, impact assessment, and SOP development for partner organizations.",
    location: "AQUACONS • 49+ Districts",
    timeline: "2023 – 2025",
    img: "/images/project_placeholder.svg",
    highlights: ["15 NGOs & 10 FPOs", "20+ SHGs Supported", "DPR & SOP Reporting"],
    status: "completed"
  },
  {
    id: 102,
    tag: "Research & M&E",
    title: "23+ Baseline Survey & Impact Assessment Studies",
    desc: "Delivered evidence-based baseline surveys, mid-term reviews, and monitoring & evaluation reports across rural development and government schemes.",
    location: "Madhya Pradesh",
    timeline: "2023 – 2025",
    img: "/images/project_placeholder.svg",
    highlights: ["23+ Studies Completed", "Baseline Surveys", "Evidence-Based M&E"],
    status: "completed"
  },
  {
    id: 103,
    tag: "Skill & Agriculture",
    title: "Natural Farming Demo Sites & Farmer Training (2,000+ Farmers)",
    desc: "Conducted field demonstrations, natural farming workshops, and capacity-building programs reaching 2,000+ farmers and 570+ students.",
    location: "AQUATIC AgriX",
    timeline: "2024 – 2025",
    img: "/images/project_placeholder.svg",
    highlights: ["2,000+ Farmers Reached", "570+ Students Trained", "Natural Farming Demos"],
    status: "completed"
  },
  {
    id: 104,
    tag: "Sustainable Inputs",
    title: "Bundelkhand Bio-Input & Soil Health Program",
    desc: "Supplied eco-friendly bio-inputs, organic soil conditioners, and soil testing guidance to improve crop productivity across the Bundelkhand belt.",
    location: "Bundelkhand Region",
    timeline: "Sep 2024 – 2025",
    img: "/images/project_placeholder.svg",
    highlights: ["Organic Bio-Inputs", "Soil Health Guidance", "Improved Crop Yields"],
    status: "completed"
  },
  {
    id: 105,
    tag: "Women Enterprise",
    title: "Mahima ALF Women-Led Food Processing Launch (7+ Products)",
    desc: "Established women-led food processing operations and launched 7+ nutritious, hygienic value-added food products with market linkages.",
    location: "Bhopal, MP",
    timeline: "2025",
    img: "/images/project_placeholder.svg",
    highlights: ["7+ Food Products", "Women-Led Unit", "Nutrition & Packaging"],
    status: "completed"
  },
  {
    id: 106,
    tag: "Aquatic Solutions",
    title: "950+ Aquarium Design & Aquatic Health Installations",
    desc: "Completed 950+ custom aquarium design, installation, maintenance, and aquatic health advisory projects for homes, offices, and institutions.",
    location: "AQUATIC AquaCare",
    timeline: "Jan 2024 – 2025",
    img: "/images/project_placeholder.svg",
    highlights: ["950+ Services Delivered", "Homes & Institutions", "Aquatic Health Care"],
    status: "completed"
  }
];

export const eventsHeader = {
  eyebrow: "PROJECTS & PROGRAMS",
  headingLine1: "Ongoing Projects",
  completedHeadingLine1: "Completed Projects",
  headingLine2: "& Strategic Activities"
} as const;

/* ────────────────────────────────────────────────────────────────
 * EcosystemSection — SIX CORE PILLARS (home page flowchart)
 * ──────────────────────────────────────────────────────────────── */

export interface EcosystemPillar {
  id: string;
  name: string;
  tagline: string;
  /** lucide icon key — "Sprout" | "Leaf" | "Building2" | "Users" | "FileText" | "Beaker" */
  icon: string;
  href: string;
  color: string;
  borderColor: string;
  iconColor: string;
}

export interface EcosystemSectionContent {
  /** Full 6-pillar array rendered by EcosystemSection (section id "ecosystem"). */
  pillars: EcosystemPillar[];
}

export const ecosystemSection: EcosystemSectionContent = {
  pillars: [
    {
      id: "01",
      name: "Agriculture & Agri-Enterprise",
      tagline: "Sustainable Farming & Capacity Building",
      icon: "Sprout",
      href: "/verticals",
      color: "bg-background",
      borderColor: "border-foreground/10 hover:border-[#A8D0A6]/50",
      iconColor: "text-[#A8D0A6]",
    },
    {
      id: "02",
      name: "Aquaculture & Fisheries",
      tagline: "Fish Farming & Pond Management",
      icon: "Leaf",
      href: "/verticals",
      color: "bg-background",
      borderColor: "border-foreground/10 hover:border-[#A8D0A6]/50",
      iconColor: "text-[#A8D0A6]",
    },
    {
      id: "03",
      name: "Food Processing",
      tagline: "Value-Added Food Manufacturing",
      icon: "Building2",
      href: "/verticals",
      color: "bg-background",
      borderColor: "border-foreground/10 hover:border-[#A8D0A6]/50",
      iconColor: "text-[#A8D0A6]",
    },
    {
      id: "04",
      name: "Rural Enterprise",
      tagline: "SHG Incubation & Micro-Enterprise",
      icon: "Users",
      href: "/verticals",
      color: "bg-background",
      borderColor: "border-foreground/10 hover:border-[#A8D0A6]/50",
      iconColor: "text-[#A8D0A6]",
    },
    {
      id: "05",
      name: "Consultancy & Advisory",
      tagline: "Professional DPR & Impact Studies",
      icon: "FileText",
      href: "/verticals",
      color: "bg-background",
      borderColor: "border-foreground/10 hover:border-[#A8D0A6]/50",
      iconColor: "text-[#A8D0A6]",
    },
    {
      id: "06",
      name: "Products & Technology",
      tagline: "Waste-to-Wealth & Bio-Inputs",
      icon: "Beaker",
      href: "/verticals",
      color: "bg-background",
      borderColor: "border-foreground/10 hover:border-[#A8D0A6]/50",
      iconColor: "text-[#A8D0A6]",
    },
  ],
};

/* ────────────────────────────────────────────────────────────────
 * AdmissionsCTA — CAREER / OPPORTUNITIES BANNER (home page)
 * ──────────────────────────────────────────────────────────────── */

export interface AdmissionsCtaContent {
  statusPill: string;
  headlineLine1: string;
  headlineAccent: string;
  headlineLine2: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const admissionsCtaSection: AdmissionsCtaContent = {
  statusPill: "CAREER & OPPORTUNITIES • APPLICATIONS OPEN",
  headlineLine1: "JOIN THE",
  headlineAccent: "AQUATIC Nature",
  headlineLine2: "ECOSYSTEM",
  description:
    "Explore Internship Opportunities, Trainer & Field Staff roles, Volunteer positions, or strategic organization partnerships.",
  imageSrc: "/Mango Festival Participate/Picture88.jpg",
  imageAlt: "AQUATIC Nature Career Ecosystem",
  primaryCta: { label: "Apply / Join Us", href: "#contact" },
  secondaryCta: { label: "Partner With Us", href: "#contact" },
};
