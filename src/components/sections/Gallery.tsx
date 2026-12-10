"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface GalleryItem {
  id: string | number;
  title: string;
  category: string;
  type: "image" | "video";
  img: string;
  span: string;
}

interface GalleryDoc {
  id?: string | number;
  kind?: string;
  galleryId?: number;
  type?: "image" | "video";
  title?: string;
  category?: string;
  img?: string;
  src?: string;
  span?: string;
  featuredHome?: boolean;
}

export default function Gallery() {
  const [galleryDocs] = useCollection<GalleryDoc>("galleryItems", undefined, []);

  const mediaDocs = galleryDocs.filter(
    (d) => d.kind !== "galleryDirectory" && Boolean(d.img || d.src)
  );
  const featuredDocs = mediaDocs.filter((d) => d.featuredHome);
  const displayDocs = (featuredDocs.length > 0 ? featuredDocs : mediaDocs).slice(0, 6);

  const galleryItems: GalleryItem[] = displayDocs.map((d, i) => ({
    id: d.galleryId ?? d.id ?? i,
    title: d.title ?? "",
    category: d.category ?? "",
    type: d.type === "video" ? "video" : "image",
    img: d.img ?? d.src ?? "",
    span: d.span ?? (i === 1 || i === 4 ? "lg:col-span-2 lg:row-span-1" : "lg:col-span-1 lg:row-span-1"),
  }));

  return (
    <section id="gallery" className="relative w-full py-20 lg:py-28 bg-background overflow-hidden border-t border-foreground/5 font-heading">
      <div className="container mx-auto px-2 max-w-[1400px]">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="flex flex-col items-start space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">MEDIA & GALLERY</span>
            </div>
            <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-none">
               Field Activities <span className="text-brand-secondary italic font-light">& Impact Gallery</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden lg:flex flex-col items-end mr-4">
                <span className="text-xs font-mono font-bold uppercase text-foreground/60 tracking-wider">Events • Trainings • Photos</span>
                <span className="text-[10px] text-foreground/50 font-medium">49+ Districts Media</span>
             </div>
             <Link href="/gallery">
               <Button variant="outline" className="rounded-full px-7 h-11 text-xs font-black uppercase tracking-wider border-foreground/15 text-foreground hover:bg-brand-primary hover:text-brand-on-primary hover:border-brand-primary transition-all">
                  View Full Gallery <ArrowRight className="ml-2 h-3.5 w-3.5" />
               </Button>
             </Link>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        {galleryItems.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] lg:auto-rows-[220px] gap-4 lg:gap-5">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`${item.span} group relative cursor-pointer rounded-[15px] overflow-hidden bg-card border border-foreground/10 shadow-md hover:shadow-2xl transition-all duration-500`}
              >
                {item.type === "video" ? (
                  <video
                    src={item.img}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-700"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-8">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-brand-primary group-hover:border-brand-primary transition-all duration-500">
                    <ArrowRight className="w-4 h-4 text-white group-hover:text-brand-on-primary -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                  </div>
                </div>

                <div className="absolute left-5 right-5 sm:left-8 sm:right-8 bottom-5 sm:bottom-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-secondary"></span>
                    </span>
                    <span className="font-mono font-bold text-brand-secondary text-[10px] uppercase tracking-widest">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-black tracking-tight leading-tight text-lg lg:text-2xl">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-foreground/50 border border-dashed border-foreground/15 rounded-[15px]">
            <Camera className="w-10 h-10 mb-3 opacity-25" />
            <p className="text-xs sm:text-sm font-bold text-foreground/65">
              Gallery is currently empty. Media uploaded from the admin panel will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
