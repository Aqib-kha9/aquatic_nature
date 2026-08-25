"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export interface HeroSlide {
  id: string;
  categoryLabel: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  videoSrc: string;
  fallbackVideoSrc?: string;
  posterSrc: string;
  ctaText: string;
  ctaHref: string;
  moreText: string;
  moreHref: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: "01",
    categoryLabel: "AGRICULTURE & ALLIED SECTORS",
    titleLine1: "Empowering",
    titleLine2: "Rural India.",
    description: "2,896+ Registered Farmers • Sustainable Organic Bio-Inputs & Advisory",
    videoSrc: "/hero-agri.mp4",
    fallbackVideoSrc: "/hero-agri.mp4",
    posterSrc: "/Agri ex (Farmer Natural Farming traning)/Picture23.jpg",
    ctaText: "EXPLORE VERTICALS",
    ctaHref: "/verticals",
    moreText: "ABOUT US",
    moreHref: "/about",
  },
  {
    id: "02",
    categoryLabel: "SUSTAINABLE AQUACULTURE",
    titleLine1: "Sustaining",
    titleLine2: "Aquatic Life.",
    description: "1,985+ Aquariums Delivered • Fish Farming, Feed & Hatchery Management",
    videoSrc: "/hero-fish.mp4",
    fallbackVideoSrc: "/hero-fish.mp4",
    posterSrc: "/Aquacare All Type Aquariam Reletated Work/Picture57.jpg",
    ctaText: "AQUACULTURE SOLUTIONS",
    ctaHref: "/products/aquacare",
    moreText: "VIEW NETWORK",
    moreHref: "/network",
  },
  {
    id: "03",
    categoryLabel: "BIO-INPUTS & ORGANIC CARE",
    titleLine1: "Nurturing",
    titleLine2: "Soil Health.",
    description: "12+ Bio-Inputs & Sea Power Organic Soil Growth Promoters",
    videoSrc: "/hero-bioinput.mp4",
    fallbackVideoSrc: "/hero-bioinput.mp4",
    posterSrc: "/AQUATIC Nature Bio Input/Picture33.jpg",
    ctaText: "BIO-INPUT CATALOG",
    ctaHref: "/products/bio-inputs",
    moreText: "EXPLORE PRODUCTS",
    moreHref: "/products",
  },
  {
    id: "04",
    categoryLabel: "RESEARCH & AQUACONS",
    titleLine1: "Delivering",
    titleLine2: "AQUACONS.",
    description: "31+ NGOs & 29+ FPOs Supported • Detailed Project Reports (DPRs)",
    videoSrc: "/hero-consultancy.mp4",
    fallbackVideoSrc: "/hero-consultancy.mp4",
    posterSrc: "/AQUACONS Baseline Survey & Monitoring/Picture10.jpg",
    ctaText: "AQUACONS ADVISORY",
    ctaHref: "/verticals",
    moreText: "MEET LEADERSHIP",
    moreHref: "/team",
  },
  {
    id: "05",
    categoryLabel: "WASTE-TO-WEALTH & CIRCULAR ECONOMY",
    titleLine1: "Transforming",
    titleLine2: "Waste to Wealth.",
    description: "14+ Waste Mgmt Products • Processing Fish & Poultry Waste to Bio-Fertilizers",
    videoSrc: "/hero-mne.mp4",
    fallbackVideoSrc: "/hero-mne.mp4",
    posterSrc: "/Mahima ALF (Food Product & Marketing)/Picture64.jpg",
    ctaText: "AQUAXTRACT RANGE",
    ctaHref: "/products/aquaxtract",
    moreText: "STATE CLUSTERS",
    moreHref: "/network",
  },
];

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-advance slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[activeIdx];

  return (
    <section className="bg-background pt-2 pb-6 px-3 sm:px-4 lg:px-2 max-w-[1400px] mx-auto">
      {/* Hero Frame with 15px rounded corner radius matching user directive */}
      <div className="relative rounded-[15px] overflow-hidden border border-slate-300 min-h-[680px] sm:min-h-[620px] lg:min-h-[650px] flex flex-col justify-between p-5 sm:p-8 lg:p-12 pt-24 sm:pt-24 lg:pt-28 bg-slate-950">
        
        {/* Fullscreen Category Videos Stack for 100% Smooth Cross-Fade */}
        {heroSlides.map((item, idx) => {
          const isVideoActive = idx === activeIdx;
          return (
            <video
              key={item.id}
              autoPlay
              loop
              muted
              playsInline
              poster={item.posterSrc}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                isVideoActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {item.videoSrc && (
                <source src={item.videoSrc} type="video/mp4" />
              )}
              {item.fallbackVideoSrc && (
                <source src={item.fallbackVideoSrc} type="video/mp4" />
              )}
            </video>
          );
        })}

        {/* Soft Dark Overlay for Contrast */}
        <div className="absolute inset-0 bg-slate-950/35 z-[2] pointer-events-none" />

        {/* MAIN TYPOGRAPHY AREA - Outfit Display Font strictly ONLY for Hero main titles */}
        <div className="relative z-10 grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Headline & Category Label (Left 10 cols) */}
          <div key={slide.id} className="lg:col-span-10 space-y-1 sm:space-y-2 transition-all duration-700 ease-in-out">
            
            {/* Title Line 1 */}
            <h1 className="font-hero-heading font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-none">
              {slide.titleLine1}
            </h1>

            {/* Category Sub-label */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.25em] sm:tracking-[0.35em] text-[#87CEFA] uppercase pt-2 pb-1">
              {slide.categoryLabel}
            </div>

            {/* Title Line 2 */}
            <div className="font-hero-heading font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-none">
              {slide.titleLine2}
            </div>
          </div>

          {/* Right Side Vertical Category Slide Indicators (Desktop 5-slide list) */}
          <div className="lg:col-span-2 hidden lg:flex flex-col items-end gap-3.5 text-white pt-2">
            {heroSlides.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center gap-3 transition-all duration-300 text-xs font-mono font-bold tracking-wider ${
                    isActive ? "text-white opacity-100 scale-105" : "text-white/50 hover:text-white/80"
                  }`}
                >
                  <span>{item.id}</span>
                  <span
                    className={`h-[2px] transition-all duration-300 ${
                      isActive ? "w-8 bg-white" : "w-4 bg-white/30"
                    }`}
                  />
                </button>
              );
            })}
          </div>

        </div>

        {/* BOTTOM AREA - Concise Info Pills */}
        <div className="relative z-10 mt-auto pt-6 sm:pt-8">
          
          {/* Mobile Horizontal Slide Switcher */}
          <div className="flex lg:hidden items-center gap-3 mb-4 text-white overflow-x-auto pb-1">
            {heroSlides.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveIdx(idx)}
                className={`text-xs font-mono font-bold transition-all whitespace-nowrap ${
                  idx === activeIdx ? "text-white border-b-2 border-white pb-0.5" : "text-white/50"
                }`}
              >
                {item.id}
              </button>
            ))}
          </div>

          {/* Thin Horizontal Dividing Line */}
          <div className="w-full h-px bg-white/30 mb-5 sm:mb-7" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
            
            {/* Bottom Left: Pill Button + Circle Arrow Button */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={slide.ctaHref}
                className="bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-[10px] sm:text-xs uppercase tracking-widest px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all"
              >
                {slide.ctaText}
              </Link>

              <Link
                href={slide.ctaHref}
                className="w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white hover:bg-slate-100 text-slate-900 flex items-center justify-center transition-all shrink-0"
                aria-label="Navigate"
              >
                <Icon name="arrowRight" size={18} className="-rotate-45" />
              </Link>
            </div>

            {/* Bottom Center: Concise Short Description */}
            <div key={slide.description} className="max-w-xl text-xs sm:text-sm text-white font-bold tracking-wide transition-all duration-700 ease-in-out">
              {slide.description}
            </div>

            {/* Bottom Right: Explore Link */}
            <div className="shrink-0">
              <Link
                href={slide.moreHref}
                className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider underline underline-offset-8 hover:text-[#87CEFA] transition-colors"
              >
                {slide.moreText}
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
