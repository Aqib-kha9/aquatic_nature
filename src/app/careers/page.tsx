"use client";

import { motion } from "framer-motion";
import { Briefcase, ArrowRight, CheckCircle2, ChevronRight, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";




const benefits = [
    "Competitive Salary & Bonuses",
    "Health Insurance Coverage",
    "Professional Development",
    "Purpose-Driven Environment",
    "Travel Allowance",
    "Paid Time Off",
];

interface JobPosition {
    id: number;
    title: string;
    department: string;
    location: string;
    type: string;
    description: string;
    requirements?: string[];
    responsibilities?: string[];
}

const openPositionsFallback: JobPosition[] = [
    {
        id: 1,
        title: "Aquaculture Specialist",
        department: "Operations",
        location: "Ranchi, Jharkhand",
        type: "Full-Time",
        description: "Looking for an experienced specialist to oversee sustainable fish farming practices and water quality management.",
        requirements: [
            "Degree in Fisheries Science, Aquaculture, or related field.",
            "3+ years of experience in commercial fish farming.",
            "Strong understanding of water quality parameters and bio-security protocols.",
            "Ability to train and manage field staff."
        ],
        responsibilities: [
            "Design and implement efficient aquaculture systems.",
            "Monitor fish health and disease management.",
            "Optimize feed formulations for maximum yield.",
            "Ensure compliance with environmental regulations."
        ]
    },
    {
        id: 2,
        title: "Rural Outreach Coordinator",
        department: "Community",
        location: "Gumla, Jharkhand",
        type: "Full-Time",
        description: "Engage with local communities, organize training programs, and facilitate our rural empowerment initiatives.",
        requirements: [
            "Bachelor's degree in Social Work, Rural Development, or related field.",
            "Excellent communication and interpersonal skills in local languages.",
            "Experience in community mobilization and grassroots project execution.",
            "Willingness to travel extensively within rural districts."
        ],
        responsibilities: [
            "Organize and conduct skill-development workshops for farmers.",
            "Act as a liaison between the company and rural communities.",
            "Monitor the impact of social initiatives and collect baseline data.",
            "Promote sustainable livelihood programs."
        ]
    },
    {
        id: 3,
        title: "Sales Exec - Seafood",
        department: "Sales",
        location: "Kolkata, West Bengal",
        type: "Full-Time",
        description: "Drive sales and expand our network of retailers and distributors for premium frozen seafood products.",
        requirements: [
            "Proven track record in B2B/FMCG sales, preferably in the food/seafood industry.",
            "Strong negotiation and networking abilities.",
            "Target-oriented mindset with excellent presentation skills.",
            "Familiarity with the Kolkata and broader West Bengal market."
        ],
        responsibilities: [
            "Identify and onboard new retail and wholesale partners.",
            "Manage client relationships and ensure high customer satisfaction.",
            "Achieve monthly sales targets and expand market share.",
            "Gather market intelligence and report on competitor activities."
        ]
    },
    {
        id: 4,
        title: "Supply Chain Manager",
        department: "Logistics",
        location: "Ranchi, Jharkhand",
        type: "Full-Time",
        description: "Optimize our cold chain logistics and ensure timely delivery of products from farms to markets.",
        requirements: [
            "Master's degree in Supply Chain Management or equivalent experience.",
            "Expertise in cold chain logistics and temperature-sensitive transport.",
            "Strong analytical and problem-solving skills.",
            "Proficiency with supply chain management software."
        ],
        responsibilities: [
            "Plan and oversee end-to-end logistics operations.",
            "Manage vendor contracts and transportation fleets.",
            "Optimize routes for cost-efficiency and timely delivery.",
            "Maintain strict quality control during transit and warehousing."
        ]
    }
];

export default function CareersPage() {
    const [openPositions] = useCollection<JobPosition>("jobs", {}, openPositionsFallback);

    return (
        <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">

            {/* ── 1. HERO SECTION ── */}
            <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* LEFT COLUMN: TAGLINE, HEADLINES */}
                    <div className="lg:col-span-8 space-y-3 sm:space-y-4">
                        {/* CATEGORY SUB-LABEL */}
                        <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2 flex items-center gap-2">
                            <Sparkles className="w-4 h-4" />
                            JOIN AQUATIC NATURE TEAM
                        </div>

                        {/* HEADLINES */}
                        <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
                            Build A Career
                        </h1>
                        <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight sm:whitespace-nowrap">
                            With Purpose.
                        </h2>

                        {/* NARRATIVE TEXT */}
                        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
                            At AQUATIC Nature Private Limited, we are not just building a business; we are building an ecosystem. Join us in our mission to transform aquaculture, empower rural communities, and deliver quality products across India and beyond.
                        </p>

                        <div className="pt-4 flex flex-col sm:flex-row gap-3">
                            <a href="#open-positions" className="px-6 py-3 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs uppercase tracking-wider transition-transform hover:scale-105 shrink-0 shadow-md text-center inline-flex items-center justify-center gap-2">
                                VIEW OPEN ROLES <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: IMAGE */}
                    <div className="lg:col-span-4 flex justify-center lg:justify-end mt-4 lg:mt-0">
                        <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] h-[300px] sm:h-[400px] rounded-[15px] border border-[#A8D0A6]/20 relative group">
                            <img
                                src="/about_us.png"
                                alt="Team collaboration"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/80 to-transparent flex items-end p-6">
                                <span className="font-mono text-xs font-black text-white uppercase tracking-widest">
                                    Empowering Tomorrow
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 2. CULTURE & BENEFITS ── */}
            <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-14 border-t border-foreground/10">
                <div className="grid md:grid-cols-2 gap-8 sm:gap-14 font-mono">

                    <div className="border-l-2 border-[#A8D0A6] pl-6 space-y-3">
                        <span className="text-[10px] font-black text-[#A8D0A6] uppercase tracking-[0.25em] block">
                            WORK CULTURE
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-black tracking-tight font-heading text-foreground">
                            Why Join Us?
                        </h2>
                        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium tracking-wide text-justify pt-1">
                            We believe our people are our greatest asset. When you join Aquatic Nature, you become part of a family dedicated to innovation, sustainability, and social impact. We offer an environment where your ideas are valued and your growth is prioritized.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 sm:mt-0">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 p-3 rounded-[10px] bg-foreground/[0.02] border border-foreground/5 hover:border-[#A8D0A6]/30 transition-all">
                                <CheckCircle2 className="w-4 h-4 text-[#A8D0A6] shrink-0 mt-0.5" />
                                <span className="text-[10px] sm:text-[11px] font-black text-foreground tracking-wider">{benefit}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ── 3. OPEN POSITIONS ── */}
            <section id="open-positions" className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-10 sm:py-16 border-t border-foreground/10 space-y-8">

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 font-mono">
                    <div>
                        <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#87CEFA] uppercase">
                            CURRENT OPPORTUNITIES
                        </span>
                        <h2 className="text-2xl sm:text-5xl font-black tracking-tight font-heading text-foreground mt-1">
                            Open Positions
                        </h2>
                    </div>

                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/50" />
                        <input
                            type="text"
                            placeholder="Search roles..."
                            className="w-full h-10 pl-9 pr-4 rounded-full border border-foreground/20 bg-background text-xs font-medium tracking-wide focus:outline-none focus:border-[#A8D0A6] transition-colors placeholder:text-foreground/30 text-foreground"
                        />
                    </div>
                </div>

                {/* Jobs Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 font-mono">
                    {openPositions.map((job) => (
                        <div
                            key={job.id}
                            className="p-6 rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6]/50 transition-all shadow-sm flex flex-col justify-between group"
                        >
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-3 py-1 rounded-full bg-[#A8D0A6]/20 text-[#101827] dark:text-[#A8D0A6] font-mono font-black text-[9px] uppercase tracking-widest">
                                        {job.department}
                                    </span>
                                    <span className="px-3 py-1 rounded-full border border-foreground/10 text-foreground/70 font-mono font-black text-[9px] uppercase tracking-widest">
                                        {job.type}
                                    </span>
                                </div>

                                <h3 className="text-xl sm:text-2xl font-black font-heading text-foreground group-hover:text-[#A8D0A6] transition-colors">{job.title}</h3>

                                <div className="flex items-center gap-2 text-[10px] font-bold text-foreground/60 tracking-wider uppercase">
                                    <Briefcase className="w-3.5 h-3.5" />
                                    <span>{job.location}</span>
                                </div>

                                <p className="text-[11px] sm:text-xs font-mono text-foreground/70 tracking-wide leading-relaxed line-clamp-3">
                                    {job.description}
                                </p>
                            </div>

                            <div className="pt-6 mt-6 border-t border-foreground/5">
                                <Link href={`/careers/${job.id}`} className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#A8D0A6] group-hover:text-emerald-500 transition-colors">
                                    APPLY NOW <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

            </section>

            {/* ── 4. GENERAL APPLICATION CTA ── */}
            <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6">
                <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
                    <div className="space-y-2 font-mono">
                        <h3 className="text-xl sm:text-3xl font-black font-heading text-[#A8D0A6]">DON'T SEE A FIT?</h3>
                        <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold tracking-wider max-w-xl leading-relaxed">
                            We are always looking for talented individuals. Send your resume to our HR team and we'll keep you in mind for future opportunities.
                        </p>
                    </div>
                    <Link
                        href="/contact"
                        className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#A8D0A6]/40 hover:bg-[#A8D0A6]/10 text-white font-mono font-black text-[10px] tracking-widest uppercase transition-colors shrink-0 flex items-center justify-center gap-2 text-center"
                    >
                        <span>SUBMIT OPEN APPLICATION</span> <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

        </main>
    );
}
