"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useCollection } from "@/lib/useContent";
import {
  ShieldCheck,
  CheckCircle2,
  Building2,
  Compass,
  Target,
  Sparkles,
  ArrowRight,
  Sparkle,
  Clock,
  X
} from "lucide-react";
import Link from "next/link";

interface CompanyDetailsDoc {
  name: string;
  tagline: string;
  legalStatus: string;
  incorporationDate: string;
  cin: string;
  registeredOffice: string;
  regionalOffice: string;
  corporateOffice: string;
  authorisedCapital: string;
  paidUpCapital: string;
  email: string;
  phone: string;
  website: string;
  approachFormula: string;
  industryFocus: string[];
}

interface Certification {
  id: string;
  name: string;
  badge: string;
  description: string;
}

interface PartnerLogo {
  id: string;
  name: string;
  fullTitle?: string;
  logoBadge?: string;
  img?: string;
  category?: string;
}

interface ColorPillar {
  type?: string;
  name: string;
  hex: string;
  tagline: string;
  represents: string[];
  symbolizes: string[];
}

interface LogoComponent {
  type?: string;
  number: string;
  title: string;
  symbolizes: string[];
  description: string;
}

type BrandPhilosophyDoc = ColorPillar | LogoComponent;

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  category?: string;
  highlights?: string[];
}

interface ImpactMetric {
  id: string;
  count: string;
  label: string;
  category?: string;
  description?: string;
  iconName?: string;
}

const companyDetailsFallback: CompanyDetailsDoc = {
  name: "AQUATIC NATURE PRIVATE LIMITED",
  tagline: "Sustaining Nature, Empowering Tomorrow",
  legalStatus: "Private Limited Company (Companies Act, 2013)",
  incorporationDate: "28 March 2023",
  cin: "U32909MP2023PTC065024",
  registeredOffice: "Om Nagar Colony Near MPEB, Bada Malehra, District Chhatarpur, Madhya Pradesh — 471311",
  regionalOffice: "Shahpura Near Bansal Hospital , Bhopal 462016",
  corporateOffice: "Gali No. 14, Rajendra Nagar, Satna, Madhya Pradesh",
  authorisedCapital: "₹15 Lakh",
  paidUpCapital: "₹50,000",
  email: "info@aquaticnature.in",
  phone: "+91 755-4322241",
  website: "https://aquaticnature.in",
  approachFormula: "Products + Professional Services + Technology + Partnerships = Sustainable Business Growth",
  industryFocus: [
    "Agriculture",
    "Aquaculture",
    "Fisheries",
    "Rural Development",
    "Food Manufacturing & Marketing"
  ]
};

const CERTIFICATIONSFallback: Certification[] = [
  {
    id: "startup-india",
    name: "Registered Startup India",
    badge: "Startup India",
    description: "Recognized by Department for Promotion of Industry and Internal Trade (DPIIT)."
  },
  {
    id: "iso-9005",
    name: "ISO 9005:2015 Certified",
    badge: "ISO Certified",
    description: "Certified Quality Management System for high excellence in operations & manufacturing."
  },
  {
    id: "nfdb",
    name: "NFDB Certified",
    badge: "NFDB",
    description: "Certified by National Fisheries Development Board."
  },
  {
    id: "skill-india",
    name: "Skill India Certified Trainer",
    badge: "Skill India",
    description: "Accredited training partner for vocational skill development."
  },
  {
    id: "fssai",
    name: "FSSAI Certified",
    badge: "FSSAI Approved",
    description: "Licensed for food safety and manufacturing standards."
  },
  {
    id: "undp",
    name: "UNDP Certified",
    badge: "Climate Resilience",
    description: "Special Recognition for Climate Resilience & Sustainable Livelihoods."
  }
];

