"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { useCollection } from "@/lib/useContent";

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

/** Fallback = exact original inline data (kept verbatim for pixel-identical SSR/first paint). */
const heroSlidesFallback: HeroSlide[] = [
  {
    id: "01",
    categoryLabel: "AGRICULTURE & ALLIED SECTORS",
    titleLine1: "Empowering",
    titleLine2: "Rural India.",
    description: "2,896+ Registered Farmers • Sustainable Organic Bio-Inputs & Advisory",
    videoSrc: "/hero-agri.mp4",
    fallbackVideoSrc: "/hero-agri.mp4",
    posterSrc: "",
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
    videoSrc: "/2.mp4",
    fallbackVideoSrc: "/2.mp4",
    posterSrc: "",
    ctaText: "AQUACULTURE SOLUTIONS",
    ctaHref: "/verticals/aquacare",
    moreText: "CONTACT US",
    moreHref: "/contact",
  },
  {
    id: "03",
    categoryLabel: "BIO-INPUTS & ORGANIC CARE",
    titleLine1: "Nurturing",
    titleLine2: "Soil Health.",
    description: "12+ Bio-Inputs & Sea Power Organic Soil Growth Promoters",
    videoSrc: "/3.mp4",
    fallbackVideoSrc: "/3.mp4",
    posterSrc: "",
    ctaText: "BIO-INPUT SOLUTIONS",
    ctaHref: "/verticals/aquaxtract",
    moreText: "EXPLORE VERTICALS",
    moreHref: "/verticals",
  },
  {
    id: "04",
    categoryLabel: "SUSTAINABLE WATER CONSERVATION",
    titleLine1: "Conserving",
    titleLine2: "Water Life.",
    description: "Watershed Restoration, Pond Ecology & Sustainable Water Resource Management",
    videoSrc: "/4.mp4",
    fallbackVideoSrc: "/4.mp4",
    posterSrc: "",
    ctaText: "EXPLORE VERTICALS",
    ctaHref: "/verticals",
    moreText: "CONTACT US",
    moreHref: "/contact",
  },
  {
    id: "05",
    categoryLabel: "SUSTAINABLE LIVELIHOODS IN ANIMAL",
    titleLine1: "Sustainable",
    titleLine2: "Animal Care.",
    description: "Dairy, Livestock Nutrition & Rural Animal Husbandry Livelihood Programs",
    videoSrc: "/5.mp4",
    fallbackVideoSrc: "/5.mp4",
    posterSrc: "",
    ctaText: "EXPLORE VERTICALS",
    ctaHref: "/verticals",
    moreText: "CONTACT US",
    moreHref: "/contact",
  },
  {
    id: "06",
    categoryLabel: "FISH FARMING MANAGEMENT",
    titleLine1: "Fish Farming",
    titleLine2: "Management.",
    description: "Seed Distribution, Pond Advisory, Water Quality & Yield Optimization",
    videoSrc: "/6.mp4",
    fallbackVideoSrc: "/6.mp4",
    posterSrc: "",
    ctaText: "FISH FARMING SOLUTIONS",
    ctaHref: "/verticals/aquavex",
    moreText: "EXPLORE VERTICALS",
    moreHref: "/verticals",
  },

];

export default function HeroSection() {
  // Live slides from the content API; fallback keeps SSR/first paint pixel-identical.
  const [heroSlides] = useCollection<HeroSlide>("heroSlides", undefined, heroSlidesFallback);
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-advance slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const currentIdx = activeIdx >= heroSlides.length ? 0 : activeIdx;
  const slide = heroSlides[currentIdx];

  return (
    <section className="bg-background pt-2 pb-6 px-3 sm:px-4 lg:px-2 max-w-[1400px] mx-auto">
      {/* Hero Frame with 15px rounded corner radius matching user directive */}
      <div className="relative rounded-[15px] overflow-hidden border border-slate-300 min-h-[680px] sm:min-h-[620px] lg:min-h-[650px] flex flex-col justify-between p-5 sm:p-8 lg:p-12 pt-24 sm:pt-24 lg:pt-28 bg-slate-950">

        {/* Fullscreen Category Videos Stack for 100% Smooth Cross-Fade */}
        {heroSlides.map((item, idx) => {
          const isVideoActive = idx === currentIdx;
          return (
            <video
              key={item.id}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${isVideoActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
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
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.25em] sm:tracking-[0.35em] text-brand-secondary uppercase pt-2 pb-1">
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
              const isActive = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center gap-3 transition-all duration-300 text-xs font-mono font-bold tracking-wider ${isActive ? "text-white opacity-100 scale-105" : "text-white/50 hover:text-white/80"
                    }`}
                >
                  <span>{item.id}</span>
                  <span
                    className={`h-[2px] transition-all duration-300 ${isActive ? "w-8 bg-white" : "w-4 bg-white/30"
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
                className={`text-xs font-mono font-bold transition-all whitespace-nowrap ${idx === currentIdx ? "text-white border-b-2 border-white pb-0.5" : "text-white/50"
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
                className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider underline underline-offset-8 hover:text-brand-secondary transition-colors"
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
