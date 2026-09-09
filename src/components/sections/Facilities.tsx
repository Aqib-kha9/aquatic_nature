"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface FacilityFeaturedCard {
  videoSrc: string;
  posterSrc: string;
  badgeLabel: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
}

interface FacilitySubUnit {
  title: string;
  highlight: string;
  suffix: string;
  sub: string;
  videoSrc: string;
  posterSrc: string;
}

interface FacilitiesSectionContent {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  blurb: string;
  featured: FacilityFeaturedCard;
  subUnits: FacilitySubUnit[];
}

const facilitiesFallback: FacilitiesSectionContent = {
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
    { title: "AQUATIC", highlight: "AgriX", suffix: "Unit", sub: "TRAINING & STUDENT INTERNSHIPS", videoSrc: "/hero-agri.mp4", posterSrc: "/Mahima ALF (Food Product & Marketing)/Picture67.jpg" },
    { title: "Bio", highlight: "Input", suffix: "Supply", sub: "ECO-FRIENDLY SOIL HEALTH", videoSrc: "/hero-bioinput.mp4", posterSrc: "/Mahima ALF (Food Product & Marketing)/Picture69.jpg" },
    { title: "Mahima", highlight: "ALF", suffix: "Enterprises", sub: "WOMEN FOOD PROCESSING", videoSrc: "", posterSrc: "/AQUACONS Baseline Survey & Monitoring/Picture16.jpg" }
  ]
};

export default function Facilities() {
  const [sectionDocs] = useCollection<{ payload?: FacilitiesSectionContent }>("sections", { page: "home", section: "facilities" }, []);
  const fac = sectionDocs[0]?.payload ?? facilitiesFallback;
  const featured = fac.featured;
  const subUnits = fac.subUnits.map((u) => ({
    title: u.title,
    highlight: u.highlight,
    suffix: u.suffix,
    sub: u.sub,
    vid: u.videoSrc,
    poster: u.posterSrc
  }));

  return (
    <section className="relative w-full py-20 lg:py-28 bg-background overflow-hidden font-heading border-t border-foreground/5">
      <div className="max-w-[1400px] mx-auto px-2 relative z-10">
        
        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 lg:mb-16">
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">{fac.eyebrow}</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]"
            >
              {fac.headingLine1} <br />
              <span className="text-[#87CEFA] italic font-light">{fac.headingLine2}</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:pb-2 border-l-4 border-[#A8D0A6] pl-6 max-w-md"
          >
            <p className="text-sm lg:text-base text-foreground/70 leading-relaxed font-medium">
              {fac.blurb}
            </p>
          </motion.div>
        </div>

        {/* ── Asymmetric Bento Grid ── */}
        <div className="flex flex-col gap-6 w-full">
          
           {/* TOP ROW: Single Featured item */}
           <div className="flex flex-col gap-6 h-auto lg:h-[520px]">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="w-full h-[380px] lg:h-full relative rounded-[15px] overflow-hidden group cursor-pointer shadow-2xl border border-foreground/10"
             >
               <video
                src={featured.videoSrc}
                poster={featured.posterSrc}
                 autoPlay loop muted playsInline 
                 className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
               
               <Link href="#contact" className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:bg-[#A8D0A6] group-hover:border-[#A8D0A6] transition-colors duration-500 shadow-xl">
                  <ArrowRight className="w-5 h-5 text-white group-hover:text-[#101827] -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
               </Link>

               <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 pr-8 max-w-2xl text-white">
                 <div className="flex items-center gap-3 mb-3">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#87CEFA] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#87CEFA]"></span>
                    </span>
                    <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#87CEFA]">{featured.badgeLabel}</span>
                 </div>
                 <h3 className="text-white text-3xl md:text-5xl font-black tracking-tight mb-3 leading-none">
                   {featured.titleLine1} <br /> <span className="text-[#87CEFA] italic font-light">{featured.titleLine2}</span>
                 </h3>
                 <p className="text-white/70 text-xs md:text-sm font-medium tracking-wide">
                   {featured.desc}
                 </p>
               </div>
             </motion.div>
           </div>

           {/* BOTTOM ROW: 3 items */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto lg:h-[380px]">
              
              {subUnits.map((f, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="h-[280px] lg:h-full relative rounded-[15px] overflow-hidden group cursor-pointer shadow-lg border border-foreground/10"
                >
                  {f.vid ? (
                    <video 
                       src={f.vid} 
                       poster={f.poster}
                       autoPlay loop muted playsInline 
                       className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.3] group-hover:grayscale-0" 
                    />
                  ) : (
                    <img 
                       src={f.poster}
                       alt={f.title}
                       className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.3] group-hover:grayscale-0" 
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                  
                  <div className="absolute top-5 right-5 w-8 h-8 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:bg-[#A8D0A6] group-hover:border-[#A8D0A6] transition-colors duration-500">
                     <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-[#101827] -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                  </div>

                  <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 pr-6 text-white">
                    <h3 className="text-white text-2xl md:text-3xl font-black tracking-tight mb-2 leading-tight">
                      {f.title} <br /> <span className="text-[#87CEFA] italic font-light">{f.highlight} </span>{f.suffix}
                    </h3>
                    <span className="text-[#87CEFA]/80 text-[10px] font-mono font-bold tracking-widest">{f.sub}</span>
                  </div>
                </motion.div>
              ))}

           </div>

        </div>
      </div>
    </section>
  );
}
