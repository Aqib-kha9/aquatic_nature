"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    Upload,
    Trash2,
    Copy,
    Check,
    Folder,
    Image as ImageIcon,
    FileText,
    Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface MediaDoc {
    id?: string;
    publicId?: string;
    folder?: string;
    url?: string;
    secureUrl?: string;
    fileName?: string;
    resourceType?: string;
    format?: string;
    bytes?: number;
    width?: number | null;
    height?: number | null;
    [key: string]: unknown;
}

function formatBytes(bytes?: number | null): string {
    if (!bytes && bytes !== 0) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaLibraryPage() {
    const [items, setItems] = useState<MediaDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [folder, setFolder] = useState("");
    const [notice, setNotice] = useState<string | null>(null);
    const [copied, setCopied] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const load = useCallback(() => {
        setLoading(true);
        fetch("/api/admin/mediaLibrary")
            .then(async (res) => {
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error(body?.error || "Failed to load media library");
                }
                return res.json();
            })
            .then((body) => setItems(Array.isArray(body.data) ? body.data : []))
            .catch((err: unknown) =>
                setNotice(
                    err instanceof Error ? err.message : "Failed to load media library"
                )
            )
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const handleFile = async (file: File) => {
        setUploading(true);
        setNotice(null);
        const formData = new FormData();
        formData.set("file", file);
        if (folder.trim()) formData.set("folder", folder.trim());
        try {
            const res = await fetch("/api/admin/media/upload", {
                method: "POST",
                body: formData,
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(json?.error || "Upload failed");
            }
            setNotice(`Uploaded ${file.name}`);
            setTimeout(() => setNotice(null), 3000);
            load();
        } catch (err) {
            setNotice(
                err instanceof Error ? err.message : "Upload failed. Try again."
            );
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) void handleFile(file);
    };

    const handleDelete = async (item: MediaDoc) => {
        const publicId = item.publicId;
        if (!publicId) return;
        if (
            !window.confirm(
                `Delete "${item.fileName || publicId}"? This removes it from Cloudinary and the library.`
            )
        ) {
            return;
        }
        try {
            const res = await fetch(
                `/api/admin/media/${encodeURIComponent(publicId)}`,
                { method: "DELETE" }
            );
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(json?.error || "Delete failed");
            }
            setNotice("Media deleted.");
            setTimeout(() => setNotice(null), 3000);
            load();
        } catch (err) {
            setNotice(
                err instanceof Error ? err.message : "Delete failed. Try again."
            );
        }
    };

    const copyText = async (text: string, key: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(key);
            setTimeout(() => setCopied(null), 1500);
        } catch {
            setNotice("Could not copy to clipboard.");
        }
    };

    const folders = Array.from(
        new Set(items.map((i) => i.folder || "uploads").filter(Boolean))
    ).sort();

    const isImage = (item: MediaDoc) =>
        (item.resourceType === "image" ||
            /\.(jpe?g|png|gif|webp|svg|avif)$/i.test(item.fileName || "")) &&
        Boolean(item.secureUrl || item.url);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-foreground">Media Library</h1>
                    <p className="text-sm text-foreground/60 font-medium mt-1">
                        {items.length} asset{items.length === 1 ? "" : "s"} · Cloudinary
                    </p>
                </div>

                {/* Upload controls */}
                <div className="flex items-center gap-2">
                    <input
                        value={folder}
                        onChange={(e) => setFolder(e.target.value)}
                        placeholder="Folder (optional)"
                        className="w-40 bg-background border border-foreground/10 rounded-xl h-10 px-3 text-xs font-medium focus:outline-none focus:border-brand-primary transition-colors"
                    />
                    <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        onChange={handleUpload}
                    />
                    <Button
                        type="button"
                        disabled={uploading}
                        onClick={() => fileInputRef.current?.click()}
                        className="h-10 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-xl text-xs font-black tracking-wide uppercase disabled:opacity-60"
                    >
                        {uploading ? (
                            <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                        ) : (
                            <Upload className="w-4 h-4 mr-1.5" />
                        )}
                        Upload
                    </Button>
                </div>
            </div>

            {notice && (
                <div className="rounded-xl border border-brand-primary/40 bg-brand-primary/10 px-4 py-3 text-sm font-bold text-brand-text">
                    {notice}
                </div>
            )}

            {/* Folder chips */}
            {folders.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {folders.map((f) => (
                        <span
                            key={f}
                            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-card px-3 py-1.5 text-[11px] font-bold text-foreground/70"
                        >
                            <Folder className="w-3 h-3 text-[#2c6fa8]" />
                            {f}
                            <span className="text-foreground/40">
                                {items.filter((i) => (i.folder || "uploads") === f).length}
                            </span>
                        </span>
                    ))}
                </div>
            )}

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-48 rounded-2xl border border-foreground/10 bg-card animate-pulse"
                        />
                    ))}
                </div>
            ) : items.length === 0 ? (
                <div className="rounded-2xl border border-foreground/10 bg-card p-12 text-center">
                    <ImageIcon className="w-8 h-8 text-foreground/30 mx-auto mb-3" />
                    <p className="text-sm font-bold text-foreground/70">
                        No media yet
                    </p>
                    <p className="text-xs text-foreground/50 font-medium mt-1">
                        Upload images, videos or documents to build your library.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {items.map((item) => {
                        const src = item.secureUrl || item.url || "";
                        const pub = item.publicId || "";
                        return (
                            <div
                                key={item.id || pub}
                                className="group rounded-2xl border border-foreground/10 bg-card overflow-hidden hover:border-foreground/20 hover:shadow-lg transition-all"
                            >
                                <div className="aspect-video bg-foreground/5 flex items-center justify-center overflow-hidden">
                                    {isImage(item) && src ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={src}
                                            alt={item.fileName || "Media"}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : item.resourceType === "video" ? (
                                        <video
                                            src={src}
                                            className="w-full h-full object-cover"
                                            muted
                                            playsInline
                                            preload="metadata"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center text-foreground/40 gap-2">
                                            <FileText className="w-8 h-8" />
                                            <span className="text-[10px] font-bold uppercase">
                                                {item.format || "file"}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="p-3">
                                    <p className="text-xs font-extrabold text-foreground truncate">
                                        {item.fileName || pub.split("/").pop() || "Untitled"}
                                    </p>
                                    <p className="text-[10px] font-mono text-foreground/45 truncate mt-0.5">
                                        {pub}
                                    </p>
                                    <div className="flex items-center justify-between mt-2.5">
                                        <span className="text-[10px] font-bold text-foreground/50">
                                            {formatBytes(item.bytes)}
                                        </span>
                                        <div className="flex items-center gap-1">
                                            {src && (
                                                <button
                                                    type="button"
                                                    onClick={() => copyText(src, `url-${item.id}`)}
                                                    className="w-7 h-7 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/50 hover:text-brand-text hover:border-brand-primary/50 transition-colors"
                                                    aria-label="Copy URL"
                                                    title="Copy URL"
                                                >
                                                    {copied === `url-${item.id}` ? (
                                                        <Check className="w-3.5 h-3.5 text-brand-text" />
                                                    ) : (
                                                        <Copy className="w-3.5 h-3.5" />
                                                    )}
                                                </button>
                                            )}
                                            {pub && (
                                                <button
                                                    type="button"
                                                    onClick={() => copyText(pub, `pub-${item.id}`)}
                                                    className="w-7 h-7 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/50 hover:text-brand-text hover:border-brand-primary/50 transition-colors"
                                                    aria-label="Copy public id"
                                                    title="Copy public id"
                                                >
                                                    {copied === `pub-${item.id}` ? (
                                                        <Check className="w-3.5 h-3.5 text-brand-text" />
                                                    ) : (
                                                        <Copy className="w-3.5 h-3.5" />
                                                    )}
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(item)}
                                                className="w-7 h-7 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/50 hover:text-red-500 hover:border-red-500/40 transition-colors"
                                                aria-label="Delete"
                                                title="Delete"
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
        </div>
    );
}
