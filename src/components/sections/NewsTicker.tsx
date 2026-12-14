"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { useCollection } from "@/lib/useContent";
import { blogPosts as fallbackPosts } from "@/lib/deep-seed/blogs";

interface BlogTickerDoc {
  id: string;
  kind?: string;
  slug?: string;
  title?: string;
  category?: string;
}

const tickerFallback: BlogTickerDoc[] = fallbackPosts.map((p) => ({
  id: p.id,
  kind: "blogPost",
  slug: p.slug,
  title: p.title,
  category: p.category,
}));

export default function NewsTicker() {
  const [blogDocs] = useCollection<BlogTickerDoc>("blogs", undefined, tickerFallback);

  const newsEvents = useMemo(() => {
    const posts = blogDocs.filter((d) => d.kind !== "blogDirectory" && Boolean(d.title));
    const filtered = posts.filter(
      (d) => (d.category ?? "").trim().toLowerCase() === "news and event"
    );
    return filtered.length > 0 ? filtered : posts.slice(0, 4);
  }, [blogDocs]);

  if (newsEvents.length === 0) return null;

  // Duplicate twice for seamless continuous loop
  const trackItems = [...newsEvents, ...newsEvents, ...newsEvents, ...newsEvents];

  return (
    <section
      aria-label="Latest News and Events"
      className="bg-background px-3 sm:px-4 lg:px-2 pb-4 max-w-[1400px] mx-auto w-full"
    >
      <div className="relative rounded-[14px] border border-brand-primary/25 bg-brand-primary/[0.06] overflow-hidden flex items-stretch shadow-xs">
        {/* Fixed Left Label */}
        <Link
          href={`/blogs?category=${encodeURIComponent("News and Event")}`}
          className="shrink-0 bg-brand-primary text-brand-on-primary px-3.5 sm:px-5 py-2.5 flex items-center gap-2 font-mono font-black text-[10px] sm:text-xs uppercase tracking-widest z-10 hover:bg-brand-hover transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
          </span>
          <Megaphone className="w-3.5 h-3.5 hidden sm:block" />
          <span>News &amp; Events</span>
        </Link>

        {/* Continuous Marquee Track (pauses on hover so links are easy to click) */}
        <div className="flex-1 overflow-hidden flex items-center py-2.5">
          <div className="flex items-center w-max animate-news-marquee">
            {trackItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center gap-3 px-5 sm:px-7 whitespace-nowrap border-r border-foreground/10 last:border-r-0"
              >
                <span className="px-2 py-0.5 rounded-full bg-brand-primary/15 text-brand-text dark:text-brand-primary font-mono font-black text-[9px] uppercase tracking-wider">
                  New Event *
                </span>
                <span className="text-xs sm:text-sm font-bold text-foreground tracking-tight">
                  {item.title}
                </span>
                <Link
                  href={`/blogs/${encodeURIComponent(item.slug || item.id)}`}
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-black uppercase tracking-wider text-brand-text dark:text-brand-primary hover:underline"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
