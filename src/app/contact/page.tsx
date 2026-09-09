"use client";

import { useState } from "react";
import { useCollection } from "@/lib/useContent";
import {
    MapPin,
    Phone,
    Mail,
    Send,
    User,
    Building2,
    ExternalLink,
    MessageCircle,
    Sparkles,
    ChevronDown,
    Clock,
    Sparkle,
    ArrowRight,
    HelpCircle,
    CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

type FormType = "enquiry" | "project";

interface ContactFaq {
    q: string;
    a: string;
}

const faqListFallback: ContactFaq[] = [
    {
        q: "HOW CAN WE APPLY FOR AQUACONS CONSULTANCY OR DPR PREPARATION?",
        a: "You can submit your project details via the inquiry form selecting 'Project / Partnership Proposal' or directly call our Bhopal Regional HQ at 0755-4481984. Our techno-commercial team provides end-to-end support for government subsidy schemes and commercial aquaculture DPRs."
    },
    {
        q: "WHAT IS THE APPLICATION PROCESS FOR STUDENT INTERNSHIPS AT AGRIXA ACADEMY?",
        a: "Student internship programs are sponsored under the LIVOXA Foundation at AgriXa Career Academy, Bhopal. Select 'AQUATIC AgriX' in the vertical options to receive batch dates, eligibility criteria, and enrollment guidance."
    },
    {
        q: "HOW CAN DISTRIBUTORS PARTNER WITH NARIVA FOODS OR AQUATIC BIO-INPUTS?",
        a: "We welcome state-level super stockists, regional distributors, and FPO partners across Madhya Pradesh, Uttar Pradesh, Bihar, Chhattisgarh, Rajasthan, and Maharashtra. Please leave your district details in the contact message."
    },
    {
        q: "WHERE ARE YOUR PHYSICAL REGIONAL HEADQUARTERS LOCATED?",
        a: "Our primary Regional HQ is located at Shahpura Near Bansal Hospital , Bhopal 462016. Registered corporate offices operate out of Chhatarpur and Satna, supported by bio-incubation centers in Khajuraho and Kathi."
    }
];

export default function ContactPage() {
    const [activeForm, setActiveForm] = useState<FormType>("enquiry");
    const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

    const [faqList] = useCollection<ContactFaq>("faqs", { placement: "contact" }, faqListFallback);

    return (
        <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-x-hidden">

            {/* ── 1. HERO SECTION (EXACT ALIGNMENT WITH ABOUT, TEAM & NETWORK PAGES) ── */}
            <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8 font-heading">

                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                    {/* LEFT COLUMN (7 COLS): CATEGORY SUB-LABEL, HEADLINES & NARRATIVE PARAGRAPH */}
                    <div className="lg:col-span-7 space-y-3 sm:space-y-4">

                        {/* CATEGORY SUB-LABEL (EXACT MATCHING ABOUT/TEAM HERO) */}
                        <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2">
                            GET IN TOUCH & CORPORATE HEADQUARTERS
                        </div>

                        {/* LINE 1: CONNECT WITH OUR TEAM. */}
                        <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
                            Connect With Our Team.
                        </h1>

                        {/* LINE 2: DRIVING RURAL INNOVATION. */}
                        <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight sm:whitespace-nowrap">
                            Driving Rural Innovation.
                        </h2>

                        {/* METADATA SUB-TEXT */}
                        <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider pt-1 leading-normal">
                            4 REGIONAL HUBS • 13 REGISTERED OFFICES • CONSULTANCY DPR ADVISORY • 24/7 SUPPORT
                        </p>

                        {/* NARRATIVE TEXT: TEXT-JUSTIFY TO FILL FULL WIDTH */}
                        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
                            Connect directly with our corporate advisory, bio-input R&D, commercial aquaculture consultancy, FMCG distribution, and AgriXa student internship teams across India.
                        </p>

                    </div>

                    {/* RIGHT COLUMN (5 COLS): CROPPED PNG HERO IMAGE CONTAINER */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
                        <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
                            <img
                                src="/about_us.png"
                                alt="Aquatic Nature Corporate Advisory"
                                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
                            />
                        </div>
                    </div>

                </div>

                {/* ── QUICK CONTACT ACTION SNAPSHOT BAR (MATCHING ABOUT PAGE) ── */}
                <div className="py-2 sm:py-3 mt-8 sm:mt-12 font-mono">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-[15px] border border-foreground/10">

                        <a href="tel:07554481984" className="group hover:text-[#A8D0A6] transition-colors">
                            <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest flex items-center gap-1.5">
                                <Phone className="w-3 h-3 text-[#A8D0A6]" /> DIRECT HELPLINE
                            </span>
                            <span className="text-xs sm:text-sm font-black uppercase text-foreground group-hover:text-[#A8D0A6]">0755-4481984</span>
                        </a>

                        <a href="mailto:support@aquaticnature.in" className="group hover:text-[#A8D0A6] transition-colors">
                            <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest flex items-center gap-1.5">
                                <Mail className="w-3 h-3 text-[#A8D0A6]" /> EMAIL INQUIRIES
                            </span>
                            <span className="text-xs sm:text-sm font-black uppercase text-foreground group-hover:text-[#A8D0A6] truncate block">support@aquaticnature.in</span>
                        </a>

                        <div>
                            <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest flex items-center gap-1.5">
                                <Clock className="w-3 h-3 text-[#A8D0A6]" /> WORKING HOURS
                            </span>
                            <span className="text-xs sm:text-sm font-black uppercase text-[#A8D0A6]">MON - SAT (09:30 - 18:30)</span>
                        </div>

                        <div>
                            <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest flex items-center gap-1.5">
                                <MapPin className="w-3 h-3 text-[#A8D0A6]" /> PAN-INDIA OFFICES
                            </span>
                            <Link href="/network" className="text-xs sm:text-sm font-black uppercase text-foreground hover:text-[#87CEFA] flex items-center gap-1">
                                <span>VIEW 13 HUBS</span> <ArrowRight className="w-3.5 h-3.5 text-[#87CEFA]" />
                            </Link>
                        </div>

                    </div>
                </div>

            </section>

            {/* ── 2. LANDING PAGE CONTACT SECTION (100% EXACT LANDING PAGE CONTACT.TSX DESIGN) ── */}
            <section id="contact" className="py-12 lg:py-20 bg-background relative overflow-hidden font-heading border-t border-foreground/10">
                <div className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 space-y-12">

                    {/* ── TOP SECTION HEADER BAR: ALL CONTACT DETAILS & BUTTONS ── */}
                    <div className="space-y-8 pb-8 border-b border-foreground/10">

                        {/* Header Title & Subtext */}
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                            <div className="space-y-3 max-w-2xl">
                                <div className="flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-[#A8D0A6]" />
                                    <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-foreground/50 uppercase">CONTACT US & HEADQUARTERS</span>
                                </div>

                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="text-3xl lg:text-5xl font-black tracking-tight text-foreground leading-tight uppercase font-hero-heading"
                                >
                                    Get in Touch With <span className="text-[#87CEFA] italic font-light lowercase font-sans">AQUATIC Nature</span>
                                </motion.h2>

                                <p className="text-foreground/80 font-medium text-xs sm:text-sm leading-relaxed font-mono ">
                                    Have questions about our verticals, DPR consultancy, bio-inputs, aquaculture services, or food processing unit? We are here to help.
                                </p>
                            </div>

                            {/* Direct Action Pill Buttons */}
                            <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono">
                                <a
                                    href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-background font-black text-xs hover:opacity-90 transition-all shadow-md uppercase tracking-wider"
                                >
                                    <MapPin className="w-4 h-4 text-[#87CEFA]" /> Google Map Location <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                                </a>

                                <a
                                    href="https://wa.me/9107554481984"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#A8D0A6] text-[#101827] font-black text-xs hover:bg-[#96c494] transition-all shadow-md uppercase tracking-wider"
                                >
                                    <MessageCircle className="w-4 h-4 fill-[#101827]" /> WhatsApp Support
                                </a>
                            </div>
                        </div>

                        {/* 3 Contact Details Grid across Header */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 font-mono">

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 flex items-center justify-center shrink-0 text-[#101827] dark:text-[#A8D0A6]">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Office Address</span>
                                    <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug ">
                                        Shahpura Near Bansal Hospital , Bhopal 462016
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#87CEFA]/20 border border-[#87CEFA]/40 flex items-center justify-center shrink-0 text-[#87CEFA]">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Phone Number</span>
                                    <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                                        0755-4481984
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 flex items-center justify-center shrink-0 text-[#101827] dark:text-[#A8D0A6]">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Email Address</span>
                                    <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                                        support@aquaticnature.in
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>

                    {/* ── MAIN 2-COLUMN GRID: GOOGLE MAP ON LEFT, TABBED FORMS ON RIGHT ── */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch font-mono">

                        {/* Left Side (6 Cols): Interactive Google Map */}
                        <div className="lg:col-span-6 w-full min-h-[420px] lg:min-h-[500px] rounded-[15px] overflow-hidden border border-foreground/15 relative bg-black shadow-xl">
                            <iframe
                                title="AQUATIC Nature Bhopal Headquarters Map"
                                src="https://maps.google.com/maps?q=Bansal%20Hospital,%20Shahpura,%20Bhopal,%20Madhya%20Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                className="w-full h-full min-h-[420px] lg:min-h-[500px] border-0"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                            <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md border border-foreground/15 px-4 py-2 rounded-full pointer-events-none flex items-center gap-2 shadow-md">
                                <MapPin className="w-4 h-4 text-[#87CEFA]" />
                                <span className="text-xs font-mono font-bold text-foreground uppercase">Bhopal Headquarters Map</span>
                            </div>
                        </div>

                        {/* Right Side (6 Cols): Interactive Tabbed Form */}
                        <div className="lg:col-span-6 w-full space-y-6 flex flex-col justify-center">

                            {/* Form Mode Selector Tabs */}
                            <div className="flex items-center p-1 bg-foreground/5 border border-foreground/10 rounded-full w-fit">
                                <button
                                    onClick={() => setActiveForm("enquiry")}
                                    className={`px-6 py-2.5 rounded-full text-xs font-mono font-black tracking-wider uppercase transition-all ${activeForm === "enquiry" ? "bg-[#A8D0A6] text-[#101827] shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
                                >
                                    General Enquiry
                                </button>
                                <button
                                    onClick={() => setActiveForm("project")}
                                    className={`px-6 py-2.5 rounded-full text-xs font-mono font-black tracking-wider uppercase transition-all ${activeForm === "project" ? "bg-[#A8D0A6] text-[#101827] shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
                                >
                                    Project / Partnership Proposal
                                </button>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeForm}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {activeForm === "enquiry" ? <EnquiryForm /> : <ProjectForm />}
                                </motion.div>
                            </AnimatePresence>

                        </div>

                    </div>

                </div>
            </section>

            {/* ── 3. FREQUENTLY ASKED QUESTIONS (ACCORDION) ── */}
            <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-12 sm:py-20 border-t border-foreground/15 font-heading">

                {/* LANDING PAGE HEADER BAR */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-foreground/15 mb-8">
                    <div className="max-w-[600px] space-y-3">
                        <div className="flex items-center gap-2 mb-1">
                            <HelpCircle className="w-4 h-4 text-[#A8D0A6]" />
                            <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase font-mono">
                                HELP DESK & FAQ
                            </span>
                        </div>
                        <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tighter leading-tight font-hero-heading">
                            Frequently <span className="text-[#87CEFA] italic font-light lowercase font-sans">Asked </span> Questions
                        </h2>
                        <p className="text-xs lg:text-sm text-foreground/60 leading-relaxed font-mono font-medium ">
                            Quick answers regarding DPR consultancy, student internships, bio-inputs, and FMCG dealerships.
                        </p>
                    </div>

                    <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0 font-mono">
                        <p className="text-xs sm:text-sm text-foreground/80 italic font-light leading-relaxed">
                            “Have specific technical questions about government schemes or bio-hatchery setup? Explore answers below or call our help desk.”
                        </p>
                    </div>
                </div>

                {/* ACCORDION ROWS */}
                <div className="border-t border-foreground/15 font-mono">
                    {faqList.map((faq, idx) => {
                        const isOpen = openFaqIdx === idx;
                        return (
                            <div
                                key={idx}
                                className={`transition-all duration-300 border-b border-foreground/15 ${isOpen ? "bg-foreground/[0.03]" : "bg-transparent hover:bg-foreground/[0.015]"
                                    }`}
                            >
                                <div
                                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                                    className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer"
                                >
                                    <h3 className="text-sm sm:text-base font-black font-heading text-foreground leading-snug">
                                        {faq.q}
                                    </h3>
                                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform shrink-0 ${isOpen ? "rotate-180 bg-[#A8D0A6] text-[#101827] border-[#A8D0A6]" : "border-foreground/20 text-foreground"
                                        }`}>
                                        <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden px-5 sm:px-6 pb-6 text-xs text-foreground/80 leading-relaxed uppercase font-medium border-t border-foreground/5 pt-3 text-justify"
                                        >
                                            {faq.a}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

            </section>

            {/* ── 4. CTA BANNER ── */}
            <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6 font-mono">
                <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
                    <div className="space-y-2">
                        <h3 className="text-xl sm:text-3xl font-black font-heading text-[#A8D0A6]">Ready To Start Your Project?</h3>
                        <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold tracking-wider max-w-xl leading-relaxed">
                            Explore our Pan-India operational map or connect with our Bhopal Regional Office.
                        </p>
                    </div>
                    <Link
                        href="/network"
                        className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-lg shrink-0 flex items-center justify-center gap-2 text-center"
                    >
                        <span>VIEW NETWORK MAP</span> <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

        </main>
    );
}

/** Shared submit helper for the two contact forms. */
async function postEnquiry(payload: Record<string, string>, kind: "enquiry" | "project") {
    const res = await fetch("/api/submissions/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...payload }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body?.error || "Something went wrong. Please try again.");
    return body;
}

function EnquiryForm() {
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setSending(true);
        const data = new FormData(e.currentTarget);
        try {
            await postEnquiry({
                name: String(data.get("name") ?? ""),
                email: String(data.get("email") ?? ""),
                phone: String(data.get("phone") ?? ""),
                city: String(data.get("city") ?? ""),
                subject: String(data.get("subject") ?? ""),
                message: String(data.get("message") ?? ""),
            }, "enquiry");
            setSubmitted(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
        } finally {
            setSending(false);
        }
    };

    if (submitted) {
        return (
            <div className="p-8 rounded-[15px] bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 font-mono">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="text-xl font-black font-heading text-emerald-900 dark:text-emerald-300">Thank You!</h4>
                <p className="text-xs text-emerald-800 dark:text-emerald-200 ">
                    Your general inquiry has been received. Our team will get back to you shortly.
                </p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2 rounded-full bg-emerald-600 text-white font-mono font-bold text-xs uppercase"
                >
                    Send Another Message
                </button>
            </div>
        );
    }

    return (
        <form className="space-y-4 font-mono" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input name="name" placeholder="Full Name" icon={<User className="w-4 h-4 text-foreground/50" />} required />
                <Input name="email" placeholder="Email Address" type="email" icon={<Mail className="w-4 h-4 text-foreground/50" />} required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input name="phone" placeholder="Phone / WhatsApp Number" type="tel" icon={<Phone className="w-4 h-4 text-foreground/50" />} required />
                <Input name="city" placeholder="City / District" icon={<MapPin className="w-4 h-4 text-foreground/50" />} required />
            </div>

            {/* Subject Dropdown */}
            <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 pointer-events-none">
                    <Building2 className="w-4 h-4" />
                </div>
                <select
                    name="subject"
                    className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-10 text-xs font-semibold text-foreground focus:outline-none focus:border-[#A8D0A6] appearance-none cursor-pointer uppercase"
                    defaultValue=""
                    required
                >
                    <option value="" disabled>Subject (Vertical of Interest)</option>
                    <option value="aquacons">AQUACONS (Consultancy & DPR Planning)</option>
                    <option value="agrix">AQUATIC AgriX (Internships & Youth Skill Training)</option>
                    <option value="bioinput">AQUATIC Nature Bio Input (Soil Diagnostics & Organic Fertilizers)</option>
                    <option value="aquacare">AQUATIC AquaCare (Aquarium Design, Maintenance & Biofloc)</option>
                    <option value="mahima">Mahima ALF Enterprises (Women Food Processing Unit)</option>
                    <option value="finance">AQUATIC Finance Development (SHG & Rural Credit Support)</option>
                    <option value="general">General Corporate Enquiry</option>
                </select>
                <ChevronDown className="w-4 h-4 text-foreground/50 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Message Field */}
            <div className="relative">
                <textarea
                    name="message"
                    required
                    placeholder="How can AQUATIC Nature help you?"
                    rows={4}
                    className="w-full bg-background border border-foreground/15 rounded-[15px] p-4 text-xs font-medium text-foreground focus:outline-none focus:border-[#A8D0A6] transition-colors resize-none placeholder:text-foreground/50 uppercase"
                />
            </div>

            {error && (
                <p className="text-[11px] font-mono text-red-500 font-bold">{error}</p>
            )}

            <Button type="submit" size="lg" disabled={sending} className="w-full h-13 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full text-xs font-mono font-black tracking-widest uppercase shadow-md transition-all hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100">
                {sending ? "Sending..." : <>Send Message <Send className="ml-2 w-4 h-4 stroke-[2.5]" /></>}
            </Button>
        </form>
    );
}

function ProjectForm() {
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setSending(true);
        const data = new FormData(e.currentTarget);
        try {
            await postEnquiry({
                name: String(data.get("contactPerson") ?? ""),
                email: String(data.get("email") ?? ""),
                phone: String(data.get("phone") ?? ""),
                city: String(data.get("cityState") ?? ""),
                subject: String(data.get("projectType") ?? ""),
                message: String(data.get("message") ?? ""),
            }, "project");
            setSubmitted(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
        } finally {
            setSending(false);
        }
    };

    if (submitted) {
        return (
            <div className="p-8 rounded-[15px] bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 font-mono">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="text-xl font-black font-heading text-emerald-900 dark:text-emerald-300">Proposal Received!</h4>
                <p className="text-xs text-emerald-800 dark:text-emerald-200 ">
                    Your project proposal has been received. Our consultancy team (AQUACONS) will review and respond within 24 hours.
                </p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2 rounded-full bg-emerald-600 text-white font-mono font-bold text-xs uppercase"
                >
                    Submit Another Proposal
                </button>
            </div>
        );
    }

    return (
        <form className="space-y-4 font-mono" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input name="organization" placeholder="Organization / NGO / FPO Name" icon={<Building2 className="w-4 h-4 text-foreground/50" />} required />
                <Input name="contactPerson" placeholder="Contact Person Name" icon={<User className="w-4 h-4 text-foreground/50" />} required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input name="email" placeholder="Email Address" type="email" icon={<Mail className="w-4 h-4 text-foreground/50" />} required />
                <Input name="phone" placeholder="Phone / WhatsApp Number" type="tel" icon={<Phone className="w-4 h-4 text-foreground/50" />} required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input name="cityState" placeholder="City / District / State" icon={<MapPin className="w-4 h-4 text-foreground/50" />} required />
                <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 pointer-events-none">
                        <Building2 className="w-4 h-4" />
                    </div>
                    <select
                        name="projectType"
                        className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-10 text-xs font-semibold text-foreground focus:outline-none focus:border-[#A8D0A6] appearance-none cursor-pointer uppercase"
                        defaultValue="dpr"
                        required
                    >
                        <option value="dpr">DPR Preparation & Planning</option>
                        <option value="field">Field Execution & Advisory</option>
                        <option value="csr">Corporate CSR Collaboration</option>
                        <option value="govt">Government Scheme Execution</option>
                        <option value="fpo">FPO / SHG Business Model</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-foreground/50 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
            </div>

            <div className="relative">
                <textarea
                    name="message"
                    required
                    placeholder="Describe your Project Proposal / DPR Requirements / Partnership Scope..."
                    rows={4}
                    className="w-full bg-background border border-foreground/15 rounded-[15px] p-4 text-xs font-medium text-foreground focus:outline-none focus:border-[#A8D0A6] transition-colors resize-none placeholder:text-foreground/50 uppercase"
                />
            </div>

            {error && (
                <p className="text-[11px] font-mono text-red-500 font-bold">{error}</p>
            )}

            <Button type="submit" size="lg" disabled={sending} className="w-full h-13 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full text-xs font-mono font-black tracking-widest uppercase shadow-md transition-all hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100">
                {sending ? "Submitting..." : <>Submit Project Proposal <Send className="ml-2 w-4 h-4 stroke-[2.5]" /></>}
            </Button>

            <p className="text-[11px] font-mono text-center text-foreground/60 font-bold pt-1 ">
                Our consultancy team (AQUACONS) will review and respond within 24 hours.
            </p>
        </form>
    );
}

function Input({ name, placeholder, icon, type = "text", required = false }: { name?: string, placeholder: string, icon: React.ReactNode, type?: string, required?: boolean }) {
    return (
        <div className="relative group font-mono">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 group-focus-within:text-[#A8D0A6] transition-colors">
                {icon}
            </div>
            <input
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-4 text-xs font-semibold text-foreground focus:outline-none focus:border-[#A8D0A6] transition-all placeholder:text-foreground/50 uppercase"
            />
        </div>
    );
}
