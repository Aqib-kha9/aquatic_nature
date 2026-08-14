"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SUBSIDIARIES, CORE_VALUES } from "@/data/verticals";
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
  Clock
} from "lucide-react";
import Link from "next/link";

const categories = [
  "ALL",
  "Consultancy",
  "Product & FMCG",
  "Aquaculture",
  "Rural & Finance",
  "Skill & Education",
  "Impact & NGO"
];

const verticalLogos: Record<string, string> = {
  aquacons: "AQC",
  aquaxtract: "AXT",
  aquavex: "AVX",
  "aquatic-finance": "AFD",
  agrix: "AGX",
  "aquatic-aquacare": "AAC",
  aquavital: "AVT",
  "mahima-alf": "MHM",
  "livoxa-foundation": "LVX",
  "nariva-foods": "NRV",
  agrixa: "AXA"
};

const servicePillarsData = [
  {
    number: "01",
    title: "Agriculture & Agri-Enterprise",
    role: "Sustainable Farming & Capacity Building",
    tagline: "Farm Advisory Services • Organic Farming Inputs",
    description: "Providing sustainable agriculture practices, soil testing, horticulture development, capacity building for farmers, and end-to-end agribusiness solutions.",
    image: "/images/eco_bioinput.png",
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
    role: "Fish Farming & Pond Management",
    tagline: "Hatchery & Seed Production • Aquatic Health",
    description: "Delivering complete fish farming guidance, pond management, hatchery seed production, livestock feed advisory, and aquatic health monitoring.",
    image: "/images/eco_aquacare.png",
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
    role: "Value-Added Food Manufacturing",
    tagline: "Multigrain & Millet • Traditional Namkeen",
    description: "Women-led value-added food processing, multigrain products, traditional Bhopali & Ratlami namkeen manufacturing, spices, pickles, and FSSAI compliance.",
    image: "/images/eco_mahima.png",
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
    role: "SHG Incubation & Women Entrepreneurship",
    tagline: "Micro-Enterprise • Vocational Skill Training",
    description: "Empowering rural communities through Self Help Group (SHG) incubation, women entrepreneurship, vocational training, and direct market linkage support.",
    image: "/images/eco_finance.png",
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
    role: "Professional DPR & Government Advisory",
    tagline: "Detailed Project Reports (DPR) • M&E Studies",
    description: "Providing high-level consultancy for NGOs, FPOs, and government departments including DPR preparation, baseline mapping, monitoring, and impact assessment.",
    image: "/images/eco_aquacons.png",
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
    role: "Waste-to-Wealth & Bio-Inputs",
    tagline: "Bio-Stimulants • Aquarium Manufacturing",
    description: "Pioneering waste-to-wealth bio-fertilizers (AquaXtract), digital technology integration, custom aquarium manufacturing, and logistics distribution.",
    image: "/images/eco_agrix.png",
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

export default function VerticalsPage() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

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
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              INTEGRATED SOLUTIONS.
            </h1>

            {/* LINE 2: SUSTAINABLE IMPACT. */}
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              SUSTAINABLE IMPACT.
            </h2>

            {/* TAGLINE */}
            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider uppercase pt-1 leading-normal">
              11 BUSINESS VERTICALS • 6 SERVICE PILLARS • PAN-INDIA FOOTPRINT
            </p>

            {/* NARRATIVE TEXT: TEXT-JUSTIFY */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium uppercase tracking-wide pt-2 text-justify max-w-2xl">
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

      {/* ── 2. CORE SERVICE PILLARS (LANDING PAGE HOVER-EXPANDABLE EDITORIAL ROWS DESIGN) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 font-heading">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-foreground/15">
          <div className="max-w-[600px] space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">
                VERTICAL ARCHITECTURE
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tighter leading-tight font-hero-heading uppercase">
              6 Core <span className="text-[#87CEFA] italic font-light lowercase font-sans">Service Pillars </span>
            </h2>
            <p className="text-xs lg:text-sm text-foreground/60 leading-relaxed font-medium">
              Integrated pillars engineered to create enduring value across communities and enterprise ecosystems.
            </p>
          </div>

          <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0 font-mono">
            <p className="text-xs text-foreground/80 italic font-light leading-relaxed">
              “Hover or tap on any pillar below to explore what we do — from sustainable farming & aquaculture to food manufacturing, rural finance, DPR consultancy, and waste-to-wealth.”
            </p>
          </div>
        </div>

        {/* Bespoke Interactive Hover-Expandable Editorial Rows */}
        <div className="border-t border-foreground/15 font-mono">
          {servicePillarsData.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={item.number}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
                className={`group transition-all duration-300 px-2 py-6 sm:py-8 border-b border-foreground/15 ${
                  isHovered ? "bg-foreground/[0.03]" : "bg-transparent"
                }`}
              >
                {/* Always Visible Primary Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer">
                  <div className="flex items-start sm:items-center gap-4 sm:gap-8">
                    <span className={`font-mono text-sm sm:text-base font-bold transition-colors ${
                      isHovered ? "text-[#87CEFA] font-extrabold" : "text-foreground/40"
                    }`}>
                      {item.number}
                    </span>
                    <div>
                      <h3 className={`text-xl sm:text-3xl font-black text-foreground tracking-tight uppercase transition-all duration-300 font-heading ${
                        isHovered ? "translate-x-2 text-[#87CEFA]" : ""
                      }`}>
                        {item.title}
                      </h3>
                      <p className="text-xs font-mono font-bold text-foreground/60 uppercase tracking-widest mt-1">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="hidden md:inline-block text-xs sm:text-sm font-medium text-foreground/75 uppercase">
                      {item.tagline}
                    </span>
                    <div className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isHovered ? "rotate-45 bg-[#A8D0A6] text-[#101827] border-[#A8D0A6] shadow-md shadow-[#A8D0A6]/20" : "border-foreground/20 text-foreground hover:bg-foreground/5"
                    }`}>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                {/* Smooth Expandable Detail Canvas with Image Preview */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-foreground/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center font-mono">
                        
                        {/* Image Preview Canvas */}
                        <div className="lg:col-span-5 relative rounded-[15px] overflow-hidden border border-foreground/15 aspect-[16/10] bg-foreground/5 shadow-md">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-foreground border border-foreground/10">
                            PILLAR {item.number}
                          </div>
                        </div>

                        {/* Description & Focus Areas Pills */}
                        <div className="lg:col-span-7 space-y-5">
                          <p className="text-xs sm:text-sm text-foreground/80 font-medium leading-relaxed uppercase tracking-wide">
                            {item.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                            {item.focusItems.map((h, i) => (
                              <span key={i} className="text-xs font-semibold text-foreground/80 bg-foreground/5 border border-foreground/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 uppercase">
                                <Check className="w-3.5 h-3.5 text-[#101827] bg-[#A8D0A6] rounded-full p-0.5" />
                                <span>{h}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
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
            <h2 className="text-2xl sm:text-5xl font-black uppercase tracking-tight font-heading text-foreground mt-1">
              11 Ecosystem Verticals
            </h2>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all ${
                  selectedCategory === cat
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
            const logoText = verticalLogos[item.id] || "AQN";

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

                  <div className="flex items-center gap-3 pt-1">
                    <div className="w-11 h-11 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] flex items-center justify-center font-mono font-black text-xs shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      {logoText}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-foreground/40 block uppercase tracking-widest">BRAND UNIT</span>
                      <span className="text-xs font-mono font-bold text-[#87CEFA] uppercase tracking-wide">{item.subtitle}</span>
                    </div>
                  </div>
                </div>

                {/* Middle Column (6 Cols): Brand Title & Full Narrative Description */}
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight font-heading text-foreground group-hover:text-[#87CEFA] transition-colors leading-tight">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm font-mono text-foreground/80 uppercase tracking-wide leading-relaxed font-medium text-justify">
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
          <h2 className="text-2xl sm:text-5xl font-black uppercase tracking-tight font-heading text-foreground">
            Our Foundation & Principles
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 font-mono">
          {CORE_VALUES.map((cv) => (
            <div key={cv.title} className="p-5 sm:p-6 rounded-[15px] bg-foreground/[0.02] border border-foreground/10 text-center space-y-2">
              <HeartHandshake className="w-6 h-6 text-[#A8D0A6] mx-auto" />
              <h3 className="text-sm sm:text-base font-black uppercase font-heading text-foreground">{cv.title}</h3>
              <p className="text-[10px] sm:text-[11px] text-foreground/60 font-bold uppercase tracking-wider leading-relaxed">{cv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10 font-mono">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-3xl font-black uppercase font-heading text-[#A8D0A6]">Partner With Our Verticals</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold uppercase tracking-wider max-w-xl leading-relaxed">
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

    </main>
  );
}
