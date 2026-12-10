"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Inbox,
    ChevronDown,
    ChevronUp,
    ExternalLink,
    Search,
    RefreshCw,
    Loader2,
    FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Submission {
    id?: string;
    kind?: string;
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    detail?: string;
    message?: string;
    jobId?: string;
    jobTitle?: string;
    resumeUrl?: string;
    status?: string;
    submittedAt?: string;
    [key: string]: unknown;
}

type KindFilter = "all" | "enquiry" | "project" | "job-application" | "portal-application";

const KIND_LABELS: Record<string, string> = {
    enquiry: "Enquiry",
    project: "Project Enquiry",
    "job-application": "Job Application",
    "portal-application": "Portal Application",
};

const STATUS_STYLES: Record<string, string> = {
    new: "bg-amber-100 text-amber-700",
    read: "bg-sky-100 text-sky-700",
    replied: "bg-green-100 text-green-700",
};

function formatDate(value?: string): string {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function SubmissionsInboxPage() {
    const [items, setItems] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const [kindFilter, setKindFilter] = useState<KindFilter>("all");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [search, setSearch] = useState("");
    const [expanded, setExpanded] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const load = useCallback(() => {
        setLoading(true);
        fetch("/api/admin/submissions")
            .then(async (res) => {
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error(body?.error || "Failed to load submissions");
                }
                return res.json();
            })
            .then((body) => setItems(Array.isArray(body.data) ? body.data : []))
            .catch((err: unknown) =>
                setNotice(
                    err instanceof Error ? err.message : "Failed to load submissions"
                )
            )
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const updateStatus = async (sub: Submission, status: string) => {
        if (!sub.id) return;
        setUpdatingId(sub.id);
        try {
            const res = await fetch(`/api/admin/submissions/${sub.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Update failed");
            setItems((prev) =>
                prev.map((s) => (s.id === sub.id ? { ...s, status } : s))
            );
            setNotice(`Marked as ${status}.`);
            setTimeout(() => setNotice(null), 3000);
        } catch (err) {
            setNotice(
                err instanceof Error ? err.message : "Update failed. Try again."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return items.filter((s) => {
            if (kindFilter !== "all" && (s.kind ?? "") !== kindFilter) return false;
            if (statusFilter !== "all" && (s.status ?? "") !== statusFilter)
                return false;
            if (!q) return true;
            return [s.name, s.email, s.phone, s.subject, s.message, s.jobTitle]
                .filter(Boolean)
                .some((v) => String(v).toLowerCase().includes(q));
        });
    }, [items, kindFilter, statusFilter, search]);

    const counts = useMemo(() => {
        const out: Record<string, number> = { all: items.length };
        for (const kind of ["enquiry", "project", "job-application", "portal-application"]) {
            out[kind] = items.filter((s) => s.kind === kind).length;
        }
        return out;
    }, [items]);

    const newCount = items.filter((s) => (s.status ?? "new") === "new").length;

    const kindChip = (kind?: string) => (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-card px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-foreground/70">
            {KIND_LABELS[kind ?? ""] ?? kind ?? "Submission"}
        </span>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-foreground">
                        Submissions Inbox
                    </h1>
                    <p className="text-sm text-foreground/60 font-medium mt-1">
                        {items.length} total
                        {newCount > 0 ? ` · ${newCount} unread` : ""}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={load}
                    className="inline-flex items-center gap-2 w-fit h-10 px-4 rounded-xl border border-foreground/10 text-xs font-bold text-foreground/70 hover:text-foreground hover:border-foreground/20 transition-colors"
                >
                    <RefreshCw className="w-4 h-4" /> Refresh
                </button>
            </div>

            {notice && (
                <div className="rounded-xl border border-brand-primary/40 bg-brand-primary/10 px-4 py-3 text-sm font-bold text-brand-text">
                    {notice}
                </div>
            )}

            {/* Filters */}
            <div className="flex flex-col lg:flex-row gap-3">
                <div className="relative lg:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search name, email, subject…"
                        className="w-full bg-background border border-foreground/10 rounded-xl h-10 pl-9 pr-3 text-xs font-medium focus:outline-none focus:border-brand-primary transition-colors"
                    />
                </div>

                <div className="flex flex-wrap gap-2">
                    {(["all", "enquiry", "project", "job-application", "portal-application"] as KindFilter[]).map(
                        (k) => (
                            <button
                                key={k}
                                type="button"
                                onClick={() => setKindFilter(k)}
                                className={[
                                    "px-3 py-2 rounded-xl text-[11px] font-black uppercase tracking-wide transition-colors",
                                    kindFilter === k
                                        ? "bg-brand-primary text-brand-on-primary"
                                        : "bg-card border border-foreground/10 text-foreground/60 hover:text-foreground",
                                ].join(" ")}
                            >
                                {k === "all" ? "All" : KIND_LABELS[k]}
                                <span className="ml-1.5 opacity-70">{counts[k] ?? 0}</span>
                            </button>
                        )
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wide">
                        Status
                    </label>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-background border border-foreground/10 rounded-xl h-10 px-3 text-xs font-medium focus:outline-none focus:border-brand-primary transition-colors cursor-pointer"
                    >
                        <option value="all">All</option>
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                    </select>
                </div>
            </div>

            {/* List */}
            {loading ? (
                <div className="rounded-2xl border border-foreground/10 bg-card p-12 text-center">
                    <Loader2 className="w-6 h-6 text-foreground/40 animate-spin mx-auto mb-3" />
                    <p className="text-xs font-bold text-foreground/50">Loading…</p>
                </div>
            ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-foreground/10 bg-card p-12 text-center">
                    <Inbox className="w-8 h-8 text-foreground/30 mx-auto mb-3" />
                    <p className="text-sm font-bold text-foreground/70">
                        No submissions found
                    </p>
                    <p className="text-xs text-foreground/50 font-medium mt-1">
                        Try adjusting the filters, or check back after the public forms are
                        used.
                    </p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {filtered.map((sub) => {
                        const isOpen = expanded === sub.id;
                        return (
                            <li
                                key={sub.id}
                                className="rounded-2xl border border-foreground/10 bg-card overflow-hidden"
                            >
                                {/* Row */}
                                <button
                                    type="button"
                                    onClick={() => setExpanded(isOpen ? null : sub.id ?? null)}
                                    className="w-full flex items-center gap-4 px-4 sm:px-5 py-4 text-left hover:bg-foreground/5 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-full bg-brand-primary/20 text-brand-text flex items-center justify-center shrink-0">
                                        <span className="text-sm font-black uppercase">
                                            {(sub.name || "?").slice(0, 2)}
                                        </span>
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <p className="text-sm font-extrabold text-foreground truncate">
                                                {sub.name || "—"}
                                            </p>
                                            {kindChip(sub.kind)}
                                        </div>
                                        <p className="text-xs text-foreground/55 font-medium truncate mt-0.5">
                                            {sub.email}
                                            {sub.phone ? ` · ${sub.phone}` : ""}
                                        </p>
                                    </div>

                                    <div className="hidden md:block text-right shrink-0">
                                        <p className="text-[11px] font-bold text-foreground/50">
                                            {formatDate(sub.submittedAt)}
                                        </p>
                                    </div>

                                    <span
                                        className={[
                                            "shrink-0 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full",
                                            STATUS_STYLES[sub.status ?? "new"] ?? "bg-foreground/10 text-foreground/60",
                                        ].join(" ")}
                                    >
                                        {sub.status ?? "new"}
                                    </span>

                                    {isOpen ? (
                                        <ChevronUp className="w-4 h-4 text-foreground/40 shrink-0" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-foreground/40 shrink-0" />
                                    )}
                                </button>

                                {/* Expanded detail */}
                                {isOpen && (
                                    <div className="border-t border-foreground/10 px-4 sm:px-5 py-5 space-y-5">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                            <Detail label="Email" value={sub.email} />
                                            <Detail label="Phone" value={sub.phone} />
                                            {sub.kind === "job-application" && (
                                                <>
                                                    <Detail label="Job" value={sub.jobTitle} />
                                                    <Detail label="Job ID" value={sub.jobId} />
                                                </>
                                            )}
                                            <Detail
                                                label={
                                                    sub.kind === "portal-application"
                                                        ? "Opportunity Type"
                                                        : "Subject"
                                                }
                                                value={sub.subject}
                                            />
                                            <Detail label="Submitted" value={formatDate(sub.submittedAt)} />
                                        </div>

                                        {sub.kind === "portal-application" && sub.detail && (
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/45 mb-1.5">
                                                    Background
                                                </p>
                                                <p className="text-xs font-medium text-foreground/80 leading-relaxed whitespace-pre-wrap">
                                                    {sub.detail}
                                                </p>
                                            </div>
                                        )}

                                        {sub.kind !== "portal-application" && sub.message && (
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/45 mb-1.5">
                                                    Message
                                                </p>
                                                <p className="text-xs font-medium text-foreground/80 leading-relaxed whitespace-pre-wrap">
                                                    {sub.message}
                                                </p>
                                            </div>
                                        )}

                                        {sub.resumeUrl && (
                                            <a
                                                href={sub.resumeUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 text-xs font-black text-brand-text hover:underline"
                                            >
                                                <FileText className="w-4 h-4" />
                                                View Resume
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        )}

                                        <div className="flex flex-wrap items-center gap-2 pt-2">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-foreground/45 mr-1">
                                                Mark as:
                                            </span>
                                            {["new", "read", "replied"].map((status) => (
                                                <Button
                                                    key={status}
                                                    type="button"
                                                    variant={sub.status === status ? "default" : "outline"}
                                                    disabled={updatingId === sub.id}
                                                    onClick={() => updateStatus(sub, status)}
                                                    className="h-8 rounded-lg text-[11px] font-black uppercase tracking-wide px-3"
                                                >
                                                    {status}
                                                </Button>
                                            ))}
                                            {updatingId === sub.id && (
                                                <Loader2 className="w-4 h-4 text-foreground/40 animate-spin" />
                                            )}
                                        </div>
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

function Detail({ label, value }: { label: string; value?: string }) {
    return (
        <div className="rounded-xl border border-foreground/5 bg-foreground/[0.03] px-3 py-2.5">
            <p className="text-[10px] font-black uppercase tracking-widest text-foreground/45">
                {label}
            </p>
            <p className="text-xs font-semibold text-foreground/85 mt-0.5 break-words">
                {value || "—"}
            </p>
        </div>
    );
}
