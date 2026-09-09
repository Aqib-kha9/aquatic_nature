"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface AdmissionsCtaContent {
  statusPill: string;
  headlineLine1: string;
  headlineAccent: string;
  headlineLine2: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

/** Inline fallback — pixel-identical to the seeded `sections.admissionsCta` payload. */
const admissionsCtaFallback: AdmissionsCtaContent = {
  statusPill: "CAREER & OPPORTUNITIES • APPLICATIONS OPEN",
  headlineLine1: "JOIN THE",
  headlineAccent: "AQUATIC Nature",
  headlineLine2: "ECOSYSTEM",
  description:
    "Explore Internship Opportunities, Trainer & Field Staff roles, Volunteer positions, or strategic organization partnerships.",
  imageSrc: "/Mango Festival Participate/Picture88.jpg",
  imageAlt: "AQUATIC Nature Career Ecosystem",
  primaryCta: { label: "Apply / Join Us", href: "#contact" },
  secondaryCta: { label: "Partner With Us", href: "#contact" },
};

export default function AdmissionsCTA() {
  const [sectionDocs] = useCollection<{ payload?: AdmissionsCtaContent }>("sections", { page: "home", section: "admissionsCta" }, []);
  const cta = sectionDocs[0]?.payload ?? admissionsCtaFallback;

  return (
    <section id="career" className="py-16 lg:py-24 bg-background border-t border-foreground/5 font-heading">
      <div className="container mx-auto px-2 max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[15px] overflow-hidden min-h-[280px] flex items-center border border-white/10 shadow-2xl bg-[#101827]"
        >
          {/* High-Resolution Field Background Image with Dark Overlay */}
          <Image
            src={cta.imageSrc}
            alt={cta.imageAlt}
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover object-center opacity-40 filter brightness-75 contrast-110"
          />

          {/* Dark Aesthetic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#101827] via-[#101827]/85 to-transparent z-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-[#101827]/60 z-0" />

          {/* Glowing Ambient Mesh Orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#87CEFA]/15 rounded-full blur-[140px] pointer-events-none z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A8D0A6]/15 rounded-full blur-[140px] pointer-events-none z-0" />

          {/* Banner Content Container */}
          <div className="relative z-10 w-full p-6 sm:p-10 md:p-12 flex flex-col justify-between space-y-6">
            
            {/* Top Sub-Header: Status Pill */}
            <div className="flex items-center gap-2">
               <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A8D0A6] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#A8D0A6]"></span>
               </span>
               <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#A8D0A6]">
                  {cta.statusPill}
               </span>
            </div>

            {/* Middle Section: Main Headline + Action Buttons */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
               
               <div className="max-w-2xl space-y-3 text-white">
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.02] tracking-tight">
                     {cta.headlineLine1} <br />
                     <span className="text-[#87CEFA] italic font-light lowercase text-2xl md:text-4xl lg:text-5xl font-serif">{cta.headlineAccent}</span> <br />
                     {cta.headlineLine2}
                  </h2>

                  <p className="text-white/80 text-xs md:text-sm font-medium leading-relaxed max-w-xl">
                     {cta.description}
                  </p>
               </div>

               {/* Right Side Action Buttons */}
               <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
                  <Link href={cta.primaryCta.href}>
                     <Button size="lg" className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full px-8 h-12 font-black text-xs uppercase tracking-widest shadow-2xl transition-all hover:scale-105">
                        {cta.primaryCta.label} <ArrowRight className="ml-2 h-4 w-4 stroke-[2.5]" />
                     </Button>
                  </Link>
                  <Link href={cta.secondaryCta.href}>
                     <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent rounded-full px-8 h-12 font-black text-xs uppercase tracking-widest transition-all backdrop-blur-md">
                        {cta.secondaryCta.label}
                     </Button>
                  </Link>
               </div>

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
