"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    User,
    Mail,
    Phone,
    BookOpen,
    Send,
    GraduationCap,
    CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdmissionsPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const data = new FormData(e.currentTarget);
        const payload = {
            name: String(data.get("name") || "").trim(),
            email: String(data.get("email") || "").trim(),
            phone: String(data.get("phone") || "").trim(),
            opportunityType: String(data.get("opportunityType") || "").trim(),
            background: String(data.get("background") || "").trim(),
        };

        try {
            const res = await fetch("/api/submissions/portal-application", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const body = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(body?.error || "Something went wrong. Please try again.");
            }
            setIsSubmitted(true);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-24 pb-20 overflow-hidden bg-background font-heading">
            {/* Header */}
            <section className="relative py-16 lg:py-20 border-b border-foreground/5">
                <div className="container mx-auto px-4 max-w-[1400px]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center text-center space-y-4"
                    >
                        <span className="text-xs font-mono font-extrabold uppercase tracking-[0.25em] text-brand-secondary">
                            JOIN THE ECOSYSTEM
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
                            Career & Internship{" "}
                            <span className="text-brand-secondary italic font-light">Portal</span>
                        </h1>
                        <p className="text-foreground/70 font-medium max-w-xl text-xs sm:text-sm leading-relaxed">
                            Apply for Student Internships (AQUATIC AgriX), Field Staff
                            positions, Volunteer work, or Institutional Partnerships.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Form Section */}
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:col-span-7 bg-card border border-foreground/10 rounded-[2.5rem] p-6 sm:p-10 shadow-xl"
                        >
                            <h3 className="text-2xl font-black text-foreground mb-6">
                                Application / Registration Form
                            </h3>

                            {isSubmitted ? (
                                <div className="text-center py-12 px-4">
                                    <div className="w-16 h-16 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle2 className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-xl font-black text-foreground">
                                        Application Received!
                                    </h4>
                                    <p className="text-sm text-foreground/70 font-medium mt-2 max-w-sm mx-auto">
                                        Thank you for applying to the AQUATIC Nature portal. Our
                                        Bhopal desk will review your profile within 48 hours.
                                    </p>
                                </div>
                            ) : (
                                <form className="space-y-4" onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Input
                                            name="name"
                                            placeholder="Full Name"
                                            icon={<User className="w-4 h-4 text-foreground/60" />}
                                            required
                                        />
                                        <Input
                                            name="email"
                                            type="email"
                                            placeholder="Email Address"
                                            icon={<Mail className="w-4 h-4 text-foreground/60" />}
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Input
                                            name="phone"
                                            type="tel"
                                            placeholder="Contact Number"
                                            icon={<Phone className="w-4 h-4 text-foreground/60" />}
                                            required
                                        />
                                        <div className="relative group">
                                            <BookOpen className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/60" />
                                            <select
                                                name="opportunityType"
                                                required
                                                className="w-full bg-background border border-foreground/10 rounded-full h-14 pl-14 pr-6 text-xs font-medium appearance-none focus:outline-none focus:border-brand-primary transition-all cursor-pointer"
                                            >
                                                <option value="">Select Opportunity Type</option>
                                                <option value="internship">
                                                    AQUATIC AgriX Student Internship
                                                </option>
                                                <option value="field-staff">
                                                    Field Staff / Trainer Role
                                                </option>
                                                <option value="volunteer">Volunteer Program</option>
                                                <option value="partnership">
                                                    Institutional Partnership
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <textarea
                                            name="background"
                                            placeholder="Qualification, College/Organization Name & Relevant Background..."
                                            rows={4}
                                            className="w-full bg-background border border-foreground/10 rounded-2xl p-4 text-xs font-medium focus:outline-none focus:border-brand-primary transition-colors resize-none"
                                        />
                                    </div>

                                    {error && (
                                        <p className="text-xs font-semibold text-red-500">
                                            {error}
                                        </p>
                                    )}

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full h-14 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-full text-xs font-black tracking-widest uppercase shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? "Submitting..." : "Submit Application"}{" "}
                                        <Send className="ml-2 w-4 h-4" />
                                    </Button>
                                </form>
                            )}
                        </motion.div>

                        {/* Info Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:col-span-5 space-y-6"
                        >
                            <div className="p-8 bg-slate-950 text-white rounded-[2rem] space-y-4 border border-slate-800">
                                <div className="w-10 h-10 rounded-xl bg-brand-secondary/20 flex items-center justify-center text-brand-secondary">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <h4 className="text-xl font-extrabold">
                                    AQUATIC AgriX Internship
                                </h4>
                                <p className="text-xs text-slate-300 font-medium">
                                    Structured learning modules, field exposure in agriculture
                                    & aquaculture, soil testing workshops, and official
                                    certificate.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <FeatureStep
                                    num="01"
                                    title="Submit Application"
                                    desc="Fill in your details and area of interest above."
                                />
                                <FeatureStep
                                    num="02"
                                    title="Team Screening"
                                    desc="Our Bhopal desk will review your profile within 48 hours."
                                />
                                <FeatureStep
                                    num="03"
                                    title="Field Deployment"
                                    desc="Get onboarded into practical projects across MP."
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function Input({
    name,
    placeholder,
    icon,
    type = "text",
    required = false,
}: {
    name?: string;
    placeholder: string;
    icon: React.ReactNode;
    type?: string;
    required?: boolean;
}) {
    return (
        <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-foreground/40 group-focus-within:text-brand-primary transition-colors">
                {icon}
            </div>
            <input
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                className="w-full bg-background border border-foreground/10 rounded-full h-14 pl-14 pr-6 text-xs font-medium focus:outline-none focus:border-brand-primary transition-all placeholder:text-foreground/40"
            />
        </div>
    );
}

function FeatureStep({
    num,
    title,
    desc,
}: {
    num: string;
    title: string;
    desc: string;
}) {
    return (
        <div className="p-5 rounded-2xl border border-foreground/10 bg-card flex items-start gap-4">
            <span className="text-lg font-mono font-bold text-brand-secondary">{num}</span>
            <div>
                <h5 className="text-sm font-extrabold text-foreground">{title}</h5>
                <p className="text-xs text-foreground/60 font-medium mt-0.5">{desc}</p>
            </div>
        </div>
    );
}
