"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
    Plus,
    Trash2,
    RefreshCw,
    Upload,
    Loader2,
    X,
    BookOpen,
    FolderPlus,
    Pencil,
    Save,
    ExternalLink,
    FileText,
    Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

interface BlogDoc {
    id?: string;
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

function slugify(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export default function AdminBlogsPage() {
    const [docs, setDocs] = useState<BlogDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Category management state
    const [newCategoryName, setNewCategoryName] = useState("");
    const [savingCategory, setSavingCategory] = useState(false);
    const [activeCategory, setActiveCategory] = useState<string>("All");

    // Create/Edit post modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<BlogDoc | null>(null);
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [slugEditedManually, setSlugEditedManually] = useState(false);
    const [category, setCategory] = useState("");
    const [customCategory, setCustomCategory] = useState("");
    const [excerpt, setExcerpt] = useState("");
    const [content, setContent] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [attachmentUrl, setAttachmentUrl] = useState("");
    const [author, setAuthor] = useState("AQUATIC Nature Editorial");
    const [publishedDate, setPublishedDate] = useState("");
    const [readTime, setReadTime] = useState("4 min read");
    const [featured, setFeatured] = useState(false);
    const [order, setOrder] = useState("1");
    const [active, setActive] = useState(true);
    const [uploadingCover, setUploadingCover] = useState(false);
    const [uploadingAttachment, setUploadingAttachment] = useState(false);
    const [saving, setSaving] = useState(false);

    const coverInputRef = useRef<HTMLInputElement>(null);
    const attachmentInputRef = useRef<HTMLInputElement>(null);

    const load = useCallback(() => {
        setLoading(true);
        setError(null);
        fetch("/api/admin/blogs")
            .then(async (res) => {
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error(body?.error || "Failed to load blogs");
                }
                return res.json();
            })
            .then((body) => {
                setDocs(Array.isArray(body.data) ? body.data : []);
            })
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Failed to load blogs");
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const directoryDoc = useMemo(
        () => docs.find((d) => d.kind === "blogDirectory"),
        [docs]
    );

    const posts = useMemo(
        () => docs.filter((d) => d.kind !== "blogDirectory"),
        [docs]
    );

    const categories = useMemo(() => {
        const set = new Set<string>();
        for (const cat of directoryDoc?.categories ?? []) {
            const clean = cat.trim();
            if (clean && clean.toLowerCase() !== "all") set.add(clean);
        }
        for (const post of posts) {
            const clean = (post.category ?? "").trim();
            if (clean && clean.toLowerCase() !== "all") set.add(clean);
        }
        return Array.from(set);
    }, [directoryDoc, posts]);

    const filteredPosts = useMemo(() => {
        if (activeCategory === "All") return posts;
        return posts.filter((p) => (p.category ?? "").trim() === activeCategory);
    }, [posts, activeCategory]);

    const showNotice = (msg: string) => {
        setNotice(msg);
        setTimeout(() => setNotice(null), 3500);
    };

    const upsertDirectoryCategories = async (nextCategories: string[]) => {
        const cleaned = Array.from(
            new Set(
                nextCategories
                    .map((c) => c.trim())
                    .filter((c) => c.length > 0 && c.toLowerCase() !== "all")
            )
        );
        if (directoryDoc?.id) {
            const res = await fetch(`/api/admin/blogs/${directoryDoc.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    kind: "blogDirectory",
                    categories: cleaned,
                    order: 0,
                    active: true,
                }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Failed to update categories");
        } else {
            const res = await fetch("/api/admin/blogs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: "blog-directory",
                    kind: "blogDirectory",
                    categories: cleaned,
                    order: 0,
                    active: true,
                }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Failed to create categories directory");
        }
    };

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        const name = newCategoryName.trim();
        if (!name || name.toLowerCase() === "all") return;
        setSavingCategory(true);
        setError(null);
        try {
            await upsertDirectoryCategories([...categories, name]);
            setNewCategoryName("");
            setActiveCategory(name);
            load();
            showNotice(`Category "${name}" added — it is now live in the Navbar Blogs dropdown.`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to add category");
        } finally {
            setSavingCategory(false);
        }
    };

    const handleRemoveCategory = async (catName: string) => {
        const count = posts.filter((p) => (p.category ?? "").trim() === catName).length;
        if (count > 0) {
            setError(`Cannot remove "${catName}" while ${count} post(s) use it. Delete or reassign those posts first.`);
            return;
        }
        setSavingCategory(true);
        setError(null);
        try {
            await upsertDirectoryCategories(categories.filter((c) => c !== catName));
            if (activeCategory === catName) setActiveCategory("All");
            load();
            showNotice(`Category "${catName}" removed.`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to remove category");
        } finally {
            setSavingCategory(false);
        }
    };

    const openCreate = () => {
        setEditing(null);
        setTitle("");
        setSlug("");
        setSlugEditedManually(false);
        const defaultCat = activeCategory !== "All" ? activeCategory : (categories[0] ?? "");
        setCategory(defaultCat);
        setCustomCategory("");
        setExcerpt("");
        setContent("");
        setCoverImage("");
        setAttachmentUrl("");
        setAuthor("AQUATIC Nature Editorial");
        setPublishedDate(new Date().toISOString().slice(0, 10));
        setReadTime("4 min read");
        setFeatured(false);
        setOrder(String(posts.length + 1));
        setActive(true);
        setError(null);
        setModalOpen(true);
    };

    const openEdit = (doc: BlogDoc) => {
        setEditing(doc);
        setTitle(doc.title ?? "");
        setSlug(doc.slug ?? "");
        setSlugEditedManually(true);
        setCategory(doc.category ?? "");
        setCustomCategory("");
        setExcerpt(doc.excerpt ?? "");
        setContent(doc.content ?? "");
        setCoverImage(doc.coverImage ?? "");
        setAttachmentUrl(doc.attachmentUrl ?? "");
        setAuthor(doc.author ?? "AQUATIC Nature Editorial");
        setPublishedDate(doc.publishedDate ?? "");
        setReadTime(doc.readTime ?? "4 min read");
        setFeatured(Boolean(doc.featured));
        setOrder(String(doc.order ?? 1));
        setActive(doc.active !== false);
        setError(null);
        setModalOpen(true);
    };

    const uploadAsset = async (
        file: File,
        target: "cover" | "attachment"
    ) => {
        if (target === "cover") setUploadingCover(true);
        else setUploadingAttachment(true);
        setError(null);
        const fd = new FormData();
        fd.set("file", file);
        fd.set("folder", "blogs");
        try {
            const res = await fetch("/api/admin/media/upload", {
                method: "POST",
                body: fd,
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Upload failed");
            const payload =
                json?.data && typeof json.data === "object"
                    ? (json.data as Record<string, unknown>)
                    : (json as Record<string, unknown>);
            const uploadedUrl = String(payload?.secureUrl ?? payload?.url ?? "");
            if (!uploadedUrl) throw new Error("Upload returned no URL");
            if (target === "cover") setCoverImage(uploadedUrl);
            else setAttachmentUrl(uploadedUrl);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Upload failed");
        } finally {
            if (target === "cover") {
                setUploadingCover(false);
                if (coverInputRef.current) coverInputRef.current.value = "";
            } else {
                setUploadingAttachment(false);
                if (attachmentInputRef.current) attachmentInputRef.current.value = "";
            }
        }
    };

    const handleSavePost = async (e: React.FormEvent) => {
        e.preventDefault();
        const chosenCategory = (customCategory.trim() || category.trim());
        if (!chosenCategory) {
            setError("Please select or create a blog category.");
            return;
        }
        if (!title.trim()) {
            setError("Please enter a blog title.");
            return;
        }
        const finalSlug = slugify(slug.trim() || title.trim()) || `blog-${Date.now()}`;

        setSaving(true);
        setError(null);
        try {
            if (!categories.includes(chosenCategory)) {
                await upsertDirectoryCategories([...categories, chosenCategory]);
            }

            const payload: Record<string, unknown> = {
                kind: "blogPost",
                slug: finalSlug,
                title: title.trim(),
                category: chosenCategory,
                excerpt: excerpt.trim(),
                content: content.trim(),
                coverImage: coverImage.trim(),
                attachmentUrl: attachmentUrl.trim(),
                author: author.trim() || "AQUATIC Nature Editorial",
                publishedDate: publishedDate.trim() || new Date().toISOString().slice(0, 10),
                readTime: readTime.trim() || "4 min read",
                featured,
                order: Number(order) || 1,
                active,
            };

            if (!editing?.id) {
                payload.id = `blog-${Date.now()}`;
            }

            const url = editing?.id
                ? `/api/admin/blogs/${editing.id}`
                : "/api/admin/blogs";
            const method = editing?.id ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Failed to save blog post");

            setModalOpen(false);
            setActiveCategory(chosenCategory);
            load();
            showNotice(editing?.id ? "Blog post updated." : "Blog post published.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to save blog post");
        } finally {
            setSaving(false);
        }
    };

    const handleDeletePost = async (doc: BlogDoc) => {
        if (!doc.id) return;
        if (!window.confirm(`Delete "${doc.title || "this post"}"?`)) return;
        setError(null);
        try {
            const res = await fetch(`/api/admin/blogs/${doc.id}`, {
                method: "DELETE",
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Delete failed");
            load();
            showNotice("Blog post deleted.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Delete failed");
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-foreground">Blogs &amp; Categories</h1>
                    <p className="text-sm text-foreground/60 font-medium mt-1">
                        Create blog categories (synced automatically with the Navbar hover menu) and publish articles, publications &amp; research papers.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Link
                        href="/blogs"
                        target="_blank"
                        className="h-10 px-3.5 rounded-xl border border-foreground/10 inline-flex items-center gap-1.5 text-xs font-bold text-foreground/70 hover:text-foreground transition-colors"
                    >
                        <ExternalLink className="w-3.5 h-3.5" />
                        View Blogs
                    </Link>
                    <button
                        type="button"
                        onClick={load}
                        className="w-10 h-10 rounded-xl border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
                        aria-label="Refresh"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                    <Button
                        type="button"
                        onClick={openCreate}
                        className="h-10 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-xl text-xs font-black tracking-wide uppercase"
                    >
                        <Plus className="w-4 h-4 mr-1.5" /> New Blog Post
                    </Button>
                </div>
            </div>

            {notice && (
                <div className="rounded-xl border border-brand-primary/40 bg-brand-primary/10 px-4 py-3 text-sm font-bold text-brand-text">
                    {notice}
                </div>
            )}
            {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-bold text-red-600 dark:text-red-400">
                    {error}
                </div>
            )}

            {/* Category Manager Card */}
            <div className="rounded-2xl border border-foreground/10 bg-card p-5 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <FolderPlus className="w-4 h-4 text-brand-primary" />
                        <h2 className="text-sm font-black uppercase tracking-wider text-foreground">
                            Blog Categories ({categories.length})
                        </h2>
                    </div>

                    <form onSubmit={handleAddCategory} className="flex items-center gap-2">
                        <Input
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            placeholder="New category (e.g. Case Studies)…"
                            className="w-56 sm:w-64 h-9 bg-background text-xs"
                        />
                        <Button
                            type="submit"
                            size="sm"
                            disabled={savingCategory || !newCategoryName.trim()}
                            className="h-9 bg-brand-primary hover:bg-brand-hover text-brand-on-primary text-xs font-black uppercase"
                        >
                            {savingCategory ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5 mr-1" />}
                            Create Category
                        </Button>
                    </form>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-foreground/10">
                    <button
                        type="button"
                        onClick={() => setActiveCategory("All")}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                            activeCategory === "All"
                                ? "bg-brand-primary text-brand-on-primary shadow-sm"
                                : "bg-background border border-foreground/10 text-foreground/70 hover:text-foreground"
                        }`}
                    >
                        All ({posts.length})
                    </button>

                    {categories.map((cat) => {
                        const count = posts.filter((p) => (p.category ?? "").trim() === cat).length;
                        const isSelected = activeCategory === cat;
                        return (
                            <div
                                key={cat}
                                className={`inline-flex items-center rounded-full border text-xs font-black uppercase tracking-wider transition-all ${
                                    isSelected
                                        ? "bg-brand-primary border-brand-primary text-brand-on-primary shadow-sm"
                                        : "bg-background border-foreground/10 text-foreground/75"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className="px-3.5 py-1.5"
                                >
                                    {cat} ({count})
                                </button>
                                {count === 0 && (
                                    <button
                                        type="button"
                                        onClick={() => void handleRemoveCategory(cat)}
                                        className="pr-2.5 text-current/60 hover:text-red-600 transition-colors"
                                        title={`Remove category "${cat}"`}
                                        aria-label={`Remove category ${cat}`}
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Posts List */}
            {loading ? (
                <div className="rounded-2xl border border-foreground/10 bg-card p-12 text-center">
                    <Loader2 className="w-6 h-6 animate-spin text-foreground/40 mx-auto mb-2" />
                    <p className="text-xs font-bold text-foreground/50">Loading blog posts…</p>
                </div>
            ) : filteredPosts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-foreground/15 bg-card p-12 text-center space-y-3">
                    <BookOpen className="w-10 h-10 text-foreground/25 mx-auto" />
                    <p className="text-sm font-bold text-foreground/70">
                        {activeCategory === "All"
                            ? "No blog posts yet."
                            : `No posts in "${activeCategory}" yet.`}
                    </p>
                    <Button
                        type="button"
                        onClick={openCreate}
                        className="bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-xl text-xs font-black uppercase"
                    >
                        <Plus className="w-4 h-4 mr-1.5" /> New Blog Post
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredPosts.map((post) => (
                        <div
                            key={post.id}
                            className="rounded-2xl border border-foreground/10 bg-card overflow-hidden flex flex-col justify-between shadow-sm"
                        >
                            <div>
                                <div className="relative aspect-[16/9] bg-background border-b border-foreground/10">
                                    {post.coverImage ? (
                                        /* eslint-disable-next-line @next/next/no-img-element */
                                        <img
                                            src={post.coverImage}
                                            alt={post.title || "Blog cover"}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-foreground/5">
                                            <BookOpen className="w-8 h-8 text-foreground/20" />
                                        </div>
                                    )}
                                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                        <Badge className="bg-brand-primary text-brand-on-primary text-[10px] font-black uppercase">
                                            {post.category || "Uncategorized"}
                                        </Badge>
                                        {post.featured && (
                                            <Badge className="bg-brand-dark text-brand-primary text-[10px] font-black uppercase">
                                                <Star className="w-2.5 h-2.5 mr-1 fill-current" /> Featured
                                            </Badge>
                                        )}
                                    </div>
                                </div>

                                <div className="p-4 space-y-2">
                                    <div className="flex items-center justify-between text-[11px] font-mono text-foreground/50">
                                        <span>{post.publishedDate || "—"}</span>
                                        <span>{post.readTime || ""}</span>
                                    </div>
                                    <h3 className="text-sm font-black text-foreground line-clamp-2">
                                        {post.title || "Untitled"}
                                    </h3>
                                    {post.excerpt && (
                                        <p className="text-xs text-foreground/60 line-clamp-2">
                                            {post.excerpt}
                                        </p>
                                    )}
                                    {post.attachmentUrl && (
                                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#2c6fa8] dark:text-brand-secondary">
                                            <FileText className="w-3 h-3" /> Attachment linked
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="px-4 py-3 border-t border-foreground/10 flex items-center justify-between">
                                <span className="text-[11px] font-mono text-foreground/45">
                                    Order #{post.order ?? 1} · {post.active === false ? "Hidden" : "Visible"}
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => openEdit(post)}
                                        className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/20"
                                        aria-label="Edit post"
                                    >
                                        <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => void handleDeletePost(post)}
                                        className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-red-500 hover:border-red-500/30"
                                        aria-label="Delete post"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create / Edit Blog Post Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="w-full max-w-2xl rounded-2xl border border-foreground/15 bg-card p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-black text-foreground">
                                {editing ? "Edit Blog Post" : "Create Blog Post"}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-foreground"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSavePost} className="space-y-4">
                            {/* Category Picker + Inline New Category */}
                            <div className="space-y-2 rounded-xl border border-foreground/10 bg-background/40 p-3.5">
                                <label className="block text-xs font-bold text-foreground/80">
                                    Blog Category
                                </label>
                                {categories.length > 0 && (
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-medium focus:outline-none focus:border-brand-primary"
                                    >
                                        <option value="">Choose existing category…</option>
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>
                                                {cat}
                                            </option>
                                        ))}
                                    </select>
                                )}
                                <Input
                                    value={customCategory}
                                    onChange={(e) => setCustomCategory(e.target.value)}
                                    placeholder="…or type a new category name to create it now"
                                    className="bg-background text-xs"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-foreground/80">Title</label>
                                    <Input
                                        value={title}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setTitle(val);
                                            if (!slugEditedManually) setSlug(slugify(val));
                                        }}
                                        placeholder="Article or paper headline…"
                                        className="bg-background/60 text-xs"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-foreground/80">URL Slug</label>
                                    <Input
                                        value={slug}
                                        onChange={(e) => {
                                            setSlugEditedManually(true);
                                            setSlug(e.target.value);
                                        }}
                                        placeholder="auto-generated-from-title"
                                        className="bg-background/60 text-xs font-mono"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-foreground/80">Short Excerpt</label>
                                <Textarea
                                    value={excerpt}
                                    onChange={(e) => setExcerpt(e.target.value)}
                                    rows={2}
                                    placeholder="1-2 sentence summary shown on blog cards…"
                                    className="bg-background/60 text-xs"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-foreground/80">Full Content</label>
                                <Textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    rows={6}
                                    placeholder="Write full article body (separate paragraphs with blank lines)…"
                                    className="bg-background/60 text-xs"
                                />
                            </div>

                            {/* Cover Image */}
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-foreground/80">
                                    Cover Image
                                </label>
                                {coverImage && (
                                    <div className="relative overflow-hidden rounded-xl border border-foreground/10">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={coverImage} alt="Preview" className="w-full max-h-44 object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => setCoverImage("")}
                                            className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 text-white flex items-center justify-center hover:bg-red-600"
                                            aria-label="Remove cover image"
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                )}
                                <div className="flex items-center gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => coverInputRef.current?.click()}
                                        disabled={uploadingCover}
                                    >
                                        {uploadingCover ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" /> : <Upload className="w-3.5 h-3.5 mr-1.5" />}
                                        {uploadingCover ? "Uploading…" : "Upload Cover Image"}
                                    </Button>
                                    <input
                                        ref={coverInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            const f = e.target.files?.[0];
                                            if (f) void uploadAsset(f, "cover");
                                        }}
                                    />
                                </div>
                                <Input
                                    value={coverImage}
                                    onChange={(e) => setCoverImage(e.target.value)}
                                    placeholder="…or paste cover image URL"
                                    className="bg-background/60 text-xs"
                                />
                            </div>

                            {/* Optional Document / PDF Attachment */}
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-foreground/80">
                                    Attachment / PDF URL (Optional — for Research Papers &amp; Publications)
                                </label>
                                <div className="flex items-center gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => attachmentInputRef.current?.click()}
                                        disabled={uploadingAttachment}
                                    >
                                        {uploadingAttachment ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" /> : <Upload className="w-3.5 h-3.5 mr-1.5" />}
                                        {uploadingAttachment ? "Uploading…" : "Upload Document / PDF"}
                                    </Button>
                                    <input
                                        ref={attachmentInputRef}
                                        type="file"
                                        accept=".pdf,application/pdf,image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            const f = e.target.files?.[0];
                                            if (f) void uploadAsset(f, "attachment");
                                        }}
                                    />
                                    {attachmentUrl && (
                                        <button
                                            type="button"
                                            onClick={() => setAttachmentUrl("")}
                                            className="text-xs font-bold text-red-500 hover:underline"
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                                <Input
                                    value={attachmentUrl}
                                    onChange={(e) => setAttachmentUrl(e.target.value)}
                                    placeholder="…or paste PDF / external document link"
                                    className="bg-background/60 text-xs"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-foreground/80">Author</label>
                                    <Input
                                        value={author}
                                        onChange={(e) => setAuthor(e.target.value)}
                                        className="bg-background/60 text-xs"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-foreground/80">Published Date</label>
                                    <Input
                                        type="date"
                                        value={publishedDate}
                                        onChange={(e) => setPublishedDate(e.target.value)}
                                        className="bg-background/60 text-xs"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-foreground/80">Read Time</label>
                                    <Input
                                        value={readTime}
                                        onChange={(e) => setReadTime(e.target.value)}
                                        placeholder="e.g. 5 min read"
                                        className="bg-background/60 text-xs"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-1">
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-foreground/80">Order</label>
                                    <Input
                                        type="number"
                                        value={order}
                                        onChange={(e) => setOrder(e.target.value)}
                                        className="bg-background/60 text-xs"
                                    />
                                </div>
                                <div className="flex flex-col justify-end gap-2">
                                    <label className="flex items-center gap-2 text-xs font-bold text-foreground/80 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={featured}
                                            onChange={(e) => setFeatured(e.target.checked)}
                                            className="accent-brand-primary"
                                        />
                                        Featured on Blogs Page
                                    </label>
                                    <label className="flex items-center gap-2 text-xs font-bold text-foreground/80 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={active}
                                            onChange={(e) => setActive(e.target.checked)}
                                            className="accent-brand-primary"
                                        />
                                        Visible on Website
                                    </label>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-foreground/10">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setModalOpen(false)}
                                    className="text-xs"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={saving || uploadingCover || uploadingAttachment}
                                    className="bg-brand-primary hover:bg-brand-hover text-brand-on-primary text-xs font-black uppercase"
                                >
                                    {saving ? (
                                        <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                                    ) : (
                                        <Save className="w-3.5 h-3.5 mr-1.5" />
                                    )}
                                    {editing ? "Save Changes" : "Publish Post"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
