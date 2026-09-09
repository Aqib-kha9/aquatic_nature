"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Quote, UserCheck, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface PrincipalSectionContent {
  portraitSrc: string;
  portraitAlt: string;
  overlayLabel: string;
  name: string;
  role: string;
  credential: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  visionQuote: string;
  bio: string;
  readBioLabel: string;
  hideBioLabel: string;
  footerName: string;
  footerTitle: string;
  connectLabel: string;
  connectHref: string;
}

const principalFallback: PrincipalSectionContent = {
  portraitSrc: "/images/Dr.Ankit_R.Upadhyay.jpeg",
  portraitAlt: "Dr. Ankit R. Upadhyay - Chairman AQUATIC Nature Private Limited",
  overlayLabel: "CHAIRMAN & STRATEGIC LEADER",
  name: "Dr. Ankit R. Upadhyay",
  role: "Chairman | AQUATIC Nature Private Limited",
  credential: "Ph.D. in Environmental Science",
  eyebrow: "CHAIRMAN'S VISION & LEADERSHIP",
  headingLine1: "Comprehensive Solutions",
  headingLine2: "in agri & rural Development",
  visionQuote: "Our goal is to establish ourselves as a reliable partner in the implementation and dissemination of knowledge pertaining to sustainable agriculture, aquaculture, and rural development by providing comprehensive solutions, empowering local communities, and assisting government initiatives through professional impact assessments, monitoring, and evidence-based planning.",
  bio: "As the Chairman of AQUATIC Nature Private Limited, Dr. Ankit R. Upadhyay provides strategic leadership to advance the Company's mission of sustainable development, environmental conservation, and rural transformation. With over 5 years of professional experience in rural development and sustainability planning, he guides the organization in delivering innovative solutions across agriculture, aquaculture, environmental management, and community development. He is also a motivational speaker who inspires youth, entrepreneurs, and communities to build a more sustainable and prosperous future.",
  readBioLabel: "Read Bio",
  hideBioLabel: "Hide Bio",
  footerName: "Dr. Ankit R. Upadhyay",
  footerTitle: "Chairman, AQUATIC Nature Pvt. Ltd. • Ph.D. Environmental Science",
  connectLabel: "CONNECT WITH US",
  connectHref: "#contact"
};

export default function PrincipalMessage() {
  const [showBio, setShowBio] = useState(false);

  const [sectionDocs] = useCollection<{ payload?: PrincipalSectionContent }>("sections", { page: "home", section: "principalMessage" }, []);
  const principal = sectionDocs[0]?.payload ?? principalFallback;

  return (
    <section className="relative w-full py-16 lg:py-24 px-2 bg-background overflow-hidden font-heading border-t border-foreground/5">

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* Left (5 Cols): Dr. Ankit R. Upadhyay Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative w-full aspect-[4/4.8] rounded-[15px] overflow-hidden shadow-2xl group border border-foreground/10"
        >
          <Image
            src={principal.portraitSrc}
            alt={principal.portraitAlt}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex items-end p-6 lg:p-8">
            <div className="flex flex-col text-white space-y-1">
              <span className="text-[#A8D0A6] font-mono font-black text-[10px] uppercase tracking-[0.25em]">
                {principal.overlayLabel}
              </span>
              <h3 className="font-extrabold text-xl lg:text-2xl text-white">
                {principal.name}
              </h3>
              <p className="text-white/80 font-mono text-xs font-semibold uppercase tracking-wider">
                {principal.role}
              </p>
              <p className="text-[#87CEFA] font-mono text-[11px] font-bold">
                {principal.credential}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right (7 Cols): Content & Chairman's Vision */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">

          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
            <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">
              {principal.eyebrow}
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-black tracking-tight text-foreground leading-[1.05]"
          >
            Comprehensive Solutions <br />
            <span className="text-[#87CEFA] italic font-light lowercase">in agri & rural</span> Development
          </motion.h2>

          {/* Core Vision Quote Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative pl-6 py-3 border-l-4 border-[#A8D0A6] bg-foreground/[0.02] rounded-r-[15px] w-full"
          >
            <Quote className="w-5 h-5 text-[#A8D0A6] mb-2 opacity-60" />
            <p className="text-xs sm:text-sm text-foreground/90 italic font-medium leading-relaxed">
              &ldquo;{principal.visionQuote}&rdquo;
            </p>
          </motion.div>

          {/* Interactive Toggle Button for Chairman Bio */}
          <div>
            <button
              onClick={() => setShowBio(!showBio)}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-foreground/60 hover:text-[#A8D0A6] uppercase tracking-wider transition-colors"
            >
              {showBio ? "Hide Bio ↑" : "Read Bio →"}
            </button>
          </div>

          {/* Expandable Chairman Bio Paragraph */}
          <AnimatePresence>
            {showBio && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden w-full pt-1"
              >
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium pt-2 border-t border-foreground/10">
                  {principal.bio}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Action Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full border-t border-foreground/10 pt-6"
          >
            <div className="flex flex-col">
              <span className="text-base lg:text-lg font-extrabold text-foreground">
                {principal.footerName}
              </span>
              <span className="text-xs font-mono font-bold text-[#87CEFA] uppercase tracking-wider mt-0.5">
                {principal.footerTitle}
              </span>
            </div>

            <Link href={principal.connectHref}>
              <button className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] text-xs font-black tracking-widest px-8 py-3.5 rounded-full transition-transform hover:scale-105 shadow-xl shadow-[#A8D0A6]/20 flex items-center gap-2 uppercase shrink-0">
                {principal.connectLabel} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
