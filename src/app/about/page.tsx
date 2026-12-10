"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useCollection } from "@/lib/useContent";
import {
  ShieldCheck,
  Building2,
  Compass,
  Target,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Sparkle,
  Clock
} from "lucide-react";
import Link from "next/link";

interface CompanyDetailsDoc {
  name: string;
  tagline: string;
  legalStatus: string;
  incorporationDate: string;
  cin: string;
  registeredOffice: string;
  regionalOffice: string;
  corporateOffice: string;
  authorisedCapital: string;
  paidUpCapital: string;
  email: string;
  phone: string;
  website: string;
  approachFormula: string;
  industryFocus: string[];
}

interface Certification {
  id: string;
  name: string;
  badge: string;
  description: string;
}

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  category?: string;
  highlights?: string[];
}

interface ImpactMetric {
  id: string;
  count: string;
  label: string;
  category?: string;
  description?: string;
  iconName?: string;
}

const companyDetailsFallback: CompanyDetailsDoc = {
  name: "AQUATIC NATURE PRIVATE LIMITED",
  tagline: "Sustaining Nature, Empowering Tomorrow",
  legalStatus: "Private Limited Company (Companies Act, 2013)",
  incorporationDate: "28 March 2023",
  cin: "U32909MP2023PTC065024",
  registeredOffice: "Om Nagar Colony Near MPEB, Bada Malehra, District Chhatarpur, Madhya Pradesh — 471311",
  regionalOffice: "Shahpura Near Bansal Hospital , Bhopal 462016",
  corporateOffice: "Gali No. 14, Rajendra Nagar, Satna, Madhya Pradesh",
  authorisedCapital: "₹15 Lakh",
  paidUpCapital: "₹50,000",
  email: "info@aquaticnature.in",
  phone: "+91 755-4322241",
  website: "https://aquaticnature.in",
  approachFormula: "Products + Professional Services + Technology + Partnerships = Sustainable Business Growth",
  industryFocus: [
    "Agriculture",
    "Aquaculture",
    "Fisheries",
    "Rural Development",
    "Food Manufacturing & Marketing"
  ]
};

const CERTIFICATIONSFallback: Certification[] = [
  {
    id: "startup-india",
    name: "Registered Startup India",
    badge: "Startup India",
    description: "Recognized by Department for Promotion of Industry and Internal Trade (DPIIT)."
  },
  {
    id: "iso-9005",
    name: "ISO 9005:2015 Certified",
    badge: "ISO Certified",
    description: "Certified Quality Management System for high excellence in operations & manufacturing."
  },
  {
    id: "nfdb",
    name: "NFDB Certified",
    badge: "NFDB",
    description: "Certified by National Fisheries Development Board."
  },
  {
    id: "skill-india",
    name: "Skill India Certified Trainer",
    badge: "Skill India",
    description: "Accredited training partner for vocational skill development."
  },
  {
    id: "fssai",
    name: "FSSAI Certified",
    badge: "FSSAI Approved",
    description: "Licensed for food safety and manufacturing standards."
  },
  {
    id: "undp",
    name: "UNDP Certified",
    badge: "Climate Resilience",
    description: "Special Recognition for Climate Resilience & Sustainable Livelihoods."
  }
];

