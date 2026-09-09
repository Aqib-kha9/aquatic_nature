"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCollection } from "@/lib/useContent";
import {
  Layers,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkle,
  Filter,
  ShieldCheck,
  HeartHandshake,
  Check,
  Clock,
  X
} from "lucide-react";
import Link from "next/link";

interface Vertical {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: "Consultancy" | "Product & FMCG" | "Aquaculture" | "Rural & Finance" | "Skill & Education" | "Impact & NGO";
  focusAreas: string[];
  slug: string;
  /** Brand emblem path (public/ Our Domains (Sub – Branches)/…) — drives the logo emblem + lightbox. */
  logo?: string;
}

interface CoreValue {
  title: string;
  desc: string;
}

const SUBSIDIARIESFallback: Vertical[] = [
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

const CORE_VALUESFallback: CoreValue[] = [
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

export default function VerticalsPage() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activeLogo, setActiveLogo] = useState<string | null>(null);

  const [SUBSIDIARIES] = useCollection<Vertical>("verticals", {}, SUBSIDIARIESFallback);
  const [CORE_VALUES] = useCollection<CoreValue>("coreValues", {}, CORE_VALUESFallback);

  // Filter pills derived from the seeded category values (first-appearance order —
  // identical to the previously hardcoded list: Consultancy, Product & FMCG,
  // Aquaculture, Rural & Finance, Skill & Education, Impact & NGO).
  const categories = [
    "ALL",
    ...SUBSIDIARIES.reduce<string[]>((acc, sub) => {
      if (!acc.includes(sub.category)) acc.push(sub.category);
      return acc;
    }, [])
  ];

  const filteredSubsidiaries =
    selectedCategory === "ALL"
      ? SUBSIDIARIES
      : SUBSIDIARIES.filter((sub) => sub.category === selectedCategory);

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">

      {/* ── 1. HERO BANNER (WITH HERO IMAGE) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* LEFT COLUMN (7 COLS) */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">

            {/* CATEGORY SUB-LABEL */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2">
              AQUATIC NATURE ECOSYSTEM & 11 VERTICALS
            </div>

            {/* LINE 1: INTEGRATED SOLUTIONS. */}
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
              Integrated Solutions.
            </h1>

            {/* LINE 2: SUSTAINABLE IMPACT. */}
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight sm:whitespace-nowrap">
              Sustainable Impact.
            </h2>

            {/* TAGLINE */}
            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider pt-1 leading-normal">
              11 BUSINESS VERTICALS • 6 SERVICE PILLARS • PAN-INDIA FOOTPRINT
            </p>

            {/* NARRATIVE TEXT: TEXT-JUSTIFY */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
              Delivering integrated, innovative, and sustainable solutions across agriculture, aquaculture, food manufacturing, micro-finance, skill training, circular economy waste-to-wealth, and social development.
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CROPPED PNG IMAGE CONTAINER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
              <img
                src="/about_us.png"
                alt="Aquatic Nature Business Verticals"
                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
              />
            </div>
          </div>

        </div>
      </section>


      {/* ── 3. 11 SUBSIDIARY BRANDS (OPTION 3: FULL-WIDTH MAGAZINE EDITORIAL ROWS WITH BRAND LOGOS) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 font-heading">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-foreground/15">
          <div>
            <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#87CEFA] uppercase">
              PORTFOLIO BRANDS
            </span>
            <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground mt-1">
              11 Ecosystem Verticals
            </h2>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all ${selectedCategory === cat
                  ? "bg-[#A8D0A6] text-[#101827] shadow-sm"
                  : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Magazine Editorial Rows */}
        <div className="divide-y divide-foreground/10 border-b border-foreground/10 font-mono">
          {filteredSubsidiaries.map((item, idx) => {
            const logoText = item.logo || "AQN";

            return (
              <div
                key={item.id}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start hover:bg-foreground/[0.015] transition-colors px-2 group"
              >
                {/* Left Column (3 Cols): Index + Logo Emblem + Category */}
                <div className="lg:col-span-3 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-base font-black text-[#A8D0A6]">
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#A8D0A6]/20 text-[#101827] dark:text-[#A8D0A6] font-mono font-black text-[9px] uppercase">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                    <div
                      onClick={() => logoText.startsWith("/") && setActiveLogo(logoText)}
                      className={`w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center font-mono font-black text-xs shrink-0 transition-transform relative ${logoText.startsWith("/") ? "cursor-pointer hover:scale-105" : "group-hover:scale-105"}`}
                    >
                      {logoText.startsWith("/") ? (
                        <img src={logoText} alt={item.name} className="w-full h-full object-contain drop-shadow-sm" />
                      ) : (
                        <div className="w-full h-full rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 flex items-center justify-center shadow-sm">
                          <span className="text-[#101827]">{logoText}</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-foreground/40 block uppercase tracking-widest">BRAND UNIT</span>
                      <span className="text-xs sm:text-sm font-mono font-bold text-[#87CEFA] uppercase tracking-wide leading-tight">{item.subtitle}</span>
                    </div>
                  </div>
                </div>

                {/* Middle Column (6 Cols): Brand Title & Full Narrative Description */}
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="text-2xl sm:text-4xl font-black tracking-tight font-heading text-foreground group-hover:text-[#87CEFA] transition-colors leading-tight">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm font-mono text-foreground/80 tracking-wide leading-relaxed font-medium text-justify">
                    {item.description}
                  </p>
                </div>

                {/* Right Column (3 Cols): Focus Area Tags + Product CTA Link */}
                <div className="lg:col-span-3 space-y-3">
                  <span className="text-[9px] font-mono font-black uppercase text-foreground/40 block tracking-widest">KEY FOCUS AREAS</span>
                  <div className="flex flex-wrap gap-1">
                    {item.focusAreas.map((fa) => (
                      <span key={fa} className="text-[9px] font-bold uppercase px-2.5 py-1 rounded bg-foreground/5 text-foreground/80 border border-foreground/5">
                        {fa}
                      </span>
                    ))}
                  </div>

                  {(item.id === "nariva-foods" || item.id === "mahima-alf" || item.id === "aquaxtract" || item.id === "aquatic-aquacare") && (
                    <div className="pt-2">
                      <Link
                        href={`/products/${item.slug}`}
                        className="text-xs font-mono font-black text-[#87CEFA] hover:text-[#A8D0A6] inline-flex items-center gap-1.5 uppercase transition-colors"
                      >
                        <span>VIEW PRODUCTS</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* ── 4. CORE VALUES ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-12 border-t border-foreground/10 font-mono">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#A8D0A6] uppercase">ECOSYSTEM VALUES</span>
          <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground">
            Our Foundation & Principles
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 font-mono">
          {CORE_VALUES.map((cv) => (
            <div key={cv.title} className="p-5 sm:p-6 rounded-[15px] bg-foreground/[0.02] border border-foreground/10 text-center space-y-2">
              <HeartHandshake className="w-6 h-6 text-[#A8D0A6] mx-auto" />
              <h3 className="text-sm sm:text-base font-black font-heading text-foreground">{cv.title}</h3>
              <p className="text-[10px] sm:text-[11px] text-foreground/60 font-bold tracking-wider leading-relaxed">{cv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10 font-mono">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-3xl font-black font-heading text-[#A8D0A6]">Partner With Our Verticals</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold tracking-wider max-w-xl leading-relaxed">
              Inquire about DPR preparation, SHG incubation, bio-input supply, or products distribution.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-lg shrink-0 flex items-center justify-center gap-2 text-center"
          >
            <span>GET IN TOUCH</span> <ArrowRight className="w-4 h-4" />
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
