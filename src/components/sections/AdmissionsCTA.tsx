"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AdmissionsCTA() {
  return (
    <section id="career" className="py-16 lg:py-24 bg-background border-t border-foreground/5 font-heading">
      <div className="container mx-auto px-2 sm:px-4 lg:px-6 max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] overflow-hidden min-h-[420px] flex items-center border border-foreground/10 shadow-2xl"
        >
          {/* Full-bleed background photo */}
          <Image src="/images/hero.png" alt="AQUATIC Nature Join Us" fill className="object-cover" />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-slate-950/90" />
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#87CEFA]/20 rounded-full blur-[100px] pointer-events-none" />
          
          {/* Content */}
          <div className="relative z-10 w-full px-8 md:px-16 py-14 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-white">
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#87CEFA] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#87CEFA]"></span>
                  </span>
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#87CEFA]">CAREER & OPPORTUNITIES</span>
                </div>
              </div>

              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4">
                JOIN THE <br />
                <span className="text-[#87CEFA] italic font-light">AQUATIC NATURE</span> ECOSYSTEM
              </h2>

              <p className="text-slate-300 text-xs md:text-sm font-medium leading-relaxed max-w-lg mb-6">
                Explore Internship Opportunities, Trainer & Field Staff roles, Volunteer positions, or strategic organization partnerships.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] font-bold text-[#87CEFA] uppercase tracking-wider">
                <span className="bg-[#87CEFA]/20 px-3 py-1.5 rounded-lg border border-[#87CEFA]/30 text-center">Internships</span>
                <span className="bg-[#87CEFA]/20 px-3 py-1.5 rounded-lg border border-[#87CEFA]/30 text-center">Field Staff</span>
                <span className="bg-[#87CEFA]/20 px-3 py-1.5 rounded-lg border border-[#87CEFA]/30 text-center">Volunteers</span>
                <span className="bg-[#87CEFA]/20 px-3 py-1.5 rounded-lg border border-[#87CEFA]/30 text-center">Partnerships</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link href="#contact">
                <Button size="lg" className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full px-8 font-black text-xs uppercase tracking-wider h-12 shadow-xl transition-all hover:scale-105">
                  Apply / Join Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#contact">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent rounded-full px-8 font-black text-xs uppercase tracking-wider h-12 transition-all">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
