"use client";

import { motion } from "framer-motion";
import { Play, Sparkle } from "lucide-react";
import { useCollection } from "@/lib/useContent";

interface VirtualTourSectionContent {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  blurb: string;
  cardImgSrc: string;
  cardBadge: string;
  cardTitleLine1: string;
  cardTitleLine2: string;
}

const virtualTourFallback: VirtualTourSectionContent = {
  eyebrow: "EXPERIENCE AQUATIC NATURE",
  headingLine1: "GROUND IMPACT",
  headingLine2: "& FIELD OVERVIEW",
  blurb: "Take a look at our field operations across agriculture, fisheries, bio-input distribution, and women-led processing units.",
  cardImgSrc: "/AQUATIC Finance & Development Pvt. Ltd/Picture50.jpg",
  cardBadge: "Integrated Field Video",
  cardTitleLine1: "Transforming Agriculture & Rural Ecosystems",
  cardTitleLine2: "Across 49+ Districts"
};

export default function VirtualTour() {
  const [sectionDocs] = useCollection<{ payload?: VirtualTourSectionContent }>("sections", { page: "home", section: "virtualTour" }, []);
  const tour = sectionDocs[0]?.payload ?? virtualTourFallback;

  return (
    <section className="py-16 lg:py-24 bg-background border-t border-foreground/5 overflow-hidden font-heading">
      <div className="container mx-auto px-2 max-w-[1400px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">{tour.eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-foreground">
              {tour.headingLine1} <br /> {tour.headingLine2}
            </h2>
          </div>
          <p className="text-xs md:text-sm text-foreground/70 font-medium max-w-sm leading-relaxed">
            {tour.blurb}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[15px] overflow-hidden aspect-[21/9] group cursor-pointer shadow-2xl border border-foreground/10"
        >
          <img
            src={tour.cardImgSrc}
            alt="Virtual Tour"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
          
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10 text-white">
            <span className="bg-brand-primary text-brand-on-primary text-[10px] font-mono font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-3 inline-block">
              {tour.cardBadge}
            </span>
            <p className="font-extrabold text-xl md:text-3xl leading-tight">
              {tour.cardTitleLine1} <br /> {tour.cardTitleLine2}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
