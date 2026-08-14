"use client";

import { AQUAXTRACT_PRODUCTS } from "@/data/products";
import { CheckCircle2, ArrowLeft, ArrowRight, ShieldCheck, Tag, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function AquaXtractPage() {
  const brandValues = [
    "Circular Waste-to-Wealth Processing",
    "100% Organic Hydrolysate",
    "High Nitrogen & Amino Acid",
    "Zero Toxic Residue",
    "Restores Soil Microbial Life",
    "Certified Bio-Stimulant"
  ];

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">
      
      {/* ── 1. HERO BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        <Link href="/products" className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase text-[#A8D0A6] hover:underline mb-4">
          <ArrowLeft className="w-4 h-4" /> BACK TO ALL PRODUCTS
        </Link>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN (7 COLS) */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-2">
              CIRCULAR ECONOMY WASTE-TO-WEALTH DIVISION
            </div>

            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              AQUAXTRACT
            </h1>

            <h2 className="font-heading font-black text-xl sm:text-3xl md:text-4xl text-[#A8D0A6] tracking-tight leading-tight uppercase">
              ORGANIC LIQUID FERTILIZERS & FISH MEAL
            </h2>

            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider uppercase pt-1 leading-normal">
              FISH HYDROLYSATE • BIO-STIMULANTS • MEAL & BONE NUTRITION • 100% ORGANIC
            </p>

            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium uppercase tracking-wide pt-2 text-justify max-w-2xl">
              Pioneering circular economy technology processing fish and organic nutrient streams into high-potency liquid bio-stimulants, nitrogen hydrolysates, and protein meals for sustainable agriculture.
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CLEAN IMAGE CONTAINER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
              <img
                src="/about_us.png"
                alt="AquaXtract Products"
                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
              />
            </div>
          </div>

        </div>

        {/* Brand Values Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-10 font-mono">
          {brandValues.map((val) => (
            <div key={val} className="p-3.5 rounded-[12px] bg-foreground/[0.02] border border-foreground/10 text-center space-y-1">
              <ShieldCheck className="w-4 h-4 text-[#A8D0A6] mx-auto" />
              <span className="text-[10px] font-mono font-black uppercase text-foreground/80 leading-tight block">{val}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 2. 8 PRODUCTS E-COMMERCE GRID ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-12 border-t border-foreground/10 font-mono">
        <div className="space-y-2 mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#87CEFA] uppercase">WASTE-TO-WEALTH CATALOG</span>
          <h2 className="text-2xl sm:text-5xl font-black uppercase tracking-tight font-heading text-foreground">
            8 Bio-Fertilizer & Meal Products
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 font-mono">
          {AQUAXTRACT_PRODUCTS.map((item, idx) => (
            <div key={item.id} className="group rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all duration-300 shadow-sm overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative w-full aspect-[2.2/1] overflow-hidden bg-foreground/5 border-b border-foreground/10">
                  <img
                    src="/images/eco_aquaxtract.png"
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <span className="px-2.5 py-0.5 rounded-full bg-background/90 backdrop-blur-md text-[#101827] dark:text-[#A8D0A6] text-[9px] font-mono font-black tracking-wider uppercase border border-foreground/10">
                      ITEM 0{idx + 1}
                    </span>
                  </div>
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#101827] text-white text-[9px] font-mono font-black tracking-wider uppercase">
                      AQUAXTRACT
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-2.5">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black font-heading text-foreground uppercase tracking-tight group-hover:text-[#87CEFA] transition-colors">{item.name}</h3>
                    <span className="text-[11px] font-mono font-bold text-[#A8D0A6] block uppercase pt-0.5">{item.tagline}</span>
                  </div>
                  <p className="text-[11px] font-mono text-foreground/75 uppercase tracking-wide leading-relaxed font-medium line-clamp-2">{item.description}</p>

                  <ul className="space-y-1 pt-2 border-t border-foreground/10 font-mono">
                    {item.features.slice(0, 2).map((f, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-[10px] font-mono text-foreground/80 font-semibold uppercase tracking-wide">
                        <CheckCircle2 className="w-3 h-3 text-[#A8D0A6] shrink-0" />
                        <span className="truncate">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-4 sm:px-5 py-3 border-t border-foreground/10 flex items-center justify-between gap-2 bg-foreground/[0.01]">
                <div className="flex items-center gap-1 text-[9px] font-mono font-black text-foreground/60 uppercase">
                  <Tag className="w-3 h-3 text-[#A8D0A6]" />
                  <span>PACKAGING: 1L / 5L / BULK</span>
                </div>
                <Link
                  href="/contact"
                  className="px-4 py-2 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-[10px] tracking-wider uppercase inline-flex items-center gap-1 transition-transform hover:scale-105 shadow-sm shrink-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>INQUIRE NOW</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. BULK ORDER & DISTRIBUTION CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6 font-mono">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-3xl font-black uppercase font-heading text-[#A8D0A6]">Order AquaXtract Bio-Inputs in Bulk</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold uppercase tracking-wider max-w-xl leading-relaxed">
              Inquire about commercial farm supply, institutional fertilizer distribution, or bulk tanker shipments.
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
