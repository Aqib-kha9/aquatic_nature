"use client";

import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

/**
 * Public site chrome (Navbar + Footer).
 *
 * The admin panel (/admin/*) gets its own sidebar/topbar shell from
 * src/app/admin/layout.tsx, so we hide the public chrome there. Everything
 * else renders exactly as before — pixels untouched.
 *
 * With `cacheComponents` enabled, `usePathname` needs a <Suspense> boundary
 * around it for routes with dynamic params (e.g. /careers/[id]). We keep the
 * hook in an inner component so the fallback stays minimal and nothing below
 * the boundary is blocked.
 */
export function AppChrome({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={null}>
            <ChromeInner>{children}</ChromeInner>
        </Suspense>
    );
}

function ChromeInner({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdmin = pathname.startsWith("/admin");

    useEffect(() => {
        try {
            const saved = localStorage.getItem("aquaticnature-brand-theme-v2");
            if (saved === "sage") {
                document.documentElement.setAttribute("data-brand-theme", "sage");
            } else {
                document.documentElement.removeAttribute("data-brand-theme");
            }
        } catch {
            // ignore storage errors
        }
    }, []);

    return (
        <>
            {!isAdmin && <Navbar />}
            <main className="flex-grow">{children}</main>
            {!isAdmin && <Footer />}
        </>
    );
}
