"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Package,
    Users,
    Images,
    Inbox,
    Briefcase,
    ArrowRight,
    FileText,
} from "lucide-react";

interface Doc {
    id?: string;
    [key: string]: unknown;
}

interface Kpi {
    label: string;
    count: number;
    href: string;
    icon: React.ReactNode;
    accent: string;
}

const SUMMARY_COLLECTIONS = [
    { collection: "projects", label: "Projects", href: "/admin/collections/projects", icon: <Package className="w-5 h-5" />, accent: "bg-brand-primary/20 text-brand-text" },
    { collection: "teamMembers", label: "Team Members", href: "/admin/collections/teamMembers", icon: <Users className="w-5 h-5" />, accent: "bg-brand-secondary/20 text-[#2c6fa8]" },
    { collection: "galleryItems", label: "Gallery Items", href: "/admin/collections/galleryItems", icon: <Images className="w-5 h-5" />, accent: "bg-[#e8c9a0]/20 text-[#9a6b2f]" },
    { collection: "jobs", label: "Open Jobs", href: "/admin/collections/jobs", icon: <Briefcase className="w-5 h-5" />, accent: "bg-[#d4a8d0]/20 text-[#8a3f8a]" },
];

export default function AdminDashboardPage() {
    const [counts, setCounts] = useState<Record<string, number>>({});
    const [submissions, setSubmissions] = useState<Doc[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        Promise.all(
            SUMMARY_COLLECTIONS.map((c) =>
                fetch(`/api/admin/${c.collection}`)
                    .then((res) => (res.ok ? res.json() : { data: [] }))
                    .then((body) => ({ collection: c.collection, data: body.data as Doc[] }))
                    .catch(() => ({ collection: c.collection, data: [] as Doc[] }))
            )
        )
            .then((results) => {
                if (cancelled) return;
                const next: Record<string, number> = {};
                for (const r of results) next[r.collection] = Array.isArray(r.data) ? r.data.length : 0;
                setCounts(next);
            })
            .catch(() => undefined);

        fetch("/api/admin/submissions")
            .then((res) => (res.ok ? res.json() : { data: [] }))
            .then((body) => {
                if (!cancelled) setSubmissions(Array.isArray(body.data) ? body.data.slice(0, 8) : []);
            })
            .catch(() => undefined)
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const kpis: Kpi[] = SUMMARY_COLLECTIONS.map((c) => ({
        ...c,
        count: counts[c.collection] ?? 0,
    }));

    const pendingCount = submissions.filter(
        (s) => String(s.status ?? "").toLowerCase() === "new"
    ).length;

    return (
        <div className="space-y-8">
            {/* Heading */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-foreground">Dashboard</h1>
                    <p className="text-sm text-foreground/60 font-medium mt-1">
                        Site overview and recent activity.
                    </p>
                </div>
                <Link
                    href="/admin/submissions"
                    className="inline-flex items-center gap-2 text-xs font-black tracking-wide uppercase text-brand-text hover:underline"
                >
                    <Inbox className="w-4 h-4" />
                    {pendingCount > 0 ? `${pendingCount} unread submission${pendingCount === 1 ? "" : "s"}` : "Open inbox"}
                </Link>
            </div>

            {/* KPI cards */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-32 rounded-2xl border border-foreground/10 bg-card animate-pulse"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {kpis.map((kpi) => (
                        <Link
                            key={kpi.label}
                            href={kpi.href}
                            className="group rounded-2xl border border-foreground/10 bg-card p-5 hover:border-foreground/20 hover:shadow-lg transition-all"
                        >
                            <div className="flex items-start justify-between">
                                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${kpi.accent}`}>
                                    {kpi.icon}
                                </div>
                                <ArrowRight className="w-4 h-4 text-foreground/30 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                            </div>
                            <p className="text-3xl font-black text-foreground mt-4 tabular-nums">
                                {kpi.count}
                            </p>
                            <p className="text-xs font-bold text-foreground/60 mt-1">
                                {kpi.label}
                            </p>
                        </Link>
                    ))}
                </div>
            )}

            {/* Recent submissions */}
            <div className="rounded-2xl border border-foreground/10 bg-card">
                <div className="flex items-center justify-between px-5 py-4 border-b border-foreground/10">
                    <h2 className="text-sm font-extrabold text-foreground">
                        Recent Submissions
                    </h2>
                    <Link
                        href="/admin/submissions"
                        className="text-xs font-bold text-brand-text hover:underline"
                    >
                        View all
                    </Link>
                </div>

                {submissions.length === 0 ? (
                    <div className="p-8 text-center">
                        <FileText className="w-8 h-8 text-foreground/30 mx-auto mb-3" />
                        <p className="text-sm font-bold text-foreground/70">
                            No submissions yet
                        </p>
                        <p className="text-xs text-foreground/50 font-medium mt-1">
                            Enquiries, job applications and portal applications will appear here.
                        </p>
                    </div>
                ) : (
                    <ul className="divide-y divide-foreground/5">
                        {submissions.map((s) => {
                            const kind = String(s.kind ?? "submission");
                            const name = String(s.name ?? "—");
                            const email = String(s.email ?? "");
                            const status = String(s.status ?? "new");
                            return (
                                <li
                                    key={String(s.id ?? "")}
                                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-foreground/5 transition-colors"
                                >
                                    <div className="w-9 h-9 rounded-full bg-brand-primary/20 text-brand-text flex items-center justify-center shrink-0">
                                        <span className="text-xs font-black uppercase">
                                            {name.slice(0, 2) || "?"}
                                        </span>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-extrabold text-foreground truncate">
                                            {name}
                                        </p>
                                        <p className="text-xs text-foreground/55 font-medium truncate">
                                            {kind}
                                            {email ? ` · ${email}` : ""}
                                        </p>
                                    </div>
                                    <span
                                        className={[
                                            "shrink-0 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full",
                                            status === "new"
                                                ? "bg-amber-100 text-amber-700"
                                                : status === "read"
                                                    ? "bg-sky-100 text-sky-700"
                                                    : "bg-green-100 text-green-700",
                                        ].join(" ")}
                                    >
                                        {status}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </div>
    );
}