const GROWTH_TIMELINEFallback: TimelineEvent[] = [
  {
    date: "28 MAR 2023",
    title: "Company Incorporated",
    description: "AQUATIC Nature Private Limited incorporated under Companies Act, 2013.",
    category: "Foundation"
  },
  {
    date: "SEP 2023",
    title: "AQUACONS Launched",
    description: "Consultancy vertical AQUACONS launched to provide DPRs, SOPs, and DPR services for agri & fisheries.",
    category: "Consultancy"
  },
  {
    date: "APR 2024",
    title: "AquaVex Launched",
    description: "AquaVex brand introduced for innovative aquatic feed, seed production, and technical advisory.",
    category: "Aquaculture"
  },
  {
    date: "AUG 2024",
    title: "Aquatic Finance & Dev established",
    description: "Aquatic Finance & Development Pvt. Ltd. established for micro-financing rural SHGs and women enterprises.",
    category: "Finance & SHG"
  },
  {
    date: "NOV 2024",
    title: "AgriX Launched",
    description: "AgriX brand launched for Agri & Fisheries student workshops, internships, and skill training.",
    category: "Skill Development"
  },
  {
    date: "JAN 2025",
    title: "AquaBloom Launched",
    description: "AquaBloom brand launched focusing on natural and organic agricultural inputs.",
    category: "Bio-Inputs"
  },
  {
    date: "OCT 2025",
    title: "Corporate Logo Redesigned",
    description: "New corporate logo and brand identity unveiled reflecting nature, water, and growth graph.",
    category: "Branding"
  },
  {
    date: "DEC 2025",
    title: "Mahima ALF Launched",
    description: "Mahima ALF Enterprises launched featuring premium multigrain products and women-led FMCG.",
    category: "FMCG Products"
  },
  {
    date: "FEB 2026",
    title: "AquaVital Launched",
    description: "AquaVital brand introduced for plant-based protein and natural health nutrition.",
    category: "Nutrition"
  },
  {
    date: "MAR 2026",
    title: "Livoxa Foundation Established",
    description: "Livoxa Foundation established for community empowerment, conservation, and inclusive growth.",
    category: "Community Impact"
  },
  {
    date: "JUN 2026",
    title: "AquaXtract Launched",
    description: "AquaXtract biological solution launched for processing fish market and poultry waste into eco fertilizers.",
    category: "Circular Economy"
  },
  {
    date: "2027–2028",
    title: "PAN India Expansion",
    description: "Strategic expansion planned across all major Indian states with new business verticals and global partnerships.",
    category: "Pan India Expansion"
  }
];

const IMPACT_STAT_IDS = ["ngos-supported", "farmers-registered", "verticals"] as const;

const IMPACT_METRICSFallback: ImpactMetric[] = [
  {
    id: "ngos-supported",
    count: "31+",
    label: "NGOs Supported",
    category: "Consultancy & Capacity Building",
    description: "Supported through project consultancy, DPRs, SOPs & impact assessment services."
  },
  {
    id: "farmers-registered",
    count: "2,896+",
    label: "Farmers",
    category: "Grassroots Reach",
    description: "Registered under sustainable farming, bio-input, and livelihood programs."
  },
  {
    id: "verticals",
    count: "11",
    label: "Verticals",
    category: "Business Portfolio",
    description: "Active business verticals & subsidiary brands under AQUATIC Nature."
  }
];

