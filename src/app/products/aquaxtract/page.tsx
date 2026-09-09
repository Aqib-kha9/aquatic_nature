"use client";

import { AQUAXTRACT_PRODUCTS as AQUAXTRACT_PRODUCTS_FALLBACK, type ProductItem } from "@/data/products";
import { brandHeroes, type BrandHeroContent } from "@/lib/deep-seed/brands";
import { useCollection } from "@/lib/useContent";
import { CheckCircle2, ArrowLeft, ArrowRight, ShieldCheck, Tag, ShoppingBag, Package } from "lucide-react";
import Link from "next/link";

interface BrandHeroDoc extends BrandHeroContent {
  slug: string;
  order: number;
  active: boolean;
}

export default function AquaXtractPage() {
  const [AQUAXTRACT_PRODUCTS] = useCollection<ProductItem>("products", { brand: "aquaxtract" }, AQUAXTRACT_PRODUCTS_FALLBACK);
  const [heroDocs] = useCollection<BrandHeroDoc>("brands", { kind: "hero", slug: "aquaxtract" }, []);
  const hero = heroDocs[0] ?? brandHeroes.find((h) => h.id === "aquaxtract")!;
  const brandValues = hero.values;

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
              {hero.eyebrow}
            </div>

            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
              {hero.title}
            </h1>

            <h2 className="font-heading font-black text-xl sm:text-3xl md:text-4xl text-[#A8D0A6] tracking-tight leading-tight">
              {hero.tagline}
            </h2>

            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider pt-1 leading-normal">
              {hero.sub}
            </p>

            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
              {hero.desc}
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CLEAN IMAGE CONTAINER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end -mt-4 lg:-mt-12 xl:-mt-16 relative z-10">
            <div className="w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[480px]">
              <img
                src={hero.logo}
                alt={hero.logoAlt}
                className="w-full h-auto object-contain"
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
          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#87CEFA] uppercase">{hero.catalogEyebrow}</span>
          <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground">
            {hero.catalogHeading}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 font-mono">
          {AQUAXTRACT_PRODUCTS.map((item, idx) => (
            <div key={item.id} className="group rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] transition-all duration-300 shadow-sm overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative w-full aspect-[2.2/1] overflow-hidden bg-foreground/5 border-b border-foreground/10">
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-110 group-hover:opacity-50 transition-all duration-500">
                    <Package className="w-12 h-12 text-foreground/50" />
                  </div>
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
                    <h3 className="text-lg sm:text-xl font-black font-heading text-foreground tracking-tight group-hover:text-[#87CEFA] transition-colors">{item.name}</h3>
                    <span className="text-[11px] font-mono font-bold text-[#A8D0A6] block uppercase pt-0.5">{item.tagline}</span>
                  </div>
                  <p className="text-[11px] font-mono text-foreground/75 tracking-wide leading-relaxed font-medium line-clamp-2">{item.description}</p>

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
                <a
                  href={`https://wa.me/917554322241?text=${encodeURIComponent(`Hello AQUATIC NATURE,\n\nI would like to inquire about the following product:\n\n*Product:* ${item.name}\n*Brand:* ${item.brand.toUpperCase()}\n*Category:* ${item.category}\n\nPlease share more details regarding pricing and availability.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-[10px] tracking-wider uppercase inline-flex items-center gap-1 transition-transform hover:scale-105 shadow-sm shrink-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>INQUIRE NOW</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. BULK ORDER & DISTRIBUTION CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6 font-mono">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-3xl font-black font-heading text-[#A8D0A6]">Order AquaXtract Bio-Inputs in Bulk</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold tracking-wider max-w-xl leading-relaxed">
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
