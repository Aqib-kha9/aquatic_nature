"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    Plus,
    Trash2,
    RefreshCw,
    Upload,
    Loader2,
    X,
    Image as ImageIcon,
    Video as VideoIcon,
    Filter as FilterIcon,
    Pencil,
    Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

interface GalleryDoc {
    id?: string;
    kind?: string;
    categories?: string[];
    type?: "image" | "video";
    title?: string;
    category?: string;
    src?: string;
    img?: string;
    description?: string;
    span?: string;
    featuredHome?: boolean;
    order?: number;
    active?: boolean;
}

const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v)(\?|$)/i;

function isVideoUrl(url: string): boolean {
    return VIDEO_EXT_RE.test(url) || url.includes("/video/upload/");
}

export default function AdminGalleryPage() {
    const [docs, setDocs] = useState<GalleryDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Filter management state
    const [newFilterName, setNewFilterName] = useState("");
    const [savingFilter, setSavingFilter] = useState(false);
    const [activeFilter, setActiveFilter] = useState<string>("All");

    // Create/Edit modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<GalleryDoc | null>(null);
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [customCategory, setCustomCategory] = useState("");
    const [mediaType, setMediaType] = useState<"image" | "video">("image");
    const [src, setSrc] = useState("");
    const [description, setDescription] = useState("");
    const [featuredHome, setFeaturedHome] = useState(false);
    const [order, setOrder] = useState("1");
    const [active, setActive] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const load = useCallback(() => {
        setLoading(true);
        setError(null);
        fetch("/api/admin/galleryItems")
            .then(async (res) => {
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error(body?.error || "Failed to load gallery");
                }
                return res.json();
            })
            .then((body) => {
                setDocs(Array.isArray(body.data) ? body.data : []);
            })
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Failed to load gallery");
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const directoryDoc = useMemo(
        () => docs.find((d) => d.kind === "galleryDirectory"),
        [docs]
    );

    const mediaItems = useMemo(
        () => docs.filter((d) => d.kind !== "galleryDirectory"),
        [docs]
    );

    const filters = useMemo(() => {
        const set = new Set<string>();
        for (const cat of directoryDoc?.categories ?? []) {
            const clean = cat.trim();
            if (clean && clean.toLowerCase() !== "all") set.add(clean);
        }
        for (const item of mediaItems) {
            const clean = (item.category ?? "").trim();
            if (clean && clean.toLowerCase() !== "all") set.add(clean);
        }
        return Array.from(set);
    }, [directoryDoc, mediaItems]);

    const filteredItems = useMemo(() => {
        if (activeFilter === "All") return mediaItems;
        return mediaItems.filter((item) => (item.category ?? "").trim() === activeFilter);
    }, [mediaItems, activeFilter]);

    const showNotice = (msg: string) => {
        setNotice(msg);
        setTimeout(() => setNotice(null), 3000);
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
            const res = await fetch(`/api/admin/galleryItems/${directoryDoc.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    kind: "galleryDirectory",
                    categories: cleaned,
                    order: 0,
                    active: true,
                }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Failed to update filters");
        } else {
            const res = await fetch("/api/admin/galleryItems", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: "gallery-directory",
                    kind: "galleryDirectory",
                    categories: cleaned,
                    order: 0,
                    active: true,
                }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Failed to create filters");
        }
    };

    const handleAddFilter = async (e: React.FormEvent) => {
        e.preventDefault();
        const name = newFilterName.trim();
        if (!name || name.toLowerCase() === "all") return;
        setSavingFilter(true);
        setError(null);
        try {
            await upsertDirectoryCategories([...filters, name]);
            setNewFilterName("");
            setActiveFilter(name);
            load();
            showNotice(`Filter "${name}" added.`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to add filter");
        } finally {
            setSavingFilter(false);
        }
    };

    const handleRemoveFilter = async (filterName: string) => {
        const count = mediaItems.filter((m) => (m.category ?? "").trim() === filterName).length;
        if (count > 0) {
            setError(`Cannot remove "${filterName}" while ${count} item(s) still use it. Delete or reassign those items first.`);
            return;
        }
        setSavingFilter(true);
        setError(null);
        try {
            await upsertDirectoryCategories(filters.filter((f) => f !== filterName));
            if (activeFilter === filterName) setActiveFilter("All");
            load();
            showNotice(`Filter "${filterName}" removed.`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to remove filter");
        } finally {
            setSavingFilter(false);
        }
    };

    const openCreate = () => {
        setEditing(null);
        setTitle("");
        const defaultCat = activeFilter !== "All" ? activeFilter : (filters[0] ?? "");
        setCategory(defaultCat);
        setCustomCategory("");
        setMediaType("image");
        setSrc("");
        setDescription("");
        setFeaturedHome(false);
        setOrder(String(mediaItems.length + 1));
        setActive(true);
        setError(null);
        setModalOpen(true);
    };

    const openEdit = (doc: GalleryDoc) => {
        setEditing(doc);
        setTitle(doc.title ?? "");
        setCategory(doc.category ?? "");
        setCustomCategory("");
        setMediaType(doc.type === "video" ? "video" : "image");
        setSrc(doc.src ?? doc.img ?? "");
        setDescription(doc.description ?? "");
        setFeaturedHome(Boolean(doc.featuredHome));
        setOrder(String(doc.order ?? 1));
        setActive(doc.active !== false);
        setError(null);
        setModalOpen(true);
    };

    const handleFileUpload = async (file: File) => {
        setUploading(true);
        setError(null);
        const fd = new FormData();
        fd.set("file", file);
        fd.set("folder", "gallery");
        try {
            const res = await fetch("/api/admin/media/upload", {
                method: "POST",
                body: fd,
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Media upload failed");
            const payload =
                json?.data && typeof json.data === "object"
                    ? (json.data as Record<string, unknown>)
                    : (json as Record<string, unknown>);
            const uploadedUrl = String(payload?.secureUrl ?? payload?.url ?? "");
            if (!uploadedUrl) throw new Error("Upload returned no URL");
            setSrc(uploadedUrl);
            const rType = String(payload?.resourceType ?? "");
            if (rType === "video" || file.type.startsWith("video/") || isVideoUrl(uploadedUrl)) {
                setMediaType("video");
            } else {
                setMediaType("image");
            }
            if (!title.trim()) {
                const base = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
                setTitle(base);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Upload failed. Try again.");
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleSaveItem = async (e: React.FormEvent) => {
        e.preventDefault();
        const chosenCategory = (customCategory.trim() || category.trim());
        if (!chosenCategory) {
            setError("Please choose or create a filter/category for this media.");
            return;
        }
        if (!src.trim()) {
            setError("Please upload a photo/video or paste a media URL.");
            return;
        }
        if (!title.trim()) {
            setError("Please enter a title.");
            return;
        }

        setSaving(true);
        setError(null);
        try {
            if (!filters.includes(chosenCategory)) {
                await upsertDirectoryCategories([...filters, chosenCategory]);
            }

            const payload: Record<string, unknown> = {
                type: mediaType,
                title: title.trim(),
                category: chosenCategory,
                src: src.trim(),
                img: src.trim(),
                description: description.trim(),
                featuredHome,
                order: Number(order) || 1,
                active,
            };

            if (!editing?.id) {
                payload.id = `gallery-${Date.now()}`;
                payload.galleryId = Date.now();
            }

            const url = editing?.id
                ? `/api/admin/galleryItems/${editing.id}`
                : "/api/admin/galleryItems";
            const method = editing?.id ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Failed to save gallery item");

            setModalOpen(false);
            setActiveFilter(chosenCategory);
            load();
            showNotice(editing?.id ? "Gallery item updated." : "Media uploaded to gallery.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to save item");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteItem = async (doc: GalleryDoc) => {
        if (!doc.id) return;
        if (!window.confirm(`Delete "${doc.title || "this item"}" from gallery?`)) return;
        setError(null);
        try {
            const res = await fetch(`/api/admin/galleryItems/${doc.id}`, {
                method: "DELETE",
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Delete failed");
            load();
            showNotice("Gallery item deleted.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Delete failed");
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-foreground">Media Gallery</h1>
                    <p className="text-sm text-foreground/60 font-medium mt-1">
                        Create gallery filters and upload photos or videos directly into any filter.
                    </p>
                </div>
                <div className="flex items-center gap-2">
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
                        <Plus className="w-4 h-4 mr-1.5" /> Upload Photo / Video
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

            {/* Filter Manager Card */}
            <div className="rounded-2xl border border-foreground/10 bg-card p-5 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <FilterIcon className="w-4 h-4 text-brand-primary" />
                        <h2 className="text-sm font-black uppercase tracking-wider text-foreground">
                            Gallery Filters ({filters.length})
                        </h2>
                    </div>

                    <form onSubmit={handleAddFilter} className="flex items-center gap-2">
                        <Input
                            value={newFilterName}
                            onChange={(e) => setNewFilterName(e.target.value)}
                            placeholder="New filter name (e.g. Field Visits)…"
                            className="w-56 sm:w-64 h-9 bg-background text-xs"
                        />
                        <Button
                            type="submit"
                            size="sm"
                            disabled={savingFilter || !newFilterName.trim()}
                            className="h-9 bg-brand-primary hover:bg-brand-hover text-brand-on-primary text-xs font-black uppercase"
                        >
                            {savingFilter ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5 mr-1" />}
                            Create Filter
                        </Button>
                    </form>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-foreground/10">
                    <button
                        type="button"
                        onClick={() => setActiveFilter("All")}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                            activeFilter === "All"
                                ? "bg-brand-primary text-brand-on-primary shadow-sm"
                                : "bg-background border border-foreground/10 text-foreground/70 hover:text-foreground"
                        }`}
                    >
                        All ({mediaItems.length})
                    </button>

                    {filters.map((f) => {
                        const count = mediaItems.filter((m) => (m.category ?? "").trim() === f).length;
                        const isSelected = activeFilter === f;
                        return (
                            <div
                                key={f}
                                className={`inline-flex items-center rounded-full border text-xs font-black uppercase tracking-wider transition-all ${
                                    isSelected
                                        ? "bg-brand-primary border-brand-primary text-brand-on-primary shadow-sm"
                                        : "bg-background border-foreground/10 text-foreground/75"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setActiveFilter(f)}
                                    className="px-3.5 py-1.5"
                                >
                                    {f} ({count})
                                </button>
                                {count === 0 && (
                                    <button
                                        type="button"
                                        onClick={() => void handleRemoveFilter(f)}
                                        className="pr-2.5 text-current/60 hover:text-red-600 transition-colors"
                                        title={`Remove filter "${f}"`}
                                        aria-label={`Remove filter ${f}`}
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                )}
                            </div>
                        );
                    })}

                    {filters.length === 0 && (
                        <span className="text-xs text-foreground/50 font-medium">
                            No filters yet. Create a filter above or when uploading media.
                        </span>
                    )}
                </div>
            </div>

            {/* Gallery Grid */}
            {loading ? (
                <div className="rounded-2xl border border-foreground/10 bg-card p-12 text-center">
                    <Loader2 className="w-6 h-6 animate-spin text-foreground/40 mx-auto mb-2" />
                    <p className="text-xs font-bold text-foreground/50">Loading gallery…</p>
                </div>
            ) : filteredItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-foreground/15 bg-card p-12 text-center space-y-3">
                    <ImageIcon className="w-10 h-10 text-foreground/25 mx-auto" />
                    <p className="text-sm font-bold text-foreground/70">
                        {activeFilter === "All"
                            ? "No photos or videos in the gallery yet."
                            : `No photos or videos in "${activeFilter}" yet.`}
                    </p>
                    <Button
                        type="button"
                        onClick={openCreate}
                        className="bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-xl text-xs font-black uppercase"
                    >
                        <Plus className="w-4 h-4 mr-1.5" /> Upload Photo / Video
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredItems.map((item) => {
                        const mediaSrc = item.src || item.img || "";
                        const isVid = item.type === "video" || isVideoUrl(mediaSrc);
                        return (
                            <div
                                key={item.id}
                                className="rounded-2xl border border-foreground/10 bg-card overflow-hidden flex flex-col justify-between shadow-sm"
                            >
                                <div className="relative aspect-[16/10] bg-background border-b border-foreground/10">
                                    {isVid ? (
                                        <video
                                            src={mediaSrc}
                                            controls
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        /* eslint-disable-next-line @next/next/no-img-element */
                                        <img
                                            src={mediaSrc}
                                            alt={item.title || "Gallery media"}
                                            className="w-full h-full object-cover"
                                        />
                                    )}
                                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                        <Badge className="bg-brand-primary text-brand-on-primary text-[10px] font-black uppercase">
                                            {item.category || "Uncategorized"}
                                        </Badge>
                                        {item.featuredHome && (
                                            <Badge className="bg-brand-secondary text-brand-on-primary text-[10px] font-black uppercase">
                                                Home
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/50 text-white flex items-center justify-center">
                                        {isVid ? <VideoIcon className="w-3.5 h-3.5" /> : <ImageIcon className="w-3.5 h-3.5" />}
                                    </div>
                                </div>

                                <div className="p-4 space-y-3">
                                    <div>
                                        <h3 className="text-sm font-black text-foreground line-clamp-1">
                                            {item.title || "Untitled"}
                                        </h3>
                                        {item.description && (
                                            <p className="text-xs text-foreground/60 line-clamp-2 mt-0.5">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between pt-2 border-t border-foreground/10">
                                        <span className="text-[11px] font-mono text-foreground/45">
                                            Order #{item.order ?? 1} · {item.active === false ? "Hidden" : "Visible"}
                                        </span>
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(item)}
                                                className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/20"
                                                aria-label="Edit item"
                                            >
                                                <Pencil className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => void handleDeleteItem(item)}
                                                className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-red-500 hover:border-red-500/30"
                                                aria-label="Delete item"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Upload / Edit Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="w-full max-w-lg rounded-2xl border border-foreground/15 bg-card p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-black text-foreground">
                                {editing ? "Edit Gallery Item" : "Upload Photo / Video to Gallery"}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-foreground"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveItem} className="space-y-4">
                            {/* Filter Selection + Inline Create */}
                            <div className="space-y-2 rounded-xl border border-foreground/10 bg-background/40 p-3.5">
                                <label className="block text-xs font-bold text-foreground/80">
                                    Select Filter / Category
                                </label>
                                {filters.length > 0 && (
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-medium focus:outline-none focus:border-brand-primary"
                                    >
                                        <option value="">Choose existing filter…</option>
                                        {filters.map((f) => (
                                            <option key={f} value={f}>
                                                {f}
                                            </option>
                                        ))}
                                    </select>
                                )}
                                <Input
                                    value={customCategory}
                                    onChange={(e) => setCustomCategory(e.target.value)}
                                    placeholder={
                                        filters.length > 0
                                            ? "…or type a new filter name to create it now"
                                            : "Create a filter name (e.g. Field Visits)"
                                    }
                                    className="bg-background text-xs"
                                />
                            </div>

                            {/* Media File Upload */}
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-foreground/80">
                                    Photo or Video
                                </label>
                                {src ? (
                                    <div className="relative overflow-hidden rounded-xl border border-foreground/10 bg-black/5">
                                        {mediaType === "video" || isVideoUrl(src) ? (
                                            <video src={src} controls className="w-full max-h-48 object-cover" />
                                        ) : (
                                            /* eslint-disable-next-line @next/next/no-img-element */
                                            <img src={src} alt="Preview" className="w-full max-h-48 object-cover" />
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setSrc("")}
                                            className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 text-white flex items-center justify-center hover:bg-red-600"
                                            aria-label="Clear media"
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                ) : null}

                                <div className="flex items-center gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={uploading}
                                    >
                                        {uploading ? (
                                            <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                                        ) : (
                                            <Upload className="w-3.5 h-3.5 mr-1.5" />
                                        )}
                                        {uploading ? "Uploading…" : src ? "Replace File" : "Upload Photo / Video"}
                                    </Button>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*,video/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            const f = e.target.files?.[0];
                                            if (f) void handleFileUpload(f);
                                        }}
                                    />
                                    <select
                                        value={mediaType}
                                        onChange={(e) => setMediaType(e.target.value === "video" ? "video" : "image")}
                                        className="h-8 rounded-lg border border-input bg-background px-2 text-xs font-bold"
                                    >
                                        <option value="image">Image</option>
                                        <option value="video">Video</option>
                                    </select>
                                </div>

                                <Input
                                    value={src}
                                    onChange={(e) => setSrc(e.target.value)}
                                    placeholder="…or paste an image/video URL"
                                    className="bg-background/60 text-xs"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-foreground/80">Title</label>
                                <Input
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Farmer Natural Farming Workshop"
                                    className="bg-background/60 text-xs"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-foreground/80">Description</label>
                                <Textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={2}
                                    placeholder="Short caption shown on hover / lightbox…"
                                    className="bg-background/60 text-xs"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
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
                                            checked={featuredHome}
                                            onChange={(e) => setFeaturedHome(e.target.checked)}
                                            className="accent-brand-primary"
                                        />
                                        Show on Homepage Strip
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

                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-foreground/10">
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
                                    disabled={saving || uploading}
                                    className="bg-brand-primary hover:bg-brand-hover text-brand-on-primary text-xs font-black uppercase"
                                >
                                    {saving ? (
                                        <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                                    ) : (
                                        <Save className="w-3.5 h-3.5 mr-1.5" />
                                    )}
                                    {editing ? "Save Changes" : "Publish to Gallery"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
