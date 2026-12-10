"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Filter, PlayCircle } from "lucide-react";
import { useCollection } from "@/lib/useContent";

interface GalleryDoc {
  id: string | number;
  kind?: string;
  categories?: string[];
  galleryId?: number;
  type?: "image" | "video";
  title?: string;
  category?: string;
  src?: string;
  img?: string;
  description?: string;
}

export default function GalleryPage() {
  const [allGalleryDocs] = useCollection<GalleryDoc>("galleryItems", undefined, []);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedMedia, setSelectedMedia] = useState<GalleryDoc | null>(null);

  const directoryDoc = useMemo(
    () => allGalleryDocs.find((d) => d.kind === "galleryDirectory"),
    [allGalleryDocs]
  );

  const mediaItems = useMemo(
    () =>
      allGalleryDocs
        .filter((d) => d.kind !== "galleryDirectory" && Boolean(d.src || d.img))
        .map((d) => ({
          ...d,
          src: d.src ?? d.img ?? "",
          type: (d.type === "video" ? "video" : "image") as "image" | "video",
          title: d.title ?? "",
          category: d.category ?? "",
          description: d.description ?? "",
        })),
    [allGalleryDocs]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const c of directoryDoc?.categories ?? []) {
      const clean = c.trim();
      if (clean && clean.toLowerCase() !== "all") set.add(clean);
    }
    for (const item of mediaItems) {
      const clean = item.category.trim();
      if (clean && clean.toLowerCase() !== "all") set.add(clean);
    }
    const list = Array.from(set);
    return list.length > 0 ? ["All", ...list] : [];
  }, [directoryDoc, mediaItems]);

  const effectiveFilter =
    activeFilter === "All" || categories.includes(activeFilter) ? activeFilter : "All";

  const filteredItems = useMemo(() => {
    if (effectiveFilter === "All") return mediaItems;
    return mediaItems.filter((item) => item.category.trim() === effectiveFilter);
  }, [mediaItems, effectiveFilter]);

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden">

      {/* ── 1. DYNAMIC FILTER TABS ── */}
      {categories.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-6 border-t border-foreground/10">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono pb-2">
            <div className="hidden sm:flex items-center gap-2 mr-2 text-foreground/50">
              <Filter className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Filter:</span>
            </div>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all shrink-0 ${
                  effectiveFilter === category
                    ? "bg-brand-primary text-brand-on-primary shadow-md border-transparent"
                    : "bg-background border border-foreground/10 text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── 2. MASONRY/GRID GALLERY ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 min-h-[50vh] py-6 font-mono">
        {filteredItems.length > 0 ? (
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-2 sm:gap-6">
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  onClick={() => setSelectedMedia(item)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  className="group relative rounded-[15px] overflow-hidden bg-background border border-foreground/10 aspect-[4/3] shadow-sm cursor-pointer"
                >
                  {/* Media Renderer */}
                  {item.type === "video" ? (
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    >
                      <source src={item.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  {/* Top-Right Media Type Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20">
                      {item.type === "video" ? (
                        <PlayCircle className="w-4 h-4 text-white" />
                      ) : (
                        <Camera className="w-4 h-4 text-white" />
                      )}
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {item.category && (
                        <span className="inline-block px-3 py-1 mb-3 rounded-full bg-brand-primary/20 text-brand-primary font-mono font-black text-[9px] uppercase tracking-widest backdrop-blur-sm border border-brand-primary/30">
                          {item.category}
                        </span>
                      )}

                      <h3 className="font-heading font-black text-xl text-white mb-2 leading-tight uppercase">
                        {item.title}
                      </h3>

                      <p className="text-xs font-mono text-white/80 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-foreground/50 border border-dashed border-foreground/15 rounded-[15px]">
            <Camera className="w-12 h-12 mb-4 opacity-25" />
            <p className="text-sm font-bold text-foreground/70">
              {categories.length === 0
                ? "No photos or videos have been added to the gallery yet."
                : "No media found for this filter."}
            </p>
          </div>
        )}
      </section>

      {/* ── 3. FULL VIEW MODAL (LIGHTBOX) ── */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMedia(null);
              }}
              className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Media Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[85vh] rounded-[20px] overflow-hidden bg-black flex items-center justify-center shadow-2xl border border-white/10"
            >
              {selectedMedia.type === "video" ? (
                <video
                  autoPlay
                  controls
                  className="w-full h-full max-h-[85vh] object-contain"
                >
                  <source src={selectedMedia.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.title || "Gallery media"}
                  className="w-full h-full max-h-[85vh] object-contain"
                />
              )}

              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 sm:p-8 pt-20 pointer-events-none">
                {selectedMedia.category && (
                  <span className="inline-block px-3 py-1 mb-2 rounded-full bg-brand-primary/20 text-brand-primary font-mono font-black text-[10px] uppercase tracking-widest backdrop-blur-sm border border-brand-primary/30">
                    {selectedMedia.category}
                  </span>
                )}
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-1 uppercase">
                  {selectedMedia.title}
                </h3>
                <p className="text-sm font-mono text-white/80 max-w-2xl">
                  {selectedMedia.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
