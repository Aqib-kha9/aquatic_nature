"use client";

import { motion } from "framer-motion";
import { Play, Sparkle } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface StatItem {
  value: string;
  label: string;
  desc: string;
}

/** Fallback = exact original inline data (kept verbatim for pixel-identical SSR/first paint). */
const statsFallback: StatItem[] = [
  {
    value: "31+",
    label: "NGOs Supported",
    desc: "Supported with project consultancy, DPRs, SOPs & impact assessments."
  },
  {
    value: "29+",
    label: "FPOs Engaged",
    desc: "Engaged for capacity building, market linkages & input distribution."
  },
  {
    value: "2,896+",
    label: "Farmers Registered",
    desc: "Empowered through sustainable agriculture, bio-inputs & livelihood support."
  },
  {
    value: "1,985+",
    label: "Aquariums Delivered",
    desc: "Delivered complete aquatic solutions, maintenance & hatchery support."
  }
];

export default function StatsBar() {
  const [stats] = useCollection<StatItem>("stats", "home", statsFallback);

  return (
    <section className="w-full py-16 lg:py-16 px-2 lg:px-2 bg-background border-t border-foreground/5 overflow-hidden font-heading lowercase">
      <div className="max-w-[1400px] mx-auto">

        {/* ── Branded Header (Exact original design layout from screenshot) ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 px-2 relative z-30">
          <div className="max-w-[600px]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">COMPANY ACHIEVEMENTS</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-foreground tracking-tighter leading-tight mb-4 normal-case">
              We only deliver excellence.
            </h2>
            <p className="text-xs lg:text-sm text-foreground/40 normal-case leading-relaxed font-medium">
              We focus on sustainable agriculture, aquaculture, bio-inputs, and rural entrepreneurship across 49+ districts.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* "Watch Tour" Button */}
            <Link href="#projects">
              <button className="group flex items-center gap-2 px-6 py-3 rounded-full border border-foreground/10 text-foreground font-bold text-xs normal-case hover:bg-foreground/5 transition-all relative z-20">
                <Play className="w-3 h-3 fill-current group-hover:scale-110 transition-transform" />
                Watch Tour
              </button>
            </Link>
            {/* Pastel Green Action Button */}
            <Link href="#contact">
              <button className="px-8 py-3.5 rounded-full bg-primary text-black font-bold text-sm normal-case hover:bg-primary/80 transition-all shadow-sm relative z-20">
                Partner With Us
              </button>
            </Link>
          </div>
        </div>

        {/* ── Branded Cinematic Video Showcase (Exact original layout with connecting green curve line) ── */}
        <div className="relative w-full mb-16 lg:mb-24 px-2">

          {/* Custom Connecting Border (SVG) - Reaching up from video to encompass "Watch Tour" */}
          <div className="absolute -top-[100px] right-[145px] w-[200px] h-[120px] pointer-events-none hidden md:block">
            <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="overflow-visible">
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                d="M 120 0 C 120 -50, -20 -50, -20 100"
                stroke="#E4F1D6"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="6 6"
              />
            </svg>
          </div>

          {/* Immersive Video Area with Standard Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full rounded-[15px] overflow-hidden shadow-2xl bg-foreground/[0.02] flex flex-col border-[3px] border-[#E4F1D6]"
          >
            <div className="relative w-full aspect-video md:aspect-[21/7] overflow-hidden group cursor-pointer">
              <video
                src="/hero-fish2.mp4"
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-500">
                  <Play className="w-5 h-5 md:w-6 md:h-6 text-white fill-white" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Branded 4-Column Linear Stats Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 px-2 border-t border-foreground/5 pt-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col"
            >
              <h3 className="text-4xl lg:text-6xl font-extrabold tracking-tighter leading-none mb-4 text-foreground">
                {stat.value}
              </h3>
              <div className="space-y-2">
                <p className="text-sm lg:text-base font-bold text-foreground normal-case">
                  {stat.label}
                </p>
                <p className="text-xs lg:text-sm text-foreground/40 normal-case leading-relaxed font-medium max-w-[240px]">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