const PARTNER_ORGANISATIONSFallback: PartnerLogo[] = [
  { id: "nabard", name: "NABARD", fullTitle: "National Bank for Agriculture and Rural Development", logoBadge: "NAB", img: "/Gov. Associations/Picture181.png", category: "Govt / Finance" },
  { id: "jjm", name: "Jal Jeevan Mission", fullTitle: "Har Ghar Jal - Jal Jeevan Mission", logoBadge: "JJM", img: "/Gov. Associations/Picture182.jpg", category: "Govt Mission" },
  { id: "mp-shasan", name: "MP Shasan", fullTitle: "Government of Madhya Pradesh", logoBadge: "MP", img: "/Gov. Associations/Picture183.jpg", category: "State Govt" },
  { id: "srlm", name: "Aajeevika", fullTitle: "State Rural Livelihood Mission (SRLM)", logoBadge: "SRLM", img: "/Gov. Associations/Picture184.jpg", category: "Rural Livelihood" },
  { id: "wateraid", name: "WaterAid", fullTitle: "WaterAid", logoBadge: "WA", img: "/Gov. Associations/Picture185.jpg", category: "NGO" },
  { id: "wrd-raj", name: "WRD Rajasthan", fullTitle: "Water Resources Department Rajasthan", logoBadge: "WRD", img: "/Gov. Associations/Picture186.jpg", category: "State Govt" },
  { id: "nabcons", name: "NABCONS", fullTitle: "NABARD Consultancy Services", logoBadge: "NAB", img: "/Gov. Associations/Picture187.jpg", category: "Govt / Consultancy" },
  { id: "nfdb", name: "NFDB", fullTitle: "National Fisheries Development Board", logoBadge: "NFDB", img: "/Gov. Associations/Picture190.jpg", category: "Fisheries" },
  { id: "fist", name: "FIST", fullTitle: "Fund for Improvement of S&T Infrastructure", logoBadge: "FIST", img: "/Gov. Associations/Picture193.jpg", category: "Infrastructure" },
  { id: "namami-gange", name: "Namami Gange", fullTitle: "National Mission for Clean Ganga", logoBadge: "NMCG", img: "/Gov. Associations/Picture194.jpg", category: "Govt Mission" },
  { id: "wrd-equity", name: "WRD", fullTitle: "Equity Efficiency Sustainability WRD", logoBadge: "WRD", img: "/Gov. Associations/Picture196.jpg", category: "Water Resources" },
  { id: "rgca", name: "RGCA", fullTitle: "Rajiv Gandhi Centre for Aquaculture", logoBadge: "RGCA", img: "/Gov. Associations/Picture197.jpg", category: "Aquaculture" },
  { id: "wrd-raj-2", name: "WRD Rajasthan", fullTitle: "Water Resources Department Rajasthan", logoBadge: "WRD", img: "/Gov. Associations/Picture198.jpg", category: "State Govt" },
  { id: "trlm", name: "TRLM", fullTitle: "Tripura Rural Livelihood Mission", logoBadge: "TRLM", img: "/Gov. Associations/Picture199.jpg", category: "Rural Livelihood" },
  { id: "rlbcau", name: "RLB CAU", fullTitle: "Rani Lakshmi Bai Central Agricultural University", logoBadge: "CAU", img: "/Gov. Associations/Picture200.png", category: "Agriculture Univ" },
  { id: "karnataka-fip", name: "Karnataka FIP", fullTitle: "Karnataka State FIP Small Pelagic Purse Seine Fisheries", logoBadge: "FIP", img: "/Gov. Associations/Picture201.jpg", category: "Fisheries" },
  { id: "ncdc", name: "NCDC", fullTitle: "National Cooperative Development Corporation", logoBadge: "NCDC", img: "/Gov. Associations/Picture202.jpg", category: "Cooperative" },
  { id: "ddugky", name: "DDU-GKY", fullTitle: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana", logoBadge: "DDU", img: "/Gov. Associations/Picture203.jpg", category: "Skill Development" },
  { id: "tribes-india", name: "Tribes India", fullTitle: "Tribes India", logoBadge: "TRI", img: "/Gov. Associations/Picture204.jpg", category: "Tribal Dev" },
  { id: "apaari", name: "APAARI", fullTitle: "APAARI", logoBadge: "APR", img: "/Gov. Associations/Picture205.jpg", category: "Agriculture" },
  { id: "sfac", name: "SFAC", fullTitle: "Small Farmers' Agribusiness Consortium", logoBadge: "SFAC", img: "/Gov. Associations/Picture206.jpg", category: "Agribusiness" },
  { id: "manage", name: "MANAGE", fullTitle: "National Institute of Agricultural Extension Management", logoBadge: "MNG", img: "/Gov. Associations/Picture207.jpg", category: "Agri Extension" }
];

const brandPhilosophyFallback: BrandPhilosophyDoc[] = [
  {
    type: "color",
    name: "Dark Blue",
    hex: "#0F2B5B",
    tagline: "Trust & Excellence",
    represents: ["Trust", "Professionalism", "Leadership", "Stability", "Business Excellence"],
    symbolizes: ["Commitment to delivering reliable and sustainable business solutions."]
  },
  {
    type: "color",
    name: "Light Blue",
    hex: "#2596BE",
    tagline: "Water & Innovation",
    represents: ["Water", "Life", "Innovation", "Knowledge", "Scientific Progress"],
    symbolizes: ["Expertise in Aquaculture", "Environmental Sustainability"]
  },
  {
    type: "color",
    name: "White",
    hex: "#FFFFFF",
    tagline: "Integrity & Transparency",
    represents: ["Purity", "Honesty", "Transparency", "Ethical Business Practices"],
    symbolizes: ["Responsible Governance", "Long-term Partnerships"]
  },
  {
    type: "color",
    name: "Grey",
    hex: "#6B7280",
    tagline: "Balance & Resilience",
    represents: ["Balance", "Resilience", "Technology", "Practical Solutions"],
    symbolizes: ["Harmony between Nature and Modern Innovation"]
  },
  {
    type: "logoComponent",
    number: "01",
    title: "DOLPHIN",
    symbolizes: [
      "Intelligence & Agility",
      "Healthy Aquatic Ecosystems",
      "Sustainable Aquaculture Commitment",
      "Protection of Aquatic Biodiversity"
    ],
    description: "Represents nature's intelligence and our dedication to thriving water ecosystems."
  },
  {
    type: "logoComponent",
    number: "02",
    title: "CIRCLE",
    symbolizes: [
      "Unity & Wholeness",
      "Continuity & Sustainability",
      "Interconnected relationship between Nature, Communities, and Growth"
    ],
    description: "Signifies our holistic approach where environment, people, and economy move together."
  },
  {
    type: "logoComponent",
    number: "03",
    title: "GROWTH GRAPH",
    symbolizes: [
      "Continuous Economic Progress",
      "Innovation & Entrepreneurship",
      "Economic Empowerment of Farmers, Youth & Rural Communities"
    ],
    description: "Reflects rising trajectory and sustained empowerment across rural India."
  },
  {
    type: "logoComponent",
    number: "04",
    title: "BLUE COLOUR",
    symbolizes: [
      "Water Resources",
      "Trust & Reliability",
      "Professionalism & Integrity",
      "Environmental Responsibility"
    ],
    description: "Emphasizes our deep connection to water management and ethical business standards."
  },
  {
    type: "logoComponent",
    number: "05",
    title: "WHITE SPACE",
    symbolizes: [
      "Transparency in Operations",
      "Integrity & Ethical Practices",
      "Purity of Mission"
    ],
    description: "Highlights open governance and clean business practices with all stakeholders."
  },
  {
    type: "logoComponent",
    number: "06",
    title: "OUR PROMISE",
    symbolizes: [
      "Building a future where nature thrives",
      "Empowering communities to prosper",
      "Creating lasting positive impact for generations"
    ],
    description: "Together, we build a future where nature thrives, communities prosper and sustainable development creates lasting impact."
  }
];

const GROWTH_TIMELINEFallback: TimelineEvent[] = [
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

const IMPACT_STAT_IDS = ["ngos-supported", "farmers-registered", "verticals"] as const;

const IMPACT_METRICSFallback: ImpactMetric[] = [
  {
    id: "ngos-supported",
    count: "31+",
    label: "NGOs Supported",
    category: "Consultancy & Capacity Building",
    description: "Supported through project consultancy, DPRs, SOPs & impact assessment services."
  },
  {
    id: "farmers-registered",
    count: "2,896+",
    label: "Farmers",
    category: "Grassroots Reach",
    description: "Registered under sustainable farming, bio-input, and livelihood programs."
  },
  {
    id: "verticals",
    count: "11",
    label: "Verticals",
    category: "Business Portfolio",
    description: "Active business verticals & subsidiary brands under AQUATIC Nature."
  }
];

export default function AboutPage() {
  const [activeLogo, setActiveLogo] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 85%"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [companyDocs] = useCollection<CompanyDetailsDoc>("siteConfig", {}, [companyDetailsFallback]);
  const COMPANY_DETAILS = companyDocs[0] ?? companyDetailsFallback;

  const [CERTIFICATIONS] = useCollection<Certification>("certifications", {}, CERTIFICATIONSFallback);
  const [PARTNER_ORGANISATIONS] = useCollection<PartnerLogo>("partners", {}, PARTNER_ORGANISATIONSFallback);

  const [brandDocs] = useCollection<BrandPhilosophyDoc>("brandPhilosophy", {}, brandPhilosophyFallback);
  // NOTE: brandPhilosophy also contains seeded `type: "vision"` docs (statement + order only,
  // no symbolizes/represents) — narrow strictly to color docs so they never leak into the
  // Color Philosophy grid below (would crash on color.symbolizes[0]).
  const COLOR_PHILOSOPHY = brandDocs.filter((d) => d.type === "color") as ColorPillar[];
  const LOGO_COMPONENTS = brandDocs.filter((d) => d.type === "logoComponent") as LogoComponent[];

  const [GROWTH_TIMELINE] = useCollection<TimelineEvent>("timelineEvents", { placement: "about" }, GROWTH_TIMELINEFallback);

  const [impactMetrics] = useCollection<ImpactMetric>("impactMetrics", {}, IMPACT_METRICSFallback);

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">

      {/* ── 1. HERO SECTION ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* LEFT COLUMN (7 COLS): TAGLINE, HEADLINES, CIN & NARRATIVE PARAGRAPH */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">

            {/* CATEGORY SUB-LABEL */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2">
              ABOUT AQUATIC NATURE PRIVATE LIMITED
            </div>

            {/* LINE 1: SUSTAINING NATURE. */}
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
              Sustaining Nature.
            </h1>

            {/* LINE 2: EMPOWERING TOMORROW. */}
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight sm:whitespace-nowrap">
              Empowering Tomorrow.
            </h2>

            {/* CIN NUMBER & LEGAL DETAILS */}
            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider pt-1 leading-normal">
              INCORPORATED: {COMPANY_DETAILS.incorporationDate} • CIN: {COMPANY_DETAILS.cin} • MADHYA PRADESH, INDIA
            </p>

            {/* NARRATIVE TEXT: TEXT-JUSTIFY TO FILL FULL WIDTH WITH NO GAPS ON THE RIGHT EDGE */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
              AQUATIC Nature Private Limited is a reliable and forward-thinking business entity delivering products, professional services, technology, and strategic partnerships across agriculture, aquaculture, food processing, and rural development.
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CROPPED PNG IMAGE CONTAINER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
              <img
                src="/about_us.png"
                alt="Aquatic Nature Professional"
                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
              />
            </div>
          </div>

        </div>

        {/* ── LEGAL SNAPSHOT BAR UNDER HERO SECTION ── */}
        <div className="py-2 sm:py-3 mt-8 sm:mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-[15px] border border-foreground/10 font-mono">
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">LEGAL STATUS</span>
              <span className="text-xs sm:text-sm font-black uppercase text-foreground">PRIVATE LIMITED</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">INCORPORATION</span>
              <span className="text-xs sm:text-sm font-black uppercase text-foreground">{COMPANY_DETAILS.incorporationDate}</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">AUTH. CAPITAL</span>
              <span className="text-xs sm:text-sm font-black uppercase text-[#A8D0A6]">{COMPANY_DETAILS.authorisedCapital}</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">PAID-UP CAPITAL</span>
              <span className="text-xs sm:text-sm font-black uppercase text-[#A8D0A6]">{COMPANY_DETAILS.paidUpCapital}</span>
            </div>
          </div>
        </div>

      </section>

      {/* ── 2. IMPACT STATS ROW (driven by impactMetrics collection — 31+ NGOs, 2,896+ Farmers, 11 Verticals) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-4 sm:py-6">
        <div className="grid grid-cols-3 gap-4 sm:gap-6 font-mono text-center items-center py-2">
          {IMPACT_STAT_IDS.map((id) => {
            const stat =
              impactMetrics.find((m) => m.id === id) ??
              IMPACT_METRICSFallback.find((f) => f.id === id)!;
            return (
              <div key={id} className="space-y-1">
                <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#A8D0A6] font-heading block tracking-tight">
                  {stat.count}
                </span>
                <span className="text-[10px] sm:text-sm font-black text-foreground/70 uppercase tracking-widest block pt-1">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 3. VISION & MISSION (SUPER MINIMALIST ELEGANT TYPOGRAPHY) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-14 border-t border-foreground/10">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-14 font-mono">

          {/* Vision */}
          <div className="border-l-2 border-[#A8D0A6] pl-6 space-y-3">
            <span className="text-[10px] font-black text-[#A8D0A6] uppercase tracking-[0.25em] block">
              STRATEGIC DIRECTION
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight font-heading text-foreground">
              Our Vision
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium tracking-wide text-justify pt-1">
              The objective is to establish AQUATIC Nature Private Limited as a reliable and forward-thinking business entity that provides high-quality products and technology-oriented solutions in the fields of agriculture, aquaculture, food processing, and related sectors both in India and international markets.
            </p>
          </div>

          {/* Mission */}
          <div className="border-l-2 border-[#A8D0A6] pl-6 space-y-3">
            <span className="text-[10px] font-black text-[#A8D0A6] uppercase tracking-[0.25em] block">
              CORE PURPOSE
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight font-heading text-foreground">
              Our Mission
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium tracking-wide text-justify pt-1">
              To generate enduring business value by offering high-quality products, delivering professional services, fostering innovation, leveraging technology, and establishing strategic partnerships for sustained growth.
            </p>
          </div>

        </div>
      </section>

      {/* ── 3.5. FOUNDER ADDRESS FULL-WIDTH VIDEO SECTION ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 font-heading">
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A8D0A6]" />
            <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-[#A8D0A6] uppercase font-mono">
              LEADERSHIP ADDRESS & VISION
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-hero-heading">
                Founder Address <span className="text-[#87CEFA] italic font-light lowercase font-sans">& </span> Keynote
              </h2>
              <p className="text-xs sm:text-sm text-foreground/70 font-mono font-medium pt-1">
                Dr. Ankit R. Upadhyay (Chairman) on driving sustainable aquatic & rural growth across India.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 font-mono">
              <span className="px-4 py-1.5 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] dark:text-[#A8D0A6] text-xs font-black uppercase">
                <span>KEYNOTE VIDEO</span>
              </span>
            </div>
          </div>
        </div>

        {/* FULL-WIDTH VIDEO PLAYER CONTAINER */}
        <div className="relative w-full rounded-[20px] overflow-hidden border-2 border-emerald-600/40 shadow-xl bg-black h-[300px] sm:h-[420px] lg:h-[480px] group">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/hero-consultancy.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>

          {/* Video Overlay Bottom Caption Bar */}
          <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono pointer-events-none">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-[#A8D0A6] tracking-widest">DR. ANKIT R. UPADHYAY • CHAIRMAN & FOUNDER</span>
              <h4 className="text-base sm:text-xl font-black font-heading text-white">“Building Sustainable Aquatic Ecosystems For Rural India”</h4>
            </div>
            <Link
              href="/team"
              className="pointer-events-auto px-6 py-3 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black text-xs uppercase tracking-wider transition-transform hover:scale-105 shrink-0 shadow-md"
            >
              MEET LEADERSHIP TEAM →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. CERTIFICATIONS & PARTNER ECOSYSTEM ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-12 border-t border-foreground/10">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#A8D0A6] uppercase">CREDENTIALS & COMPLIANCE</span>
          <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground">
            Registrations & Certifications
          </h2>
        </div>

        {/* 6 Certification Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 font-mono">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="p-5 sm:p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6]/50 transition-all shadow-sm flex items-start gap-4"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#A8D0A6]/20 text-[#101827] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] sm:text-[10px] font-mono font-black uppercase text-[#A8D0A6] tracking-wider block">{cert.badge}</span>
                <h3 className="text-sm sm:text-base font-black font-heading text-foreground">{cert.name}</h3>
                <p className="text-[11px] sm:text-xs font-mono text-foreground/60 tracking-wide leading-relaxed">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 13 Partner Ecosystem Grid with Logos */}
        <div className="p-5 sm:p-10 rounded-[15px] bg-foreground/[0.02] border border-foreground/10 space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest text-[#A8D0A6]">GOVERNMENT AFFILIATIONS</span>
              <h3 className="text-xl sm:text-2xl font-black font-heading text-foreground">Government Associations</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#A8D0A6]/20 text-[#101827] font-mono font-black text-[10px] sm:text-xs uppercase shrink-0">
              22 KEY BODIES
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
            {PARTNER_ORGANISATIONS.map((partner) => (
              <div
                key={partner.id}
                className="p-3 sm:p-4 rounded-[15px] bg-background border border-foreground/10 flex flex-col items-center justify-center text-center hover:scale-105 transition-transform space-y-2"
              >
                {/* LOGO EMBLEM BADGE / IMAGE */}
                <div
                  onClick={() => partner.img && setActiveLogo(partner.img)}
                  className={`w-12 h-12 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 flex items-center justify-center font-mono font-black text-[10px] overflow-hidden relative ${partner.img ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
                >
                  {partner.img ? (
                    <img src={partner.img} alt={partner.name} className="w-full h-full object-contain p-1" />
                  ) : (
                    <span className="text-[#101827]">{partner.logoBadge || partner.name.slice(0, 3)}</span>
                  )}
                </div>

                <span className="font-mono text-xs sm:text-base font-black tracking-wider text-foreground">{partner.name}</span>
                <span className="text-[8px] sm:text-[9px] font-mono font-bold uppercase tracking-wider text-foreground/50 line-clamp-2">{partner.fullTitle}</span>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ── 5. BRAND COLOR PHILOSOPHY ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-14 border-t border-foreground/10 space-y-6 font-mono">
        <div>
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#A8D0A6] uppercase">
            BRAND IDENTITY
          </span>
          <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground mt-1">
            Color Philosophy
          </h2>
          <p className="text-xs sm:text-sm font-mono text-foreground/60 mt-1 tracking-wide italic">
            “The colours in our logo reflect our values, our work and our commitment towards a sustainable and prosperous future.”
          </p>
        </div>

        {/* 4 Clean Text Columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          {COLOR_PHILOSOPHY.map((color) => (
            <div key={color.name} className="space-y-2">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-5 h-5 rounded-full border border-foreground/20 shrink-0"
                  style={{ backgroundColor: color.hex }}
                />
                <h3 className="font-heading text-base font-black text-foreground">{color.name}</h3>
                <span className="text-[10px] font-bold text-foreground/40">({color.hex})</span>
              </div>

              <span className="text-[10px] font-black text-[#A8D0A6] uppercase tracking-wider block">
                {color.tagline}
              </span>

              <p className="text-xs text-foreground/80 tracking-wide leading-relaxed font-medium">
                {color.symbolizes?.[0] ?? ""}
              </p>

              <div className="flex flex-wrap gap-1 pt-1">
                {(color.represents ?? []).map((rep) => (
                  <span key={rep} className="text-[9px] font-bold uppercase text-foreground/60 bg-foreground/5 px-2 py-0.5 rounded">
                    {rep}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 6. LOGO PHILOSOPHY (CLEAN HEADER & LOGO THUMBNAILS) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 space-y-8 font-mono">

        <div>
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#87CEFA] uppercase">
            SYMBOLISM & BRAND EMBLEM
          </span>
          <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground mt-1">
            Logo Philosophy
          </h2>
        </div>

        {/* 6 Logo Component Cards with Clean Logo Image Thumbnails */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOGO_COMPONENTS.map((item) => (
            <div
              key={item.number}
              className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#87CEFA]/60 transition-all space-y-4 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header Row: Element Tag + Clean Round Logo Image Thumbnail */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#A8D0A6]/20 text-[#101827] font-mono font-black text-[10px] uppercase">
                    ELEMENT {item.number}
                  </span>


                </div>

                <h3 className="text-xl font-black font-heading text-foreground">{item.title}</h3>

                <p className="text-xs font-bold text-foreground/60 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <ul className="space-y-1.5 pt-3 border-t border-foreground/10 font-mono">
                {(item.symbolizes ?? []).map((sym, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] font-bold text-foreground/80 uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A8D0A6] shrink-0 mt-0.5" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </section>

      {/* ── 7. JOURNEY OF GROWTH (12 MILESTONES IN LANDING PAGE ZIG-ZAG TIMELINE DESIGN) ── */}
      <section ref={timelineRef} className="relative w-full py-16 lg:py-24 bg-background overflow-hidden border-t border-foreground/5 font-heading">
        <div className="container mx-auto px-2 max-w-[1400px]">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-8 mb-16 lg:mb-24">
            <div className="flex flex-col items-start space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#A8D0A6]" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">AQUATIC NATURE ROADMAP</span>
              </div>
              <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
                Journey of Growth <br />
                <span className="text-[#87CEFA] italic font-light">(2023–2028)</span>
              </h2>
            </div>
            <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md">
              <p className="text-xs text-foreground/75 leading-relaxed font-light italic">
                ONE MISSION • MULTIPLE VERTICALS • SUSTAINABLE FUTURE
              </p>
            </div>
          </div>

          {/* Visual Zig-Zag Roadmap Container */}
          <div className="relative font-mono">

            {/* SVG Thick Glowing Zig-Zag Scroll Path (Desktop) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="zigzag-laser-gradient-about-12" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#A8D0A6" />
                  <stop offset="50%" stopColor="#87CEFA" />
                  <stop offset="100%" stopColor="#A8D0A6" />
                </linearGradient>
              </defs>

              <path
                d="M 50 1 Q 40 5, 50 9 T 50 17 T 50 25 T 50 33 T 50 41 T 50 49 T 50 57 T 50 65 T 50 73 T 50 81 T 50 89 T 50 97"
                stroke="rgba(168, 208, 166, 0.15)"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
              />

              <motion.path
                d="M 50 1 Q 40 5, 50 9 T 50 17 T 50 25 T 50 33 T 50 41 T 50 49 T 50 57 T 50 65 T 50 73 T 50 81 T 50 89 T 50 97"
                stroke="url(#zigzag-laser-gradient-about-12)"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                style={{ pathLength: scaleY }}
              />
            </svg>

            {/* Mobile SVG Laser Zig-Zag Path */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none md:hidden" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="mobile-zigzag-gradient-about-12" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#A8D0A6" />
                  <stop offset="50%" stopColor="#87CEFA" />
                  <stop offset="100%" stopColor="#A8D0A6" />
                </linearGradient>
              </defs>

              <path
                d="M 5 1 Q 12 5, 5 9 T 5 17 T 5 25 T 5 33 T 5 41 T 5 49 T 5 57 T 5 65 T 5 73 T 5 81 T 5 89 T 5 97"
                stroke="rgba(168, 208, 166, 0.2)"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />

              <motion.path
                d="M 5 1 Q 12 5, 5 9 T 5 17 T 5 25 T 5 33 T 5 41 T 5 49 T 5 57 T 5 65 T 5 73 T 5 81 T 5 89 T 5 97"
                stroke="url(#mobile-zigzag-gradient-about-12)"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                style={{ pathLength: scaleY }}
              />
            </svg>

            {/* Milestones Stack */}
            <div className="space-y-6 sm:space-y-8 relative z-10">
              {GROWTH_TIMELINE.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.03 }}
                    className={`flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-8 relative pl-9 md:pl-0 ${isEven ? "md:flex-row-reverse" : ""
                      }`}
                  >
                    {/* Glowing 3D Node Dot on Central/Left Rail */}
                    <div className="absolute left-3.5 md:left-1/2 -translate-x-1/2 top-2 md:top-6 w-5 h-5 md:w-7 md:h-7 rounded-full bg-background border-2 border-[#A8D0A6] flex items-center justify-center shadow-md z-20">
                      <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#A8D0A6] animate-pulse" />
                    </div>

                    {/* Direct Text Layout */}
                    <div className="w-full md:w-1/2 space-y-2 p-2 sm:p-6 group">
                      {/* Meta Row: Year Badge + Category + Step Index */}
                      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                        <span className="bg-[#A8D0A6] text-[#101827] text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full shadow-sm">
                          {item.date}
                        </span>
                        <span className="text-[10px] sm:text-xs font-mono font-black text-[#87CEFA] uppercase tracking-wider">
                          MILESTONE {idx < 9 ? `0${idx + 1}` : idx + 1}
                        </span>
                        {item.category && (
                          <span className="text-[9px] font-mono font-bold text-foreground/40 uppercase tracking-wider">
                            • {item.category}
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1 sm:space-y-2">
                        <h3 className="text-base sm:text-2xl font-black text-foreground tracking-tight group-hover:text-[#87CEFA] transition-colors leading-tight font-heading">
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Empty Opposite Column for Desktop Symmetrical Balance */}
                    <div className="hidden md:block w-1/2" />

                  </motion.div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* ── CTA TO VERTICALS ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2 font-mono">
            <h3 className="text-xl sm:text-3xl font-black font-heading text-[#A8D0A6]">Explore Our 11 Business Verticals</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold tracking-wider max-w-xl leading-relaxed">
              Discover how AQUACONS, AquaXtract, Mahima, Nariva Foods & our subsidiaries drive integrated rural growth.
            </p>
          </div>
          <Link
            href="/verticals"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-lg shrink-0 flex items-center justify-center gap-2 text-center"
          >
            <span>EXPLORE VERTICALS</span> <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <AnimatePresence>
        {activeLogo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLogo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-3xl w-full aspect-video sm:aspect-square md:aspect-video bg-white rounded-2xl overflow-hidden shadow-2xl p-4 sm:p-8 flex items-center justify-center cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveLogo(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/5 hover:bg-black/10 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-black/70" />
              </button>
              <img src={activeLogo} alt="Full Logo" className="w-full h-full object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
