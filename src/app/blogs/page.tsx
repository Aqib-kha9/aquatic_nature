"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  FileText,
  Filter,
  Images,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { useCollection } from "@/lib/useContent";
import { blogCategories as fallbackCategories, blogPosts as fallbackPosts } from "@/lib/deep-seed/blogs";

interface BlogDoc {
  id: string;
  mongoId?: string;
  kind?: string;
  categories?: string[];
  slug?: string;
  title?: string;
  category?: string;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  attachmentUrl?: string;
  author?: string;
  publishedDate?: string;
  readTime?: string;
  featured?: boolean;
  order?: number;
  active?: boolean;
}

const BLOG_FALLBACK_DOCS: BlogDoc[] = [
  {
    id: "blog-directory",
    kind: "blogDirectory",
    categories: fallbackCategories,
    order: 0,
    active: true,
  },
  ...fallbackPosts.map((p, i) => ({
    ...p,
    kind: "blogPost",
    order: i + 1,
    active: true,
  })),
];

function formatDate(dateStr?: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function BlogsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get("category") ?? "All";

  const [allBlogDocs] = useCollection<BlogDoc>("blogs", undefined, BLOG_FALLBACK_DOCS);
  const [activeCategory, setActiveCategory] = useState<string>(queryCategory);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setActiveCategory(queryCategory || "All");
  }, [queryCategory]);

  const directoryDoc = useMemo(
    () => allBlogDocs.find((d) => d.kind === "blogDirectory"),
    [allBlogDocs]
  );

  const posts = useMemo(
    () =>
      allBlogDocs
        .filter((d) => d.kind !== "blogDirectory" && Boolean(d.title))
        .map((d) => ({
          ...d,
          slug: d.slug || String(d.id),
          title: d.title ?? "",
          category: (d.category ?? "").trim(),
          excerpt: d.excerpt ?? "",
          content: d.content ?? "",
          coverImage: d.coverImage || "/images/project_placeholder.svg",
          author: d.author ?? "AQUATIC Nature Editorial",
          publishedDate: d.publishedDate ?? "",
          readTime: d.readTime ?? "4 min read",
        })),
    [allBlogDocs]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const c of directoryDoc?.categories ?? []) {
      const clean = c.trim();
      if (clean && clean.toLowerCase() !== "all") set.add(clean);
    }
    for (const post of posts) {
      if (post.category && post.category.toLowerCase() !== "all") {
        set.add(post.category);
      }
    }
    return ["All", ...Array.from(set)];
  }, [directoryDoc, posts]);

  const effectiveCategory = useMemo(() => {
    if (activeCategory === "All") return "All";
    const matched = categories.find(
      (c) => c.toLowerCase() === activeCategory.trim().toLowerCase()
    );
    return matched ?? "All";
  }, [activeCategory, categories]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        effectiveCategory === "All" ||
        post.category.toLowerCase() === effectiveCategory.toLowerCase();
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      );
    });
  }, [posts, effectiveCategory, searchQuery]);

  const featuredPost = useMemo(() => {
    if (effectiveCategory !== "All" || searchQuery.trim()) return null;
    return filteredPosts.find((p) => p.featured) ?? filteredPosts[0] ?? null;
  }, [filteredPosts, effectiveCategory, searchQuery]);

  const gridPosts = useMemo(() => {
    if (!featuredPost) return filteredPosts;
    return filteredPosts.filter((p) => p.id !== featuredPost.id);
  }, [filteredPosts, featuredPost]);

  const handleSelectCategory = (cat: string) => {
    setActiveCategory(cat);
    if (cat === "All") {
      router.replace("/blogs", { scroll: false });
    } else {
      router.replace(`/blogs?category=${encodeURIComponent(cat)}`, { scroll: false });
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-28 pb-16 sm:pb-24 overflow-hidden">
      {/* ── 1. HEADER & GALLERY QUICK LINK ── */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-foreground/10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary/15 border border-brand-primary/35">
              <Sparkles className="w-3.5 h-3.5 text-brand-text dark:text-brand-primary" />
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-brand-text dark:text-brand-primary">
                Knowledge, News &amp; Publications
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.08]">
              AQUATIC Nature{" "}
              <span className="italic font-light text-brand-secondary">Blogs &amp; Insights.</span>
            </h1>
            <p className="text-sm sm:text-base text-foreground/65 font-medium leading-relaxed">
              Field updates, news &amp; events, internal publications, and research papers from across our 49+ operational districts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-foreground/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, papers..."
                className="h-11 w-full sm:w-64 rounded-full border border-foreground/15 bg-card pl-10 pr-4 text-xs font-medium text-foreground placeholder:text-foreground/45 focus:outline-none focus:border-brand-primary"
              />
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-foreground/15 bg-card hover:border-brand-primary hover:bg-brand-primary/10 text-xs font-black uppercase tracking-wider transition-all shrink-0"
            >
              <Images className="w-4 h-4 text-brand-primary" />
              <span>Media Gallery</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-70" />
            </Link>
          </div>
        </div>

        {/* ── 2. DYNAMIC ADMIN-MANAGED CATEGORY FILTERS ── */}
        <div className="pt-6 flex flex-wrap items-center gap-2 sm:gap-2.5 font-mono">
          <div className="hidden sm:flex items-center gap-2 mr-1.5 text-foreground/50">
            <Filter className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Category:</span>
          </div>

          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelectCategory(cat)}
              className={`px-4 sm:px-5 py-2 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-all shrink-0 ${
                effectiveCategory === cat
                  ? "bg-brand-primary text-brand-on-primary shadow-md border border-transparent"
                  : "bg-card border border-foreground/12 text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── 3. FEATURED ARTICLE SPOTLIGHT ── */}
      {featuredPost && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <Link
            href={`/blogs/${encodeURIComponent(featuredPost.slug)}`}
            className="group grid grid-cols-1 lg:grid-cols-12 rounded-[22px] overflow-hidden border border-foreground/12 bg-card hover:border-brand-primary/70 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-foreground/5 overflow-hidden">
              {featuredPost.coverImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20">
                  <BookOpen className="w-12 h-12 text-foreground/25" />
                </div>
              )}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-brand-dark/85 text-brand-primary font-mono text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                  Featured
                </span>
                {featuredPost.category && (
                  <span className="px-3 py-1 rounded-full bg-brand-primary text-brand-on-primary font-mono text-[10px] font-black uppercase tracking-widest">
                    {featuredPost.category}
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono font-semibold text-foreground/55">
                  {featuredPost.publishedDate && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                      {formatDate(featuredPost.publishedDate)}
                    </span>
                  )}
                  {featuredPost.readTime && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-secondary" />
                      {featuredPost.readTime}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-foreground leading-tight group-hover:text-brand-text dark:group-hover:text-brand-primary transition-colors">
                  {featuredPost.title}
                </h2>

                <p className="text-sm text-foreground/70 leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-foreground/10">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-foreground/70">
                  <User className="w-3.5 h-3.5 text-brand-primary" />
                  <span>{featuredPost.author}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-black uppercase tracking-wider text-brand-text dark:text-brand-primary group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* ── 4. BLOG POSTS GRID ── */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {filteredPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center rounded-[20px] border border-dashed border-foreground/15 bg-card/50">
            <BookOpen className="w-12 h-12 text-foreground/25 mb-4" />
            <h3 className="text-lg font-black text-foreground">
              No posts found{effectiveCategory !== "All" ? ` in "${effectiveCategory}"` : ""}
            </h3>
            <p className="text-xs text-foreground/60 max-w-md mt-1.5">
              Articles and publications added from the admin panel will appear here automatically.
            </p>
            {effectiveCategory !== "All" && (
              <button
                type="button"
                onClick={() => handleSelectCategory("All")}
                className="mt-5 px-5 py-2.5 rounded-full bg-brand-primary text-brand-on-primary text-xs font-black uppercase tracking-wider"
              >
                Show All Posts
              </button>
            )}
          </div>
        ) : gridPosts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {gridPosts.map((post) => (
                <motion.div
                  layout
                  key={post.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-[18px] border border-foreground/12 bg-card overflow-hidden flex flex-col justify-between shadow-sm hover:border-brand-primary/70 hover:shadow-lg transition-all"
                >
                  <div>
                    <Link
                      href={`/blogs/${encodeURIComponent(post.slug)}`}
                      className="block relative aspect-[16/10] bg-foreground/5 overflow-hidden border-b border-foreground/10"
                    >
                      {post.coverImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-primary/15 to-brand-secondary/15">
                          <BookOpen className="w-10 h-10 text-foreground/25" />
                        </div>
                      )}
                      {post.category && (
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-brand-primary text-brand-on-primary font-mono text-[10px] font-black uppercase tracking-wider shadow-sm">
                          {post.category}
                        </span>
                      )}
                    </Link>

                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-foreground/55">
                        {post.publishedDate && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-brand-primary" />
                            {formatDate(post.publishedDate)}
                          </span>
                        )}
                        {post.readTime && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-brand-secondary" />
                            {post.readTime}
                          </span>
                        )}
                      </div>

                      <Link href={`/blogs/${encodeURIComponent(post.slug)}`}>
                        <h3 className="text-lg font-black text-foreground leading-snug line-clamp-2 group-hover:text-brand-text dark:group-hover:text-brand-primary transition-colors">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-foreground/65 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-foreground/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-foreground/60 truncate">
                      {post.author}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      {post.attachmentUrl && (
                        <a
                          href={post.attachmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[10px] font-mono font-black uppercase tracking-wider text-foreground/65 hover:text-foreground"
                          title="Open attached document"
                        >
                          <FileText className="w-3.5 h-3.5 text-brand-secondary" />
                          PDF
                        </a>
                      )}
                      <Link
                        href={`/blogs/${encodeURIComponent(post.slug)}`}
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-black uppercase tracking-wider text-brand-text dark:text-brand-primary hover:underline"
                      >
                        Read <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </section>
    </main>
  );
}

export default function BlogsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background text-foreground pt-28 pb-20 max-w-[1400px] mx-auto px-6">
          <div className="h-10 w-64 rounded-full bg-foreground/10 animate-pulse mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 rounded-[18px] border border-foreground/10 bg-card animate-pulse"
              />
            ))}
          </div>
        </main>
      }
    >
      <BlogsPageContent />
    </Suspense>
  );
}
