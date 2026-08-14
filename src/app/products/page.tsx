"use client";

import { useState } from "react";
import {
  NARIVA_PRODUCTS,
  MAHIMA_PRODUCTS,
  AQUAXTRACT_PRODUCTS,
  BIO_INPUTS_PRODUCTS,
  AQUACARE_PRODUCTS,
  ProductItem
} from "@/data/products";
import { Icon } from "@/components/Icon";
import { Package, Sparkles, ArrowRight, CheckCircle2, Sparkle, ShoppingBag, Tag } from "lucide-react";
import Link from "next/link";

const brandImages: Record<string, string> = {
  nariva: "/images/eco_mahima.png",
  mahima: "/images/eco_mahima.png",
  aquaxtract: "/images/eco_aquaxtract.png",
  "bio-inputs": "/images/eco_bioinput.png",
  aquacare: "/images/eco_aquacare.png",
  "NARIVA Foods": "/images/eco_mahima.png",
  "Mahima ALF": "/images/eco_mahima.png",
  "AquaXtract": "/images/eco_aquaxtract.png",
  "Bio Inputs": "/images/eco_bioinput.png",
  "AquaCare": "/images/eco_aquacare.png"
};

const brandDetailUrls: Record<string, string> = {
  nariva: "/products/nariva",
  mahima: "/products/mahima",
  aquaxtract: "/products/aquaxtract",
  "bio-inputs": "/products/bio-inputs",
  aquacare: "/products/aquacare",
  "NARIVA Foods": "/products/nariva",
  "Mahima ALF": "/products/mahima",
  "AquaXtract": "/products/aquaxtract",
  "Bio Inputs": "/products/bio-inputs",
  "AquaCare": "/products/aquacare"
};

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "nariva" | "mahima" | "aquaxtract" | "bio-inputs" | "aquacare">("all");

  const brandBrands = [
    { id: "all", name: "All Products", count: 45 },
    { id: "nariva", name: "NARIVA Foods (12 Namkeen)", count: 12, href: "/products/nariva" },
    { id: "mahima", name: "Mahima ALF (9 Healthy Foods)", count: 9, href: "/products/mahima" },
    { id: "aquaxtract", name: "AquaXtract (8 Waste-to-Wealth)", count: 8, href: "/products/aquaxtract" },
    { id: "bio-inputs", name: "Bio Inputs (12 Biological Solutions)", count: 10, href: "/products/bio-inputs" },
    { id: "aquacare", name: "AquaCare (Aquarium & Feed)", count: 4, href: "/products/aquacare" },
  ];

  let displayProducts: ProductItem[] = [];
  if (activeTab === "all") {
    displayProducts = [
      ...NARIVA_PRODUCTS.slice(0, 4),
      ...MAHIMA_PRODUCTS.slice(0, 4),
      ...AQUAXTRACT_PRODUCTS.slice(0, 4),
      ...BIO_INPUTS_PRODUCTS.slice(0, 4),
      ...AQUACARE_PRODUCTS.slice(0, 4)
    ];
  } else if (activeTab === "nariva") displayProducts = NARIVA_PRODUCTS;
  else if (activeTab === "mahima") displayProducts = MAHIMA_PRODUCTS;
  else if (activeTab === "aquaxtract") displayProducts = AQUAXTRACT_PRODUCTS;
  else if (activeTab === "bio-inputs") displayProducts = BIO_INPUTS_PRODUCTS;
  else if (activeTab === "aquacare") displayProducts = AQUACARE_PRODUCTS;

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">
      
      {/* ── 1. HERO BANNER (CLEAN IMAGE CONTAINER WITHOUT CARD BORDER BOX) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN (7 COLS) */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            
            {/* CATEGORY SUB-LABEL */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2">
              AQUATIC NATURE BRAND CATALOG
            </div>

            {/* LINE 1: OUR PREMIUM */}
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              OUR PREMIUM
            </h1>

            {/* LINE 2: PRODUCT LINES. */}
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              PRODUCT LINES.
            </h2>

            {/* TAGLINE */}
            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider uppercase pt-1 leading-normal">
              PURE • NATURAL • NUTRITIOUS • SUSTAINABLE • FSSAI COMPLIANT
            </p>

            {/* NARRATIVE TEXT: TEXT-JUSTIFY */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium uppercase tracking-wide pt-2 text-justify max-w-2xl">
              High-quality consumer and enterprise products engineered across FMCG Namkeen snacks, multigrain whole wheat attas, waste-to-wealth organic liquid fertilizers, agricultural bio-inputs, and complete aquatic maintenance hardware.
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CLEAN IMAGE CONTAINER WITHOUT CARD BORDER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
              <img
                src="/about_us.png"
                alt="Aquatic Nature Product Lines"
                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ── 2. QUICK BRAND SUITES ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-12 border-t border-foreground/10 font-mono">
        <div className="space-y-2 mb-8">
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#A8D0A6] uppercase">PRODUCT DIVISIONS</span>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight font-heading text-foreground">
            5 Core Product Brands
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2 font-mono">
          
          <Link href="/products/nariva" className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all space-y-3 shadow-sm group">
            <span className="text-[10px] font-mono font-black text-[#A8D0A6] uppercase tracking-widest block">FMCG NAMKEEN</span>
            <h3 className="text-xl font-black font-heading text-foreground uppercase group-hover:text-[#87CEFA] transition-colors flex items-center justify-between">
              <span>NARIVA Foods</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </h3>
            <p className="text-xs text-foreground/75 uppercase tracking-wide leading-relaxed font-medium">12 Swad, 1 Vishwas • 12 Traditional Namkeen Snacks.</p>
          </Link>

          <Link href="/products/mahima" className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all space-y-3 shadow-sm group">
            <span className="text-[10px] font-mono font-black text-[#A8D0A6] uppercase tracking-widest block">WHOLE GRAINS & FOODS</span>
            <h3 className="text-xl font-black font-heading text-foreground uppercase group-hover:text-[#87CEFA] transition-colors flex items-center justify-between">
              <span>Mahima ALF</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </h3>
            <p className="text-xs text-foreground/75 uppercase tracking-wide leading-relaxed font-medium">Multigrain Atta, Daliya, Sattu, Methi Laddu & Spices.</p>
          </Link>

          <Link href="/products/aquaxtract" className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all space-y-3 shadow-sm group">
            <span className="text-[10px] font-mono font-black text-[#A8D0A6] uppercase tracking-widest block">WASTE-TO-WEALTH</span>
            <h3 className="text-xl font-black font-heading text-foreground uppercase group-hover:text-[#87CEFA] transition-colors flex items-center justify-between">
              <span>AquaXtract</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </h3>
            <p className="text-xs text-foreground/75 uppercase tracking-wide leading-relaxed font-medium">Organic Liquid Fertilizer, Hydrolysate, Fish Meal.</p>
          </Link>

          <Link href="/products/bio-inputs" className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all space-y-3 shadow-sm group">
            <span className="text-[10px] font-mono font-black text-[#A8D0A6] uppercase tracking-widest block">BIOLOGICAL CROPS</span>
            <h3 className="text-xl font-black font-heading text-foreground uppercase group-hover:text-[#87CEFA] transition-colors flex items-center justify-between">
              <span>Bio Inputs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </h3>
            <p className="text-xs text-foreground/75 uppercase tracking-wide leading-relaxed font-medium">Sea Power, Amino Grow, Bramastra & Saplings.</p>
          </Link>

          <Link href="/products/aquacare" className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all space-y-3 shadow-sm group">
            <span className="text-[10px] font-mono font-black text-[#A8D0A6] uppercase tracking-widest block">AQUARIUM & FEED</span>
            <h3 className="text-xl font-black font-heading text-foreground uppercase group-hover:text-[#87CEFA] transition-colors flex items-center justify-between">
              <span>AquaCare</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </h3>
            <p className="text-xs text-foreground/75 uppercase tracking-wide leading-relaxed font-medium">Custom Tanks, Bio-Filters, Feed & Medicines.</p>
          </Link>

        </div>
      </section>

      {/* ── 3. E-COMMERCE STYLE PRODUCT CARDS SHOWCASE GRID (DIRECT CLICKABLE DETAIL LINKS) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-12 border-t border-foreground/10 font-mono">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#87CEFA] uppercase">CATALOG EXPLORER</span>
            <h2 className="text-2xl sm:text-5xl font-black uppercase tracking-tight font-heading text-foreground mt-1">
              E-Commerce Product Catalog
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 pt-2 md:pt-0">
            {brandBrands.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono font-black uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? "bg-[#A8D0A6] text-[#101827] shadow-sm"
                    : "bg-foreground/5 hover:bg-foreground/10 text-foreground/70"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* E-Commerce Product Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 font-mono">
          {displayProducts.map((prod) => {
            const prodImg = brandImages[prod.brand] || "/images/eco_mahima.png";
            const detailUrl = brandDetailUrls[prod.brand] || `/products/${prod.brand}`;

            return (
              <div
                key={prod.id}
                className="group rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all duration-300 shadow-sm overflow-hidden flex flex-col justify-between"
              >
                {/* Clickable Card Upper Section Leading to Detail Page */}
                <Link href={detailUrl} className="block space-y-0 cursor-pointer">
                  {/* Product Image Box Header */}
                  <div className="relative w-full aspect-[2.2/1] overflow-hidden bg-foreground/5 border-b border-foreground/10">
                    <img
                      src={prodImg}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Category Pill Tag */}
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <span className="px-2.5 py-0.5 rounded-full bg-background/90 backdrop-blur-md text-[#101827] dark:text-[#A8D0A6] text-[9px] font-mono font-black tracking-wider uppercase border border-foreground/10 shadow-sm">
                        {prod.category}
                      </span>
                    </div>

                    {/* Brand Badge Tag */}
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#101827] text-white text-[9px] font-mono font-black tracking-wider uppercase shadow-sm">
                        {prod.brand}
                      </span>
                    </div>
                  </div>

                  {/* Compact Product Content Details */}
                  <div className="p-4 sm:p-5 space-y-2.5">
                    <div>
                      <h3 className="text-lg sm:text-xl font-black font-heading text-foreground uppercase tracking-tight group-hover:text-[#87CEFA] transition-colors leading-snug">
                        {prod.name}
                      </h3>
                      <span className="text-[11px] font-mono font-bold text-[#A8D0A6] block uppercase pt-0.5">{prod.tagline}</span>
                    </div>

                    <p className="text-[11px] font-mono text-foreground/75 uppercase tracking-wide leading-relaxed font-medium line-clamp-2">
                      {prod.description}
                    </p>

                    {/* Pack Sizes Selector Pills */}
                    {prod.packSizes && prod.packSizes.length > 0 && (
                      <div className="pt-0.5">
                        <div className="flex flex-wrap gap-1 font-mono">
                          {prod.packSizes.map((ps) => (
                            <span key={ps} className="text-[9px] font-mono font-bold px-2.5 py-0.5 rounded bg-foreground/5 text-foreground/90 border border-foreground/5">
                              {ps}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Key Feature Bullets */}
                    <ul className="space-y-1 pt-2 border-t border-foreground/10 font-mono">
                      {prod.features.slice(0, 2).map((f, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-[10px] font-mono text-foreground/80 font-semibold uppercase tracking-wide">
                          <CheckCircle2 className="w-3 h-3 text-[#A8D0A6] shrink-0" />
                          <span className="truncate">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>

                {/* E-Commerce Action Footer Button */}
                <div className="px-4 sm:px-5 py-3 border-t border-foreground/10 flex items-center justify-between gap-2 bg-foreground/[0.01]">
                  <Link
                    href={detailUrl}
                    className="flex items-center gap-1 text-[9px] font-mono font-black text-foreground/60 hover:text-[#87CEFA] uppercase"
                  >
                    <span>VIEW BRAND DETAILS</span>
                    <ArrowRight className="w-3 h-3 text-[#A8D0A6]" />
                  </Link>

                  <Link
                    href="/contact"
                    className="px-4 py-2 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-[10px] tracking-wider uppercase inline-flex items-center gap-1 transition-transform hover:scale-105 shadow-sm shrink-0"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>INQUIRE NOW</span>
                  </Link>
                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* ── 4. BULK ORDER & DISTRIBUTION CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6 font-mono">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-3xl font-black uppercase font-heading text-[#A8D0A6]">Bulk Order & Distribution Inquiries</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold uppercase tracking-wider max-w-xl leading-relaxed">
              Inquire about distributorship, FPO supply, institutional procurement, or white-label manufacturing.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-lg shrink-0 flex items-center justify-center gap-2 text-center"
          >
            <span>PLACE ORDER INQUIRY</span> <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </main>
  );
}
