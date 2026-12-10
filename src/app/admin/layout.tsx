"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Images,
    Inbox,
    Database,
    LogOut,
    ExternalLink,
    Menu,
    X,
    Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
    href: string;
    label: string;
    icon: React.ReactNode;
    match?: (pathname: string) => boolean;
}

const CONTENT_COLLECTIONS: Array<{ collection: string; label: string }> = [
    { collection: "navigation", label: "Navigation" },
    { collection: "heroSlides", label: "Hero Slides" },
    { collection: "homeSections", label: "Home Sections" },
    { collection: "stats", label: "Stats" },
    { collection: "impactMetrics", label: "Impact Metrics" },
    { collection: "sections", label: "Sections" },
    { collection: "timelineEvents", label: "Timeline Events" },
    { collection: "teamMembers", label: "Team Members" },
    { collection: "servicePillars", label: "Service Pillars" },
    { collection: "verticals", label: "Verticals" },
    { collection: "coreValues", label: "Core Values" },
    { collection: "brandPhilosophy", label: "Brand Philosophy" },
    { collection: "certifications", label: "Certifications" },
    { collection: "partners", label: "Partners" },
    { collection: "locations", label: "Locations" },
    { collection: "operationalClusters", label: "Operational Clusters" },
    { collection: "galleryItems", label: "Gallery Items" },
    { collection: "blogs", label: "Blogs & Categories" },
    { collection: "testimonials", label: "Testimonials" },
    { collection: "faqs", label: "FAQs" },
    { collection: "clients", label: "Clients" },
    { collection: "projects", label: "Projects" },
    { collection: "jobs", label: "Jobs" },
];

const SIDEBAR_LINKS: NavItem[] = [
    {
        href: "/admin",
        label: "Dashboard",
        icon: <LayoutDashboard className="w-4 h-4" />,
        match: (p) => p === "/admin",
    },
    {
        href: "/admin/site-config",
        label: "Site Config",
        icon: <Settings className="w-4 h-4" />,
        match: (p) => p.startsWith("/admin/site-config"),
    },
    {
        href: "/admin/media",
        label: "Media Library",
        icon: <Images className="w-4 h-4" />,
        match: (p) => p.startsWith("/admin/media"),
    },
    {
        href: "/admin/submissions",
        label: "Submissions",
        icon: <Inbox className="w-4 h-4" />,
        match: (p) => p.startsWith("/admin/submissions"),
    },
];

function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [username, setUsername] = useState<string | null>(null);
    const [checking, setChecking] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isLoginPage = pathname === "/admin/login";

    // Re-verify the session client-side (proxy covers the boundary, but the
    // layout must not trust it alone — per the Next 16 proxy docs).
    useEffect(() => {
        fetch("/api/admin/auth/status")
            .then(async (res) => {
                if (!res.ok) {
                    if (!isLoginPage) router.replace("/admin/login");
                    return null;
                }
                const body = await res.json().catch(() => null);
                setUsername(body?.data?.username ?? null);
                return null;
            })
            .catch(() => {
                if (!isLoginPage) router.replace("/admin/login");
            })
            .finally(() => setChecking(false));
    }, [router, isLoginPage]);

    const handleLogout = async () => {
        await fetch("/api/admin/auth/logout", { method: "POST" }).catch(() => null);
        router.replace("/admin/login");
    };

    // The login page renders its own full-screen layout.
    if (isLoginPage) {
        return <>{children}</>;
    }

    const isActive = (item: NavItem) =>
        item.match ? item.match(pathname) : pathname.startsWith(item.href);

    const sidebar = (
        <div className="flex flex-col h-full">
            {/* Brand */}
            <div className="flex items-center gap-3 px-5 h-16 border-b border-foreground/10">
                <div className="w-9 h-9 rounded-xl bg-white border border-foreground/10 flex items-center justify-center overflow-hidden shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/websitelogo/aquaticnature_logo.png"
                        alt="AQUATIC Nature logo"
                        className="w-full h-full object-contain"
                    />
                </div>
                <div className="min-w-0">
                    <p className="text-sm font-black text-foreground truncate leading-tight">
                        AQUATIC Nature
                    </p>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-foreground/50">
                        Admin
                    </p>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                {SIDEBAR_LINKS.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors",
                            isActive(item)
                                ? "bg-brand-primary/20 text-foreground"
                                : "text-foreground/60 hover:bg-foreground/5 hover:text-foreground"
                        )}
                    >
                        {item.icon}
                        {item.label}
                    </Link>
                ))}

                <div className="pt-5 pb-2 px-3">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-foreground/40 font-bold">
                        Content Collections
                    </p>
                </div>
                {CONTENT_COLLECTIONS.map((c) => {
                    const href = `/admin/collections/${c.collection}`;
                    const active = pathname.startsWith(href);
                    return (
                        <Link
                            key={c.collection}
                            href={href}
                            onClick={() => setSidebarOpen(false)}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors",
                                active
                                    ? "bg-foreground/10 text-foreground"
                                    : "text-foreground/55 hover:bg-foreground/5 hover:text-foreground"
                            )}
                        >
                            <Database className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{c.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="px-3 py-4 border-t border-foreground/10 space-y-1">
                <Link
                    href="/"
                    target="_blank"
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-foreground/60 hover:bg-foreground/5 hover:text-foreground transition-colors"
                >
                    <ExternalLink className="w-4 h-4" />
                    View Site
                </Link>
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-foreground/60 hover:bg-red-500/10 hover:text-red-500 transition-colors"
                >
                    <LogOut className="w-4 h-4" />
                    Sign out
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Desktop sidebar */}
            <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 border-r border-foreground/10 bg-card z-40">
                {sidebar}
            </aside>

            {/* Mobile sidebar drawer */}
            {sidebarOpen && (
                <div className="lg:hidden fixed inset-0 z-50">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <aside className="absolute inset-y-0 left-0 w-72 bg-card shadow-2xl">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            className="absolute top-4 right-4 text-foreground/60 hover:text-foreground"
                            aria-label="Close menu"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        {sidebar}
                    </aside>
                </div>
            )}

            {/* Topbar */}
            <div className="lg:pl-64">
                <header className="sticky top-0 z-30 h-16 border-b border-foreground/10 bg-card/80 backdrop-blur flex items-center gap-4 px-4 sm:px-6">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden text-foreground/60 hover:text-foreground"
                        aria-label="Open menu"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-extrabold text-foreground truncate">
                            {pathname === "/admin"
                                ? "Dashboard"
                                : pathname.startsWith("/admin/site-config")
                                    ? "Site Configuration"
                                    : pathname.startsWith("/admin/media")
                                        ? "Media Library"
                                        : pathname.startsWith("/admin/submissions")
                                            ? "Submissions Inbox"
                                            : pathname.startsWith("/admin/collections/")
                                                ? `Collection: ${pathname.split("/").pop()}`
                                                : "Admin"}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-foreground/60 hidden sm:block">
                            {username ? `@${username}` : "…"}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-brand-secondary/20 text-brand-dark flex items-center justify-center">
                            <Settings className="w-4 h-4 text-[#2c6fa8]" />
                        </div>
                    </div>
                </header>

                <main className="p-4 sm:p-6 lg:p-8">
                    {checking ? (
                        <div className="flex items-center justify-center py-24 text-foreground/40 text-xs font-bold">
                            Verifying session…
                        </div>
                    ) : (
                        children
                    )}
                </main>
            </div>
        </div>
    );
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={null}>
            <AdminShell>{children}</AdminShell>
        </Suspense>
    );
}
