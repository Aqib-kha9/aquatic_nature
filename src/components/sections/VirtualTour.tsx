"use client";

import { motion } from "framer-motion";
import { Play, Sparkle } from "lucide-react";

export default function VirtualTour() {
  return (
    <section className="py-16 lg:py-24 bg-background border-t border-foreground/5 overflow-hidden font-heading">
      <div className="container mx-auto px-2 max-w-[1400px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">EXPERIENCE AQUATIC NATURE</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-foreground">
              GROUND IMPACT <br /> & FIELD OVERVIEW
            </h2>
          </div>
          <p className="text-xs md:text-sm text-foreground/70 font-medium max-w-sm leading-relaxed">
            Take a look at our field operations across agriculture, fisheries, bio-input distribution, and women-led processing units.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[15px] overflow-hidden aspect-[21/9] group cursor-pointer shadow-2xl border border-foreground/10"
        >
          <video
            src="/hero-mne.mp4"
            poster="/AQUATIC Finance & Development Pvt. Ltd/Picture50.jpg"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
          
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10 text-white">
            <span className="bg-[#A8D0A6] text-[#101827] text-[10px] font-mono font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-3 inline-block">
              Integrated Field Video
            </span>
            <p className="font-extrabold text-xl md:text-3xl leading-tight">
              Transforming Agriculture & Rural Ecosystems <br /> Across 49+ Districts
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
