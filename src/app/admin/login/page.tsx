"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, User, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Admin login — POSTs to /api/admin/auth/login and redirects to /admin.
 * The proxy (src/proxy.ts) redirects unauthenticated /admin navigations here
 * with ?next=..., which we honor after a successful login.
 */
function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // If we somehow land here with a live session, go straight to the dashboard.
    useEffect(() => {
        fetch("/api/admin/auth/status")
            .then((res) => (res.ok ? router.replace("/admin") : undefined))
            .catch(() => undefined);
    }, [router]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        try {
            const res = await fetch("/api/admin/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });
            const body = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(body?.error || "Invalid username or password");
            }
            const next = searchParams.get("next");
            router.replace(next && next.startsWith("/admin") ? next : "/admin");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Could not sign in. Try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="bg-card border border-foreground/10 rounded-[2rem] shadow-xl p-8 sm:p-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-foreground/10 flex items-center justify-center overflow-hidden shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/websitelogo/aquaticnature_logo.png"
                                alt="AQUATIC Nature logo"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-foreground">
                                AQUATIC Nature
                            </h1>
                            <p className="text-xs font-mono uppercase tracking-widest text-foreground/50">
                                Admin Panel
                            </p>
                        </div>
                    </div>

                    <h2 className="text-lg font-extrabold text-foreground mb-1">
                        Sign in
                    </h2>
                    <p className="text-xs text-foreground/60 font-medium mb-6">
                        Enter your admin credentials to manage site content.
                    </p>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                            <input
                                type="text"
                                name="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Username"
                                autoComplete="username"
                                required
                                className="w-full bg-background border border-foreground/10 rounded-xl h-12 pl-11 pr-4 text-sm font-medium focus:outline-none focus:border-brand-primary transition-colors"
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                            <input
                                type="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                autoComplete="current-password"
                                required
                                className="w-full bg-background border border-foreground/10 rounded-xl h-12 pl-11 pr-4 text-sm font-medium focus:outline-none focus:border-brand-primary transition-colors"
                            />
                        </div>

                        {error && (
                            <p className="text-xs font-semibold text-red-500">{error}</p>
                        )}

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-12 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-xl text-xs font-black tracking-widest uppercase shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "Signing in..." : "Sign in"}{" "}
                            <LogIn className="ml-2 w-4 h-4" />
                        </Button>
                    </form>
                </div>

                <p className="text-center text-[11px] text-foreground/40 font-medium mt-6">
                    AQUATIC Nature Pvt. Ltd. — Content Management
                </p>
            </motion.div>
        </div>
    );
}

export default function AdminLoginPage() {
    return (
        <Suspense fallback={null}>
            <LoginForm />
        </Suspense>
    );
}
