"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Download,
  FileText,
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
    month: "long",
    year: "numeric",
  });
}

export default function BlogDetailPage() {
  const params = useParams<{ slug: string }>();
  const slugParam = decodeURIComponent(String(params?.slug ?? ""));

  const [allBlogDocs] = useCollection<BlogDoc>("blogs", undefined, BLOG_FALLBACK_DOCS);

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

  const post = useMemo(
    () =>
      posts.find(
        (p) =>
          p.slug === slugParam ||
          String(p.id) === slugParam ||
          String(p.mongoId ?? "") === slugParam
      ),
    [posts, slugParam]
  );

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    const sameCategory = posts.filter(
      (p) =>
        p.id !== post.id &&
        p.category.toLowerCase() === post.category.toLowerCase()
    );
    const others = posts.filter(
      (p) =>
        p.id !== post.id &&
        p.category.toLowerCase() !== post.category.toLowerCase()
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [posts, post]);

  if (!post) {
    return (
      <main className="min-h-screen bg-background text-foreground font-heading pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6 text-center py-20 rounded-[22px] border border-dashed border-foreground/15 bg-card">
          <BookOpen className="w-12 h-12 text-foreground/25 mx-auto mb-4" />
          <h1 className="text-2xl font-black text-foreground">Article not found</h1>
          <p className="text-sm text-foreground/60 mt-2">
            This post may have been moved or unpublished.
          </p>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-brand-primary text-brand-on-primary text-xs font-black uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-28 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-foreground/10">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase tracking-wider text-foreground/65 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-brand-primary" />
            Back to Blogs
          </Link>

          {post.category && (
            <Link
              href={`/blogs?category=${encodeURIComponent(post.category)}`}
              className="px-3.5 py-1 rounded-full bg-brand-primary text-brand-on-primary font-mono text-[10px] font-black uppercase tracking-widest"
            >
              {post.category}
            </Link>
          )}
        </div>

        {/* Title & Metadata */}
        <header className="py-8 space-y-5">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.12]">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base sm:text-lg text-foreground/70 font-medium leading-relaxed">
              {post.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono font-semibold text-foreground/60">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-brand-primary" />
              {post.author}
            </span>
            {post.publishedDate && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand-primary" />
                {formatDate(post.publishedDate)}
              </span>
            )}
            {post.readTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-secondary" />
                {post.readTime}
              </span>
            )}
          </div>
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="relative aspect-[16/9] rounded-[20px] overflow-hidden border border-foreground/12 bg-card mb-10 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Attachment / Publication Download */}
        {post.attachmentUrl && (
          <div className="mb-10 rounded-[16px] border border-brand-secondary/35 bg-brand-secondary/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-secondary/20 text-[#2c6fa8] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-black text-foreground">
                  Full Publication / Document Attached
                </p>
                <p className="text-xs text-foreground/60">
                  Open or download the complete reference file for this entry.
                </p>
              </div>
            </div>
            <a
              href={post.attachmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-dark text-white text-xs font-black uppercase tracking-wider hover:bg-black transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-brand-primary" />
              Open Document
            </a>
          </div>
        )}

        {/* Article Body */}
        <div className="space-y-6 text-base sm:text-[17px] text-foreground/85 leading-[1.8] font-normal">
          {paragraphs.length > 0 ? (
            paragraphs.map((para, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {para}
              </p>
            ))
          ) : (
            <p className="text-foreground/60 italic">No full body content added yet.</p>
          )}
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-foreground/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black text-foreground">
              More from AQUATIC Nature Blogs
            </h2>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-black uppercase tracking-wider text-brand-text dark:text-brand-primary hover:underline"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blogs/${encodeURIComponent(rel.slug)}`}
                className="group rounded-[16px] border border-foreground/12 bg-card p-5 hover:border-brand-primary transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  {rel.category && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-primary/20 text-brand-text dark:text-brand-primary font-mono text-[10px] font-black uppercase tracking-wider">
                      {rel.category}
                    </span>
                  )}
                  <h3 className="text-base font-black text-foreground line-clamp-2 group-hover:text-brand-text dark:group-hover:text-brand-primary transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-foreground/60 line-clamp-2">{rel.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-black uppercase tracking-wider text-brand-text dark:text-brand-primary">
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
