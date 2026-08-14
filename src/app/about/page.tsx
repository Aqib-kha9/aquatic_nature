"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  COMPANY_DETAILS,
  CERTIFICATIONS,
  PARTNER_ORGANISATIONS
} from "@/data/companyInfo";
import { COLOR_PHILOSOPHY, LOGO_COMPONENTS } from "@/data/brandPhilosophy";
import { GROWTH_TIMELINE } from "@/data/growthTimeline";
import {
  ShieldCheck,
  CheckCircle2,
  Building2,
  Compass,
  Target,
  Sparkles,
  ArrowRight,
  Sparkle,
  Clock
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 85%"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">
      
      {/* ── 1. HERO SECTION ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN (7 COLS): TAGLINE, HEADLINES, CIN & NARRATIVE PARAGRAPH */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            
            {/* CATEGORY SUB-LABEL */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2">
              ABOUT AQUATIC NATURE PRIVATE LIMITED
            </div>

            {/* LINE 1: SUSTAINING NATURE. */}
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              SUSTAINING NATURE.
            </h1>

            {/* LINE 2: EMPOWERING TOMORROW. */}
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              EMPOWERING TOMORROW.
            </h2>

            {/* CIN NUMBER & LEGAL DETAILS */}
            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider uppercase pt-1 leading-normal">
              INCORPORATED: {COMPANY_DETAILS.incorporationDate} • CIN: {COMPANY_DETAILS.cin} • MADHYA PRADESH, INDIA
            </p>

            {/* NARRATIVE TEXT: TEXT-JUSTIFY TO FILL FULL WIDTH WITH NO GAPS ON THE RIGHT EDGE */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium uppercase tracking-wide pt-2 text-justify max-w-2xl">
              AQUATIC Nature Private Limited is a reliable and forward-thinking business entity delivering products, professional services, technology, and strategic partnerships across agriculture, aquaculture, food processing, and rural development.
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CROPPED PNG IMAGE CONTAINER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
              <img
                src="/about_us.png"
                alt="Aquatic Nature Professional"
                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
              />
            </div>
          </div>

        </div>

        {/* ── LEGAL SNAPSHOT BAR UNDER HERO SECTION ── */}
        <div className="py-2 sm:py-3 mt-8 sm:mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-[15px] border border-foreground/10 font-mono">
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">LEGAL STATUS</span>
              <span className="text-xs sm:text-sm font-black uppercase text-foreground">PRIVATE LIMITED</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">INCORPORATION</span>
              <span className="text-xs sm:text-sm font-black uppercase text-foreground">{COMPANY_DETAILS.incorporationDate}</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">AUTH. CAPITAL</span>
              <span className="text-xs sm:text-sm font-black uppercase text-[#A8D0A6]">{COMPANY_DETAILS.authorisedCapital}</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">PAID-UP CAPITAL</span>
              <span className="text-xs sm:text-sm font-black uppercase text-[#A8D0A6]">{COMPANY_DETAILS.paidUpCapital}</span>
            </div>
          </div>
        </div>

      </section>

      {/* ── 2. IMPACT STATS ROW (31+ NGOS SUPPORTED, 2,896+ FARMERS, 11 VERTICALS) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-4 sm:py-6">
        <div className="grid grid-cols-3 gap-4 sm:gap-6 font-mono text-center items-center py-2">
          
          {/* Stat 1: 31+ NGOs Supported */}
          <div className="space-y-1">
            <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#A8D0A6] font-heading block tracking-tight">
              31+
            </span>
            <span className="text-[10px] sm:text-sm font-black text-foreground/70 uppercase tracking-widest block pt-1">
              NGOS SUPPORTED
            </span>
          </div>

          {/* Stat 2: 2,896+ Farmers */}
          <div className="space-y-1">
            <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#A8D0A6] font-heading block tracking-tight">
              2,896+
            </span>
            <span className="text-[10px] sm:text-sm font-black text-foreground/70 uppercase tracking-widest block pt-1">
              FARMERS
            </span>
          </div>

          {/* Stat 3: 11 Verticals */}
          <div className="space-y-1">
            <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#A8D0A6] font-heading block tracking-tight">
              11
            </span>
            <span className="text-[10px] sm:text-sm font-black text-foreground/70 uppercase tracking-widest block pt-1">
              VERTICALS
            </span>
          </div>

        </div>
      </section>

      {/* ── 3. VISION & MISSION (SUPER MINIMALIST ELEGANT TYPOGRAPHY) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-14 border-t border-foreground/10">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-14 font-mono">
          
          {/* Vision */}
          <div className="border-l-2 border-[#A8D0A6] pl-6 space-y-3">
            <span className="text-[10px] font-black text-[#A8D0A6] uppercase tracking-[0.25em] block">
              STRATEGIC DIRECTION
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight font-heading text-foreground">
              OUR VISION
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium uppercase tracking-wide text-justify pt-1">
              The objective is to establish AQUATIC Nature Private Limited as a reliable and forward-thinking business entity that provides high-quality products and technology-oriented solutions in the fields of agriculture, aquaculture, food processing, and related sectors both in India and international markets.
            </p>
          </div>

          {/* Mission */}
          <div className="border-l-2 border-[#A8D0A6] pl-6 space-y-3">
            <span className="text-[10px] font-black text-[#A8D0A6] uppercase tracking-[0.25em] block">
              CORE PURPOSE
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight font-heading text-foreground">
              OUR MISSION
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium uppercase tracking-wide text-justify pt-1">
              To generate enduring business value by offering high-quality products, delivering professional services, fostering innovation, leveraging technology, and establishing strategic partnerships for sustained growth.
            </p>
          </div>

        </div>
      </section>

      {/* ── 3.5. FOUNDER ADDRESS FULL-WIDTH VIDEO SECTION ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 font-heading">
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A8D0A6]" />
            <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-[#A8D0A6] uppercase font-mono">
              LEADERSHIP ADDRESS & VISION
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase font-hero-heading">
                Founder Address <span className="text-[#87CEFA] italic font-light lowercase font-sans">& </span> Keynote
              </h2>
              <p className="text-xs sm:text-sm text-foreground/70 font-mono font-medium uppercase pt-1">
                Dr. Ankit R. Upadhyay (Chairman) on driving sustainable aquatic & rural growth across India.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 font-mono">
              <span className="px-4 py-1.5 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] dark:text-[#A8D0A6] text-xs font-black uppercase">
                <span>KEYNOTE VIDEO</span>
              </span>
            </div>
          </div>
        </div>

        {/* FULL-WIDTH VIDEO PLAYER CONTAINER */}
        <div className="relative w-full rounded-[20px] overflow-hidden border-2 border-emerald-600/40 shadow-xl bg-black h-[300px] sm:h-[420px] lg:h-[480px] group">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/hero-consultancy.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>

          {/* Video Overlay Bottom Caption Bar */}
          <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono pointer-events-none">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-[#A8D0A6] tracking-widest">DR. ANKIT R. UPADHYAY • CHAIRMAN & FOUNDER</span>
              <h4 className="text-base sm:text-xl font-black font-heading text-white uppercase">“Building Sustainable Aquatic Ecosystems For Rural India”</h4>
            </div>
            <Link
              href="/team"
              className="pointer-events-auto px-6 py-3 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black text-xs uppercase tracking-wider transition-transform hover:scale-105 shrink-0 shadow-md"
            >
              MEET LEADERSHIP TEAM →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. CERTIFICATIONS & PARTNER ECOSYSTEM ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-12 border-t border-foreground/10">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#A8D0A6] uppercase">CREDENTIALS & COMPLIANCE</span>
          <h2 className="text-2xl sm:text-5xl font-black uppercase tracking-tight font-heading text-foreground">
            Registrations & Certifications
          </h2>
        </div>

        {/* 6 Certification Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 font-mono">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="p-5 sm:p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6]/50 transition-all shadow-sm flex items-start gap-4"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#A8D0A6]/20 text-[#101827] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] sm:text-[10px] font-mono font-black uppercase text-[#A8D0A6] tracking-wider block">{cert.badge}</span>
                <h3 className="text-sm sm:text-base font-black uppercase font-heading text-foreground">{cert.name}</h3>
                <p className="text-[11px] sm:text-xs font-mono text-foreground/60 uppercase tracking-wide leading-relaxed">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 13 Partner Ecosystem Grid with Logos */}
        <div className="p-5 sm:p-10 rounded-[15px] bg-foreground/[0.02] border border-foreground/10 space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest text-[#A8D0A6]">PARTNER ECOSYSTEM</span>
              <h3 className="text-xl sm:text-2xl font-black uppercase font-heading text-foreground">Implementing & Partner Organisations</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#A8D0A6]/20 text-[#101827] font-mono font-black text-[10px] sm:text-xs uppercase shrink-0">
              13 KEY ORGANISATIONS
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
            {PARTNER_ORGANISATIONS.map((partner) => (
              <div
                key={partner.id}
                className="p-3 sm:p-4 rounded-[15px] bg-background border border-foreground/10 flex flex-col items-center justify-center text-center hover:scale-105 transition-transform space-y-2"
              >
                {/* LOGO EMBLEM BADGE */}
                <div className="w-8 h-8 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] flex items-center justify-center font-mono font-black text-[10px]">
                  {partner.logoBadge || partner.name.slice(0, 3)}
                </div>

                <span className="font-mono text-xs sm:text-base font-black tracking-wider text-foreground">{partner.name}</span>
                <span className="text-[8px] sm:text-[9px] font-mono font-bold uppercase tracking-wider text-foreground/50 line-clamp-2">{partner.fullTitle}</span>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ── 5. BRAND COLOR PHILOSOPHY ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-14 border-t border-foreground/10 space-y-6 font-mono">
        <div>
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#A8D0A6] uppercase">
            BRAND IDENTITY
          </span>
          <h2 className="text-2xl sm:text-5xl font-black uppercase tracking-tight font-heading text-foreground mt-1">
            Color Philosophy
          </h2>
          <p className="text-xs sm:text-sm font-mono text-foreground/60 mt-1 uppercase tracking-wide italic">
            “The colours in our logo reflect our values, our work and our commitment towards a sustainable and prosperous future.”
          </p>
        </div>

        {/* 4 Clean Text Columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          {COLOR_PHILOSOPHY.map((color) => (
            <div key={color.name} className="space-y-2">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-5 h-5 rounded-full border border-foreground/20 shrink-0"
                  style={{ backgroundColor: color.hex }}
                />
                <h3 className="font-heading text-base font-black uppercase text-foreground">{color.name}</h3>
                <span className="text-[10px] font-bold text-foreground/40">({color.hex})</span>
              </div>

              <span className="text-[10px] font-black text-[#A8D0A6] uppercase tracking-wider block">
                {color.tagline}
              </span>

              <p className="text-xs text-foreground/80 uppercase tracking-wide leading-relaxed font-medium">
                {color.symbolizes[0]}
              </p>

              <div className="flex flex-wrap gap-1 pt-1">
                {color.represents.map((rep) => (
                  <span key={rep} className="text-[9px] font-bold uppercase text-foreground/60 bg-foreground/5 px-2 py-0.5 rounded">
                    {rep}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 6. LOGO PHILOSOPHY (CLEAN HEADER & LOGO THUMBNAILS) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 space-y-8 font-mono">
        
        <div>
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#87CEFA] uppercase">
            SYMBOLISM & BRAND EMBLEM
          </span>
          <h2 className="text-2xl sm:text-5xl font-black uppercase tracking-tight font-heading text-foreground mt-1">
            Logo Philosophy
          </h2>
        </div>

        {/* 6 Logo Component Cards with Clean Logo Image Thumbnails */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOGO_COMPONENTS.map((item) => (
            <div
              key={item.number}
              className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#87CEFA]/60 transition-all space-y-4 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header Row: Element Tag + Clean Round Logo Image Thumbnail */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#A8D0A6]/20 text-[#101827] font-mono font-black text-[10px] uppercase">
                    ELEMENT {item.number}
                  </span>

                  {/* Clean Round Logo Image Thumbnail */}
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-[#A8D0A6]/40 bg-background flex items-center justify-center shrink-0">
                    <img
                      src="/images/aquatic_nature_3d_tree.png"
                      alt="Brand Logo Element"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <h3 className="text-xl font-black uppercase font-heading text-foreground">{item.title}</h3>

                <p className="text-xs font-bold uppercase text-foreground/60 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <ul className="space-y-1.5 pt-3 border-t border-foreground/10 font-mono">
                {item.symbolizes.map((sym, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] font-bold text-foreground/80 uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A8D0A6] shrink-0 mt-0.5" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </section>

      {/* ── 7. JOURNEY OF GROWTH (12 MILESTONES IN LANDING PAGE ZIG-ZAG TIMELINE DESIGN) ── */}
      <section ref={timelineRef} className="relative w-full py-16 lg:py-24 bg-background overflow-hidden border-t border-foreground/5 font-heading">
        <div className="container mx-auto px-2 max-w-[1400px]">

           {/* Section Header */}
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-8 mb-16 lg:mb-24">
              <div className="flex flex-col items-start space-y-3">
                 <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#A8D0A6]" />
                    <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">AQUATIC NATURE ROADMAP</span>
                 </div>
                 <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
                    Journey of Growth <br />
                    <span className="text-[#87CEFA] italic font-light">(2023–2028)</span>
                 </h2>
              </div>
              <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md">
                 <p className="text-xs text-foreground/75 leading-relaxed font-light italic">
                    ONE MISSION • MULTIPLE VERTICALS • SUSTAINABLE FUTURE
                 </p>
              </div>
           </div>

           {/* Visual Zig-Zag Roadmap Container */}
           <div className="relative font-mono">
              
              {/* SVG Thick Glowing Zig-Zag Scroll Path (Desktop) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" preserveAspectRatio="none" viewBox="0 0 100 100">
                 <defs>
                    <linearGradient id="zigzag-laser-gradient-about-12" x1="0%" y1="0%" x2="0%" y2="100%">
                       <stop offset="0%" stopColor="#A8D0A6" />
                       <stop offset="50%" stopColor="#87CEFA" />
                       <stop offset="100%" stopColor="#A8D0A6" />
                    </linearGradient>
                 </defs>

                 <path
                    d="M 50 1 Q 40 5, 50 9 T 50 17 T 50 25 T 50 33 T 50 41 T 50 49 T 50 57 T 50 65 T 50 73 T 50 81 T 50 89 T 50 97"
                    stroke="rgba(168, 208, 166, 0.15)"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                 />

                 <motion.path
                    d="M 50 1 Q 40 5, 50 9 T 50 17 T 50 25 T 50 33 T 50 41 T 50 49 T 50 57 T 50 65 T 50 73 T 50 81 T 50 89 T 50 97"
                    stroke="url(#zigzag-laser-gradient-about-12)"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    style={{ pathLength: scaleY }}
                 />
              </svg>

              {/* Mobile SVG Laser Zig-Zag Path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none md:hidden" preserveAspectRatio="none" viewBox="0 0 100 100">
                 <defs>
                    <linearGradient id="mobile-zigzag-gradient-about-12" x1="0%" y1="0%" x2="0%" y2="100%">
                       <stop offset="0%" stopColor="#A8D0A6" />
                       <stop offset="50%" stopColor="#87CEFA" />
                       <stop offset="100%" stopColor="#A8D0A6" />
                    </linearGradient>
                 </defs>

                 <path
                    d="M 5 1 Q 12 5, 5 9 T 5 17 T 5 25 T 5 33 T 5 41 T 5 49 T 5 57 T 5 65 T 5 73 T 5 81 T 5 89 T 5 97"
                    stroke="rgba(168, 208, 166, 0.2)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                 />

                 <motion.path
                    d="M 5 1 Q 12 5, 5 9 T 5 17 T 5 25 T 5 33 T 5 41 T 5 49 T 5 57 T 5 65 T 5 73 T 5 81 T 5 89 T 5 97"
                    stroke="url(#mobile-zigzag-gradient-about-12)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                    style={{ pathLength: scaleY }}
                 />
              </svg>

              {/* Milestones Stack */}
              <div className="space-y-6 sm:space-y-8 relative z-10">
                 {GROWTH_TIMELINE.map((item, idx) => {
                    const isEven = idx % 2 === 0;
                    return (
                       <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: idx * 0.03 }}
                          className={`flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-8 relative pl-9 md:pl-0 ${
                             isEven ? "md:flex-row-reverse" : ""
                          }`}
                       >
                          {/* Glowing 3D Node Dot on Central/Left Rail */}
                          <div className="absolute left-3.5 md:left-1/2 -translate-x-1/2 top-2 md:top-6 w-5 h-5 md:w-7 md:h-7 rounded-full bg-background border-2 border-[#A8D0A6] flex items-center justify-center shadow-md z-20">
                             <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#A8D0A6] animate-pulse" />
                          </div>

                          {/* Direct Text Layout */}
                          <div className="w-full md:w-1/2 space-y-2 p-2 sm:p-6 group">
                             {/* Meta Row: Year Badge + Category + Step Index */}
                             <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                                <span className="bg-[#A8D0A6] text-[#101827] text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full shadow-sm">
                                   {item.date}
                                </span>
                                <span className="text-[10px] sm:text-xs font-mono font-black text-[#87CEFA] uppercase tracking-wider">
                                   MILESTONE {idx < 9 ? `0${idx + 1}` : idx + 1}
                                </span>
                                {item.category && (
                                  <span className="text-[9px] font-mono font-bold text-foreground/40 uppercase tracking-wider">
                                    • {item.category}
                                  </span>
                                )}
                             </div>

                             {/* Title & Description */}
                             <div className="space-y-1 sm:space-y-2">
                                <h3 className="text-base sm:text-2xl font-black text-foreground uppercase tracking-tight group-hover:text-[#87CEFA] transition-colors leading-tight font-heading">
                                   {item.title}
                                </h3>

                                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
                                   {item.description}
                                </p>
                             </div>
                          </div>

                          {/* Empty Opposite Column for Desktop Symmetrical Balance */}
                          <div className="hidden md:block w-1/2" />

                       </motion.div>
                    );
                 })}
              </div>

           </div>

        </div>
     </section>

      {/* ── CTA TO VERTICALS ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2 font-mono">
            <h3 className="text-xl sm:text-3xl font-black uppercase font-heading text-[#A8D0A6]">Explore Our 11 Business Verticals</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold uppercase tracking-wider max-w-xl leading-relaxed">
              Discover how AQUACONS, AquaXtract, Mahima, Nariva Foods & our subsidiaries drive integrated rural growth.
            </p>
          </div>
          <Link
            href="/verticals"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-lg shrink-0 flex items-center justify-center gap-2 text-center"
          >
            <span>EXPLORE VERTICALS</span> <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </main>
  );
}
