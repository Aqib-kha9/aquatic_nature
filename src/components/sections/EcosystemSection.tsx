"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check, Sparkle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ServicePillar {
  id: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  highlights: string[];
  metric: string;
  image: string;
  href: string;
}

const pillars: ServicePillar[] = [
  {
    id: "01",
    name: "Agriculture & Agri-Enterprise",
    role: "Sustainable Farming & Capacity Building",
    tagline: "Farm Advisory Services • Organic Farming Inputs",
    description: "We provide comprehensive farm advisory services, organic inputs, and capacity building programs to modernize agriculture and enhance farmers' yields sustainably.",
    highlights: ["Farm Advisory Services", "Organic Farming Inputs", "Yield Optimization"],
    metric: "Farming Tech",
    image: "/Agri ex (Farmer Natural Farming traning)/Picture24.jpg", // Or appropriate image
    href: "/verticals",
  },
  {
    id: "02",
    name: "Aquaculture, Fisheries & Animal Husbandry",
    role: "Fish Farming & Pond Management",
    tagline: "Hatchery & Seed Production • Aquatic Health",
    description: "Expert guidance in fish farming, pond management, and aquatic health to ensure sustainable aquaculture growth and maximized profitability for farmers.",
    highlights: ["Hatchery & Seed Production", "Aquatic Health", "Pond Management"],
    metric: "Aquaculture",
    image: "/Aquacare All Type Aquariam Reletated Work/Picture58.jpg",
    href: "/verticals",
  },
  {
    id: "03",
    name: "Food Processing & Manufacturing",
    role: "Value-Added Food Manufacturing",
    tagline: "Multigrain & Millet • Traditional Namkeen",
    description: "Driving value addition through our women-led food processing units, crafting premium quality multigrain products and traditional local snacks.",
    highlights: ["Multigrain & Millet", "Traditional Namkeen", "Value-Added Food"],
    metric: "FMCG Brands",
    image: "/Mahima ALF (Food Product & Marketing)/Picture65.jpg",
    href: "/verticals",
  },
  {
    id: "04",
    name: "Rural Enterprise & Livelihood Development",
    role: "SHG Incubation & Women Entrepreneurship",
    tagline: "Micro-Enterprise • Vocational Skill Training",
    description: "Empowering rural communities through SHG incubation, women entrepreneurship programs, micro-enterprise funding, and vocational skill training.",
    highlights: ["Micro-Enterprise", "Vocational Skill Training", "SHG Incubation"],
    metric: "Rural Growth",
    image: "/Incubation Center/Picture145.jpg",
    href: "/verticals",
  },
  {
    id: "05",
    name: "Consultancy, Training & Impact Assessment",
    role: "Professional DPR & Government Advisory",
    tagline: "Detailed Project Reports (DPR) • M&E Studies",
    description: "Professional consultancy services specializing in Detailed Project Reports (DPR), Monitoring & Evaluation (M&E) studies, and strategic advisory for government and NGOs.",
    highlights: ["Detailed Project Reports (DPR)", "M&E Studies", "Govt Advisory"],
    metric: "Consultancy",
    image: "/AQUACONS Baseline Survey & Monitoring/Picture11.jpg",
    href: "/verticals",
  },
  {
    id: "06",
    name: "Products, Technology & Market Solutions",
    role: "Waste-to-Wealth & Bio-Inputs",
    tagline: "Bio-Stimulants • Aquarium Manufacturing",
    description: "Pioneering waste-to-wealth bio-fertilizers (AquaXtract), digital technology integration, custom aquarium manufacturing, and logistics distribution.",
    highlights: ["Bio-Stimulants", "Aquarium Manufacturing", "Waste-to-Wealth"],
    metric: "Innovation",
    image: "/AQUATIC Nature Bio Input/Picture34.jpg",
    href: "/verticals",
  },
];

export default function EcosystemSection() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  return (
    <section id="ecosystem" className="w-full py-20 sm:py-28 px-2 bg-background border-t border-foreground/10">
      <div className="max-w-[1400px] mx-auto space-y-12 font-heading">
        
        {/* Branded Header (Matching StatsBar & WhyChooseUs layout design) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-foreground/15">
          <div className="max-w-[600px] space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">
                OUR ECOSYSTEM
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tighter leading-tight font-hero-heading uppercase">
              6 Core Service Pillars
            </h2>
            <p className="text-xs lg:text-sm text-foreground/50 leading-relaxed font-medium">
              Integrated pillars engineered to create enduring value across communities and enterprise ecosystems.
            </p>
          </div>

          <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0">
            <p className="text-xs sm:text-sm text-foreground/80 italic font-light leading-relaxed">
              “Click or tap on any pillar below to explore what we do — from sustainable farming & aquaculture to food manufacturing, rural finance, DPR consultancy, and waste-to-wealth.”
            </p>
          </div>
        </div>

        {/* Bespoke Interactive Hover-Expandable Editorial Rows */}
        <div className="border-t border-foreground/15">
          {pillars.map((item, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={item.id}
                onClick={() => setExpandedIdx(idx)}
                className={`group transition-all duration-300 px-2 py-6 sm:py-8 border-b border-foreground/15 ${
                  isExpanded ? "bg-foreground/[0.03]" : "bg-transparent"
                }`}
              >
                {/* Always Visible Primary Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer">
                  <div className="flex items-start sm:items-center gap-4 sm:gap-8">
                    <span className={`font-mono text-sm sm:text-base font-bold transition-colors ${
                      isExpanded ? "text-[#87CEFA] font-extrabold" : "text-foreground/40"
                    }`}>
                      {item.id}
                    </span>
                    <div>
                      <h3 className={`text-2xl sm:text-4xl font-black text-foreground tracking-tight font-hero-heading uppercase transition-all duration-300 ${
                        isExpanded ? "translate-x-2 text-[#87CEFA]" : ""
                      }`}>
                        {item.name}
                      </h3>
                      <p className="text-xs font-mono font-bold text-foreground/60 uppercase tracking-widest mt-1">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="hidden md:inline-block text-xs sm:text-sm font-medium text-foreground/75">
                      {item.tagline}
                    </span>
                    <div className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isExpanded ? "rotate-45 bg-[#A8D0A6] text-[#101827] border-[#A8D0A6] shadow-md shadow-[#A8D0A6]/20" : "border-foreground/20 text-foreground hover:bg-foreground/5"
                    }`}>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                {/* Smooth Expandable Detail Canvas with Image Preview */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-foreground/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        
                        {/* High-Resolution Image Canvas */}
                        <div className="lg:col-span-5 relative rounded-[15px] overflow-hidden border border-foreground/15 aspect-[16/10] bg-foreground/5 shadow-md">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-foreground border border-foreground/10">
                            {item.metric}
                          </div>
                        </div>

                        {/* Description & Action Call to Action */}
                        <div className="lg:col-span-7 space-y-5">
                          <p className="text-sm sm:text-base text-foreground/80 font-medium leading-relaxed">
                            {item.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                            {item.highlights.map((h, i) => (
                              <span key={i} className="text-xs font-semibold text-foreground/80 bg-foreground/5 border border-foreground/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-[#101827] bg-[#A8D0A6] rounded-full p-0.5" />
                                <span>{h}</span>
                              </span>
                            ))}
                          </div>

                          <div className="pt-3 flex items-center gap-4">
                            <Link
                              href={item.href}
                              className="px-7 py-3.5 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black text-xs tracking-widest uppercase inline-flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-[#A8D0A6]/20"
                            >
                              <span>Explore Verticals</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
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

      </div>
    </section>
  );
}
