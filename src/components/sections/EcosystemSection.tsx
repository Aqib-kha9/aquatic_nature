"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check, Sparkle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface EcosystemVertical {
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

const verticals: EcosystemVertical[] = [
  {
    id: "01",
    name: "AQUACONS",
    role: "Government & Project Consultancy",
    tagline: "Detailed Project Reports (DPR) • Govt & NGO Advisory",
    description: "We help government bodies, NGOs, and companies plan, design, and manage large-scale agricultural and development projects with complete expert guidance.",
    highlights: ["Project Reports (DPR)", "Govt & NGO Advisory", "CSR Project Management"],
    metric: "20+ Projects",
    image: "/images/eco_aquacons.png",
    href: "/ecosystem/aquacons",
  },
  {
    id: "02",
    name: "AQUATIC AgriX",
    role: "Student Training & Internship Unit",
    tagline: "Practical Field Training • 570+ Students Skilled",
    description: "We provide hands-on practical training, internships, and government-recognized certifications for agriculture and aquaculture students.",
    highlights: ["Student Internships", "Field Placements", "Practical Skill Certifications"],
    metric: "570+ Students",
    image: "/images/eco_agrix.png",
    href: "/ecosystem/aquatic-agrix",
  },
  {
    id: "03",
    name: "Aquatic Nature Bio Input",
    role: "Organic Soil & Agriculture Care",
    tagline: "Bio-Fertilizers • Soil Testing & Crop Health",
    description: "We produce eco-friendly bio-fertilizers and organic soil conditioners that improve soil health and boost crop yields for farmers.",
    highlights: ["Bio-Fertilizers", "Organic Soil Conditioners", "Free Soil Testing"],
    metric: "Bundelkhand Focus",
    image: "/images/eco_bioinput.png",
    href: "/ecosystem/aquatic-bio-input",
  },
  {
    id: "04",
    name: "Aquatic Finance Development",
    role: "Rural & Women Financial Services",
    tagline: "Small Business Loans • Financial Literacy",
    description: "We help rural women and micro-entrepreneurs get easy access to small business credit, self-help group support, and financial guidance.",
    highlights: ["Women Business Loans", "Self-Help Group Support", "Financial Guidance"],
    metric: "Women Credit",
    image: "/images/eco_finance.png",
    href: "/ecosystem/aquatic-finance",
  },
  {
    id: "05",
    name: "Mahima ALF Enterprises",
    role: "Food Processing & Value Addition",
    tagline: "7+ Healthy Food Products • Run by Women",
    description: "A women-led food processing unit that creates high-quality, nutritious food products directly from farm crops, generating local rural jobs.",
    highlights: ["7+ Healthy Products", "Farm-Fresh Quality", "Women Employment"],
    metric: "7+ Products",
    image: "/images/eco_mahima.png",
    href: "/ecosystem/mahima-alf",
  },
  {
    id: "06",
    name: "AQUATIC AquaCare",
    role: "Aquarium & Fish Farming Systems",
    tagline: "Custom Aquariums • Fish Pond & Biofloc Setup",
    description: "We design, build, and maintain commercial fish ponds, biofloc tanks, and custom home aquariums with full technical support.",
    highlights: ["Custom Aquarium Setup", "Biofloc Fish Tanks", "Fish Pond Maintenance"],
    metric: "950+ Projects",
    image: "/images/eco_aquacare.png",
    href: "/ecosystem/aquatic-aquacare",
  },
];

export default function EcosystemSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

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
              One Company <span className="text-[#87CEFA] italic font-light lowercase font-sans">— 6 specialized </span> Divisions
            </h2>
            <p className="text-xs lg:text-sm text-foreground/50 leading-relaxed font-medium">
              Our 6 specialized verticals cover agriculture, aquaculture, bio-inputs, women-led processing, financial services, and consultancy.
            </p>
          </div>

          <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0">
            <p className="text-xs sm:text-sm text-foreground/80 italic font-light leading-relaxed">
              “Aquatic Nature operates through 6 key divisions. Hover or tap on any division below to explore what we do — from farming consultancy & student training to bio-inputs, rural finance, food products, and aquarium setups.”
            </p>
          </div>
        </div>

        {/* Bespoke Interactive Hover-Expandable Editorial Rows */}
        <div className="border-t border-foreground/15">
          {verticals.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={item.id}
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
                      {item.id}
                    </span>
                    <div>
                      <h3 className={`text-2xl sm:text-4xl font-black text-foreground tracking-tight font-hero-heading uppercase transition-all duration-300 ${
                        isHovered ? "translate-x-2 text-[#87CEFA]" : ""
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
                              <span>Explore Vertical</span>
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




