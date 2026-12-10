"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  Sparkle,
  Sparkles,
} from "lucide-react";
import type { VerticalDetail, VerticalSubPage } from "@/data/verticalDetails";

interface VerticalDetailViewProps {
  vertical: VerticalDetail;
  subPage?: VerticalSubPage;
}

export default function VerticalDetailView({
  vertical,
  subPage,
}: VerticalDetailViewProps) {
  const title = subPage ? subPage.title : vertical.name;
  const eyebrow = subPage ? subPage.eyebrow : vertical.eyebrow;
  const tagline = subPage ? subPage.tagline : vertical.tagline;
  const aboutHeading = subPage ? subPage.aboutHeading : vertical.aboutHeading;
  const aboutBody = subPage ? subPage.aboutBody : vertical.aboutBody;
  const vision = subPage ? subPage.vision : vertical.vision;
  const whyChoose = subPage ? subPage.whyChoose : vertical.whyChoose;
  const sections = subPage ? subPage.sections : vertical.sections;
  const activeSubSlug = subPage?.slug ?? vertical.subPages?.[0]?.slug;

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-24 pb-16 sm:pb-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 space-y-12 sm:space-y-16">
        {/* ── Breadcrumb ── */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-foreground/55 pt-2">
          <Link href="/" className="hover:text-brand-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <Link href="/verticals" className="hover:text-brand-primary transition-colors">
            Our Verticals
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <span className="text-foreground/70">{vertical.group}</span>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <Link
            href={`/verticals/${vertical.slug}`}
            className={!subPage ? "text-brand-primary" : "hover:text-brand-primary transition-colors"}
          >
            {vertical.name}
          </Link>
          {subPage && (
            <>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              <span className="text-brand-primary">{subPage.title}</span>
            </>
          )}
        </div>

        {/* ── Hero Section ── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-foreground/10 pb-10 sm:pb-14">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary/15 border border-brand-primary/30 text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest text-brand-text dark:text-brand-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
              {title}
            </h1>

            <p className="text-sm sm:text-lg font-bold text-brand-secondary leading-snug">
              {tagline}
            </p>

            <p className="text-xs sm:text-sm md:text-base text-foreground/80 leading-relaxed font-medium max-w-3xl">
              {aboutBody}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/verticals"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-foreground/15 text-xs font-mono font-black uppercase tracking-wider text-foreground hover:bg-foreground/5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Verticals</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[320px] rounded-[20px] border border-foreground/10 bg-foreground/[0.02] p-6 sm:p-8 flex flex-col items-center text-center space-y-4 shadow-sm">
              <div className="w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center">
                <img
                  src={vertical.logo}
                  alt={vertical.name}
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-black uppercase tracking-[0.25em] text-foreground/45 block">
                  {vertical.group}
                </span>
                <p className="text-sm font-black text-foreground">{vertical.name}</p>
                <p className="text-xs font-medium text-foreground/60">{vertical.subtitle}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Sub-Pages Switcher (for AQUACONS consultancy divisions) ── */}
        {vertical.subPages && vertical.subPages.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-brand-primary" />
              <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/60">
                Consultancy Divisions &amp; Practice Areas
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {vertical.subPages.map((sp) => {
                const isCurrent = sp.slug === activeSubSlug;
                return (
                  <Link
                    key={sp.slug}
                    href={`/verticals/${vertical.slug}/${sp.slug}`}
                    className={`p-4 rounded-[15px] border transition-all flex items-center justify-between gap-3 ${
                      isCurrent
                        ? "bg-brand-primary border-brand-primary text-brand-on-primary shadow-md"
                        : "bg-foreground/[0.02] border-foreground/10 text-foreground hover:border-brand-primary/60"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-black leading-snug">
                      {sp.title}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* ── About + Vision + Why Choose Aquatic Nature ── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-[18px] border border-foreground/10 bg-foreground/[0.02] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkle className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
                <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/55">
                  {subPage ? subPage.subBrandTitle : "ABOUT VERTICAL"}
                </span>
              </div>
              <h2 className="text-xl sm:text-3xl font-black text-foreground tracking-tight">
                {subPage ? `About ${vertical.name}` : aboutHeading}
              </h2>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
                {subPage ? subPage.subBrandAbout : vertical.aboutBody}
              </p>

              <div className="border-l-4 border-brand-primary pl-4 py-1 bg-background/60 rounded-r-xl">
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-primary block mb-1">
                  Vision
                </span>
                <p className="text-xs sm:text-sm italic font-medium text-foreground/85 leading-relaxed">
                  &ldquo;{vision}&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[18px] border border-foreground/10 bg-foreground/[0.02] p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.25em] text-brand-secondary">
                KEY ADVANTAGES
              </span>
              <h3 className="text-lg sm:text-2xl font-black text-foreground">
                Why Choose Aquatic Nature Pvt. Ltd.?
              </h3>
            </div>

            <ul className="space-y-3">
              {whyChoose.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-foreground/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-foreground/10 flex flex-wrap gap-1.5">
              {vertical.highlights.map((h) => (
                <span
                  key={h}
                  className="px-2.5 py-1 rounded-full bg-brand-primary/15 border border-brand-primary/30 text-[10px] font-mono font-black uppercase text-foreground"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Detailed Service / Practice Sections ── */}
        <section className="space-y-8 border-t border-foreground/10 pt-10 sm:pt-14">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-[0.3em] text-brand-primary">
              DETAILED CAPABILITIES &amp; SERVICES
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
              {subPage ? `${subPage.title} Framework` : `${vertical.name} Offerings`}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((sec, idx) => (
              <motion.div
                key={sec.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className="rounded-[18px] border border-foreground/10 bg-foreground/[0.015] p-6 space-y-4 hover:border-brand-primary/60 transition-colors"
              >
                <div className="flex items-center justify-between gap-3 border-b border-foreground/10 pb-3">
                  <h3 className="text-base sm:text-lg font-black text-foreground tracking-tight">
                    {sec.title}
                  </h3>
                  <span className="text-xs font-mono font-black text-brand-secondary shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="space-y-3">
                  {sec.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-foreground/5 bg-background/70 p-3.5 space-y-1"
                    >
                      <h4 className="text-xs sm:text-sm font-extrabold text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-foreground/70 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