export default function AboutPage() {
  const [activeMilestoneStep, setActiveMilestoneStep] = useState(0);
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

  const [companyDocs] = useCollection<CompanyDetailsDoc>("siteConfig", {}, [companyDetailsFallback]);
  const COMPANY_DETAILS = companyDocs[0] ?? companyDetailsFallback;

  const [CERTIFICATIONS] = useCollection<Certification>("certifications", {}, CERTIFICATIONSFallback);

  const [GROWTH_TIMELINE] = useCollection<TimelineEvent>("timelineEvents", { placement: "about" }, GROWTH_TIMELINEFallback);

  const [impactMetrics] = useCollection<ImpactMetric>("impactMetrics", {}, IMPACT_METRICSFallback);

  const safeMilestoneStep = Math.min(activeMilestoneStep, Math.max(GROWTH_TIMELINE.length - 1, 0));
  const activeMilestone = GROWTH_TIMELINE[safeMilestoneStep] ?? GROWTH_TIMELINEFallback[0];
  const milestoneProgress = GROWTH_TIMELINE.length > 1 ? safeMilestoneStep / (GROWTH_TIMELINE.length - 1) : 1;

  const totalMilestones = Math.max(GROWTH_TIMELINE.length, 2);
  const milestoneX = (i: number) => ((i + 0.5) / totalMilestones) * 1200;
  const milestoneY = (i: number) => (i % 2 === 0 ? 34 : 86);
  const aboutWavePath = GROWTH_TIMELINE
    .map((_, i) => {
      const x = milestoneX(i);
      const y = milestoneY(i);
      if (i === 0) return `M ${x} ${y}`;
      const px = milestoneX(i - 1);
      const py = milestoneY(i - 1);
      const mx = (px + x) / 2;
      return `C ${mx} ${py}, ${mx} ${y}, ${x} ${y}`;
    })
    .join(" ");

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">

      {/* ── 1. HERO SECTION ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* LEFT COLUMN (7 COLS): TAGLINE, HEADLINES, CIN & NARRATIVE PARAGRAPH */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">

            {/* CATEGORY SUB-LABEL */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-brand-primary uppercase pt-4 sm:pt-2">
              ABOUT AQUATIC NATURE PRIVATE LIMITED
            </div>

            {/* LINE 1: SUSTAINING NATURE. */}
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
              Sustaining Nature.
            </h1>

            {/* LINE 2: EMPOWERING TOMORROW. */}
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-brand-primary tracking-tight leading-tight sm:whitespace-nowrap">
              Empowering Tomorrow.
            </h2>

            {/* CIN NUMBER & LEGAL DETAILS */}
            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider pt-1 leading-normal">
              INCORPORATED: {COMPANY_DETAILS.incorporationDate} • CIN: {COMPANY_DETAILS.cin} • MADHYA PRADESH, INDIA
            </p>

            {/* NARRATIVE TEXT: TEXT-JUSTIFY TO FILL FULL WIDTH WITH NO GAPS ON THE RIGHT EDGE */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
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
              <span className="text-xs sm:text-sm font-black uppercase text-brand-primary">{COMPANY_DETAILS.authorisedCapital}</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">PAID-UP CAPITAL</span>
              <span className="text-xs sm:text-sm font-black uppercase text-brand-primary">{COMPANY_DETAILS.paidUpCapital}</span>
            </div>
          </div>
        </div>

      </section>

      {/* ── 2. IMPACT STATS ROW (driven by impactMetrics collection — 31+ NGOs, 2,896+ Farmers, 11 Verticals) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-4 sm:py-6">
        <div className="grid grid-cols-3 gap-4 sm:gap-6 font-mono text-center items-center py-2">
          {IMPACT_STAT_IDS.map((id) => {
            const stat =
              impactMetrics.find((m) => m.id === id) ??
              IMPACT_METRICSFallback.find((f) => f.id === id)!;
            return (
              <div key={id} className="space-y-1">
                <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-brand-primary font-heading block tracking-tight">
                  {stat.count}
                </span>
                <span className="text-[10px] sm:text-sm font-black text-foreground/70 uppercase tracking-widest block pt-1">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 3. VISION & MISSION (SUPER MINIMALIST ELEGANT TYPOGRAPHY) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-14 border-t border-foreground/10">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-14 font-mono">

          {/* Vision */}
          <div className="border-l-2 border-brand-primary pl-6 space-y-3">
            <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.25em] block">
              STRATEGIC DIRECTION
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight font-heading text-foreground">
              Our Vision
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium tracking-wide text-justify pt-1">
              The objective is to establish AQUATIC Nature Private Limited as a reliable and forward-thinking business entity that provides high-quality products and technology-oriented solutions in the fields of agriculture, aquaculture, food processing, and related sectors both in India and international markets.
            </p>
          </div>

          {/* Mission */}
          <div className="border-l-2 border-brand-primary pl-6 space-y-3">
            <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.25em] block">
              CORE PURPOSE
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight font-heading text-foreground">
              Our Mission
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium tracking-wide text-justify pt-1">
              To generate enduring business value by offering high-quality products, delivering professional services, fostering innovation, leveraging technology, and establishing strategic partnerships for sustained growth.
            </p>
          </div>

        </div>
      </section>

      {/* ── 3.5. FOUNDER ADDRESS FULL-WIDTH VIDEO SECTION ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 font-heading">
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-brand-primary uppercase font-mono">
              LEADERSHIP ADDRESS & VISION
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-hero-heading">
                Founder Address <span className="text-brand-secondary italic font-light lowercase font-sans">& </span> Keynote
              </h2>
              <p className="text-xs sm:text-sm text-foreground/70 font-mono font-medium pt-1">
                Dr. Ankit R. Upadhyay (Chairman) on driving sustainable aquatic & rural growth across India.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 font-mono">
              <span className="px-4 py-1.5 rounded-full bg-brand-primary/20 border border-brand-primary/40 text-brand-dark dark:text-brand-primary text-xs font-black uppercase">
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
              <span className="text-[10px] font-black uppercase text-brand-primary tracking-widest">DR. ANKIT R. UPADHYAY • CHAIRMAN & FOUNDER</span>
              <h4 className="text-base sm:text-xl font-black font-heading text-white">“Building Sustainable Aquatic Ecosystems For Rural India”</h4>
            </div>
            <Link
              href="/team"
              className="pointer-events-auto px-6 py-3 rounded-full bg-brand-primary hover:bg-brand-hover text-brand-on-primary font-black text-xs uppercase tracking-wider transition-transform hover:scale-105 shrink-0 shadow-md"
            >
              MEET LEADERSHIP TEAM →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. CERTIFICATIONS & PARTNER ECOSYSTEM ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-12 border-t border-foreground/10">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-brand-primary uppercase">CREDENTIALS & COMPLIANCE</span>
          <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground">
            Registrations & Certifications
          </h2>
        </div>

        {/* 6 Certification Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 font-mono">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="p-5 sm:p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-brand-primary/50 transition-all shadow-sm flex items-start gap-4"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-primary/20 text-brand-dark flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] sm:text-[10px] font-mono font-black uppercase text-brand-primary tracking-wider block">{cert.badge}</span>
                <h3 className="text-sm sm:text-base font-black font-heading text-foreground">{cert.name}</h3>
                <p className="text-[11px] sm:text-xs font-mono text-foreground/60 tracking-wide leading-relaxed">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* ── 5. JOURNEY OF GROWTH (COMPACT WINDING JOURNEY ON DESKTOP, VERTICAL ZIG-ZAG ON MOBILE) ── */}
      <section className="relative w-full py-12 lg:py-16 bg-background overflow-hidden border-t border-foreground/5 font-heading">
        <div className="container mx-auto px-2 max-w-[1400px]">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 lg:gap-6 mb-8 lg:mb-10">
            <div className="flex flex-col items-start space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-primary" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">AQUATIC NATURE ROADMAP</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-foreground leading-[1.08]">
                Journey of Growth <br />
                <span className="text-brand-secondary italic font-light">(2023–2028)</span>
              </h2>
            </div>
            <div className="border-l-2 border-brand-primary pl-4 max-w-md">
              <p className="text-xs text-foreground/75 leading-relaxed font-light italic">
                ONE MISSION • MULTIPLE VERTICALS • SUSTAINABLE FUTURE
              </p>
            </div>
          </div>

          {/* ── DESKTOP: Winding Horizontal Journey Map ── */}
          <div className="hidden lg:block relative mb-6 pt-16 pb-16">
            <div className="relative h-[120px] w-full">
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                preserveAspectRatio="none"
                viewBox="0 0 1200 120"
              >
                <defs>
                  <linearGradient id="about-journey-wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--brand-primary)" />
                    <stop offset="50%" stopColor="var(--brand-secondary)" />
                    <stop offset="100%" stopColor="var(--brand-primary)" />
                  </linearGradient>
                </defs>

                <path
                  d={aboutWavePath}
                  stroke="rgba(168, 208, 166, 0.28)"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  fill="none"
                  strokeLinecap="round"
                />

                <motion.path
                  d={aboutWavePath}
                  stroke="url(#about-journey-wave-gradient)"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: milestoneProgress }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
              </svg>

              {GROWTH_TIMELINE.map((item, idx) => {
                const isTop = idx % 2 === 0;
                const isActive = safeMilestoneStep === idx;
                const isReached = idx <= safeMilestoneStep;
                const leftPct = ((idx + 0.5) / GROWTH_TIMELINE.length) * 100;
                const topPct = isTop ? (34 / 120) * 100 : (86 / 120) * 100;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveMilestoneStep(idx)}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-10"
                  >
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 w-[170px] text-center transition-all duration-300 ${
                        isTop ? "bottom-full mb-3" : "top-full mt-3"
                      }`}
                    >
                      <span
                        className={`inline-block text-[9px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-full mb-1 transition-colors ${
                          isActive
                            ? "bg-brand-primary text-brand-on-primary shadow-sm"
                            : isReached
                            ? "bg-brand-secondary/20 text-foreground"
                            : "bg-foreground/5 text-foreground/50"
                        }`}
                      >
                        {item.date}
                      </span>
                      <p
                        className={`text-[11px] font-extrabold leading-tight line-clamp-2 transition-colors ${
                          isActive
                            ? "text-foreground"
                            : "text-foreground/55 group-hover:text-foreground"
                        }`}
                      >
                        {item.title}
                      </p>
                    </div>

                    <div
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center font-mono text-[10px] font-black transition-all duration-300 border-2 ${
                        isActive
                          ? "bg-brand-primary border-brand-dark text-brand-on-primary scale-115 shadow-lg shadow-brand-primary/40"
                          : isReached
                          ? "bg-background border-brand-primary text-foreground shadow-sm"
                          : "bg-background border-foreground/20 text-foreground/45 group-hover:border-brand-secondary"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inset-0 rounded-full bg-brand-primary animate-ping opacity-30" />
                      )}
                      <span className="relative z-10">{String(idx + 1).padStart(2, "0")}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── DESKTOP ACTIVE MILESTONE SPOTLIGHT CARD ── */}
          <div className="hidden lg:block rounded-[15px] border border-brand-primary/40 bg-foreground/[0.02] p-6 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={safeMilestoneStep}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-row items-center justify-between gap-5"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="bg-brand-primary text-brand-on-primary text-xs font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      {activeMilestone.date}
                    </span>
                    <span className="text-xs font-mono font-black text-brand-secondary uppercase tracking-wider">
                      Milestone {String(safeMilestoneStep + 1).padStart(2, "0")} / {String(GROWTH_TIMELINE.length).padStart(2, "0")}
                    </span>
                    {activeMilestone.category && (
                      <span className="text-[10px] font-mono font-bold text-foreground/45 uppercase tracking-wider">
                        • {activeMilestone.category}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-black text-foreground tracking-tight leading-snug">
                    {activeMilestone.title}
                  </h3>
                  <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                    {activeMilestone.description}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveMilestoneStep((s) => Math.max(0, s - 1))}
                    disabled={safeMilestoneStep === 0}
                    aria-label="Previous milestone"
                    className="w-10 h-10 rounded-full border border-foreground/15 flex items-center justify-center text-foreground hover:bg-brand-primary hover:text-brand-on-primary hover:border-brand-primary transition-all disabled:opacity-30 disabled:pointer-events-none"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMilestoneStep((s) => Math.min(GROWTH_TIMELINE.length - 1, s + 1))}
                    disabled={safeMilestoneStep === GROWTH_TIMELINE.length - 1}
                    aria-label="Next milestone"
                    className="px-4 h-10 rounded-full bg-brand-primary hover:bg-brand-hover text-brand-on-primary flex items-center gap-2 text-xs font-black uppercase tracking-wider transition-all shadow-sm disabled:opacity-35 disabled:pointer-events-none"
                  >
                    <span>Next Stop</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── MOBILE / TABLET: Original Vertical Scroll-Drawn Zig-Zag Roadmap ── */}
          <div ref={timelineRef} className="lg:hidden relative font-mono">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="mobile-zigzag-gradient-about-12" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--brand-primary)" />
                  <stop offset="50%" stopColor="var(--brand-secondary)" />
                  <stop offset="100%" stopColor="var(--brand-primary)" />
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

            <div className="space-y-6 relative z-10">
              {GROWTH_TIMELINE.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  className="flex flex-col items-start gap-2 relative pl-9"
                >
                  <div className="absolute left-3.5 -translate-x-1/2 top-2 w-5 h-5 rounded-full bg-background border-2 border-brand-primary flex items-center justify-center shadow-md z-20">
                    <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                  </div>

                  <div className="w-full space-y-2 p-2 group">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="bg-brand-primary text-brand-on-primary text-[10px] font-mono font-black uppercase tracking-widest px-3 py-0.5 rounded-full shadow-sm">
                        {item.date}
                      </span>
                      <span className="text-[10px] font-mono font-black text-brand-secondary uppercase tracking-wider">
                        MILESTONE {idx < 9 ? `0${idx + 1}` : idx + 1}
                      </span>
                      {item.category && (
                        <span className="text-[9px] font-mono font-bold text-foreground/40 uppercase tracking-wider">
                          • {item.category}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-black text-foreground tracking-tight group-hover:text-brand-secondary transition-colors leading-tight font-heading">
                        {item.title}
                      </h3>
                      <p className="text-xs text-foreground/80 leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
