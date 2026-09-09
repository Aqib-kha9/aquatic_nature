"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Sparkle, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface AchievementItem {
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

interface ToppersSection {
  payload?: {
    header?: {
      eyebrow?: string;
      headingLine1?: string;
      headingLine2?: string;
    };
    achievements?: AchievementItem[];
  };
}

const achievementsFallback: AchievementItem[] = [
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

export default function ToppersSpotlight() {
  const [activeIdx, setActiveIdx] = useState(0);

  const [sectionDocs] = useCollection<ToppersSection>("sections", { page: "home", section: "toppers" }, []);
  const toppersHeader = sectionDocs[0]?.payload?.header;
  const achievements: AchievementItem[] = sectionDocs[0]?.payload?.achievements ?? achievementsFallback;

  const activeItem = achievements[activeIdx];

  return (
    <section className="relative w-full py-16 lg:py-28 bg-background overflow-hidden font-heading border-t border-foreground/5">
      <div className="max-w-[1400px] mx-auto px-2 relative z-10">

        {/* ── Branded Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-8 mb-10 lg:mb-16">
          <div className="flex flex-col items-start space-y-3">
            <div className="flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">{toppersHeader?.eyebrow ?? "COMPANY ACHIEVEMENTS"}</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]"
            >
              {toppersHeader?.headingLine1 ?? "Company Achievements"} <br />
              <span className="text-[#87CEFA] italic font-light">{toppersHeader?.headingLine2 ?? "& Impact Summary"}</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0"
          >
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-light italic">
              &ldquo;AQUATIC Nature Private Limited has consistently delivered impactful solutions across agriculture, aquaculture, skill development, women empowerment and rural entrepreneurship through its integrated ecosystem.&rdquo;
            </p>
          </motion.div>
        </div>

        {/* ── MOBILE LAYOUT (Compact Expandable Accordion Deck) ── */}
        <div className="block lg:hidden space-y-3">
          {achievements.map((item, i) => {
            const isExpanded = activeIdx === i;
            return (
              <div
                key={item.id}
                onClick={() => setActiveIdx(i)}
                className={`rounded-[15px] border transition-all duration-300 overflow-hidden ${isExpanded
                    ? "bg-background border-[#A8D0A6] shadow-lg"
                    : "bg-background border-foreground/10 hover:border-foreground/20"
                  }`}
              >
                {/* Header Bar */}
                <div className="p-3.5 flex items-center justify-between gap-3 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-black shrink-0 ${isExpanded
                        ? "bg-[#A8D0A6] text-[#101827]"
                        : "bg-foreground/5 text-foreground/40"
                      }`}>
                      {item.id}
                    </span>

                    <div className="space-y-0.5">
                      <h3 className="text-xs font-black tracking-tight uppercase text-foreground">
                        {item.unit}
                      </h3>
                      <p className="text-[10px] text-foreground/50 font-medium leading-none">
                        {item.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#87CEFA]/15 text-[#87CEFA] border border-[#87CEFA]/30">
                      {item.metric}
                    </span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-90 text-[#A8D0A6]" : "text-foreground/30"
                      }`} />
                  </div>
                </div>

                {/* Mobile Expanded Drawer */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-3.5 pb-4 border-t border-foreground/10 pt-3 space-y-3 bg-background/50"
                    >
                      {/* Compact Image */}
                      <div className="relative w-full aspect-[16/9] rounded-[12px] overflow-hidden border border-foreground/10 bg-foreground/5">
                        <Image
                          src={item.image}
                          alt={item.unit}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <p className="text-xs text-foreground/75 leading-relaxed font-medium">
                        {item.desc}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {item.highlights.map((h, idx) => (
                          <span key={idx} className="text-[10px] font-semibold text-foreground/80 bg-foreground/5 border border-foreground/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-[#A8D0A6]" />
                            <span>{h}</span>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <Link href="#contact" className="pt-2 block">
            <button className="w-full bg-[#A8D0A6] text-[#101827] text-xs font-black tracking-widest px-6 py-3.5 rounded-full shadow-lg flex items-center justify-center gap-2 uppercase">
              PARTNER ON DEVELOPMENT PROJECTS <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </Link>
        </div>

        {/* ── DESKTOP LAYOUT (Clean Editorial 2-Column Split Canvas) ── */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch">

          {/* Left Column: Clean High-Res Image Spotlight Card (6 cols) */}
          <div className="col-span-6 flex flex-col h-full min-h-[460px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative w-full h-full rounded-[15px] overflow-hidden border border-foreground/15 shadow-xl bg-foreground/5 flex flex-col justify-between"
              >
                {/* Clean Image Canvas */}
                <Image
                  src={activeItem.image}
                  alt={activeItem.unit}
                  fill
                  priority
                  sizes="50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Top Unit Badge */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <span className="bg-background/90 backdrop-blur-md border border-foreground/15 px-4 py-1.5 rounded-full text-xs font-mono font-black uppercase text-foreground shadow-sm">
                    Milestone {activeItem.id} / {activeItem.unit}
                  </span>
                  <span className="bg-[#A8D0A6] text-[#101827] font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                    {activeItem.tag}
                  </span>
                </div>

                {/* Bottom Frosted Glass Impact Card */}
                <div className="relative z-10 p-5">
                  <div className="p-5 rounded-[15px] bg-background/90 backdrop-blur-xl border border-foreground/15 shadow-xl space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-2xl sm:text-3xl font-black text-[#87CEFA] tracking-tight block leading-none">
                        {activeItem.metric}
                      </span>
                      <span className="text-[10px] font-mono font-bold uppercase text-foreground/50 tracking-wider">
                        {activeItem.statLabel}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-black tracking-tight text-foreground">
                      {activeItem.title}
                    </h3>

                    <p className="text-xs text-foreground/75 font-medium leading-relaxed">
                      {activeItem.desc}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-foreground/10">
                      {activeItem.highlights.map((h, idx) => (
                        <span key={idx} className="text-xs font-semibold text-foreground/80 bg-foreground/5 border border-foreground/10 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#A8D0A6]" />
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: 6 Ground Impact Milestones List (6 cols) */}
          <div className="col-span-6 flex flex-col justify-between space-y-2.5">
            {achievements.map((item, i) => {
              const isSelected = activeIdx === i;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveIdx(i)}
                  onMouseEnter={() => setActiveIdx(i)}
                  className={`group cursor-pointer py-3 px-4 rounded-[15px] border transition-all duration-300 flex items-center justify-between gap-3 ${isSelected
                      ? "bg-background border-[#A8D0A6] shadow-md shadow-[#A8D0A6]/10 translate-x-1"
                      : "bg-background border-foreground/10 hover:border-foreground/20"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-black transition-all shrink-0 ${isSelected
                        ? "bg-[#A8D0A6] text-[#101827] shadow-sm"
                        : "bg-foreground/5 text-foreground/40 group-hover:text-foreground/70"
                      }`}>
                      {item.id}
                    </span>

                    <div className="space-y-0.5">
                      <h3 className={`text-xs sm:text-sm font-black tracking-tight uppercase transition-colors ${isSelected ? "text-foreground font-black" : "text-foreground/80"
                        }`}>
                        {item.unit}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-foreground/50 font-medium leading-none">
                        {item.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[10px] sm:text-xs font-black px-3 py-1 rounded-full transition-all ${isSelected
                        ? "bg-[#87CEFA] text-[#101827] shadow-sm font-black"
                        : "bg-foreground/5 text-[#87CEFA] border border-foreground/10"
                      }`}>
                      {item.metric}
                    </span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? "translate-x-1 text-[#A8D0A6]" : "text-foreground/30"
                      }`} />
                  </div>
                </div>
              );
            })}

            {/* General Partner Action CTA Button */}
            <Link href="#contact" className="pt-1 block">
              <button className="w-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] text-xs font-black tracking-widest px-8 py-3.5 rounded-full transition-transform hover:scale-[1.01] shadow-lg shadow-[#A8D0A6]/20 flex items-center justify-center gap-3 uppercase">
                PARTNER ON DEVELOPMENT PROJECTS <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
