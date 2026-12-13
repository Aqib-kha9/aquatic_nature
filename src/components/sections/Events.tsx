"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Sparkles, CheckCircle2, Clock, MapPin, ArrowLeft, ArrowRight } from "lucide-react";
import { useCollection } from "@/lib/useContent";

interface ProjectItem {
   id: string | number;
   tag: string;
   title: string;
   desc: string;
   location: string;
   timeline?: string;
   img: string;
   highlights: string[];
   status?: "ongoing" | "completed";
}

const projectsFallback: ProjectItem[] = [
   {
      id: "project-ongoing-1",
      tag: "Women Livelihood",
      title: "Women Training Center – Airajpur",
      desc: "Established a Women Training Center at Airajpur, focusing on skill development, livelihood enhancement and entrepreneurship for rural women.",
      location: "Airajpur",
      timeline: "2025 – Present",
      img: "/images/project_placeholder.svg",
      highlights: ["Women Entrepreneurship", "Livelihood Training", "Skill Certification"],
      status: "ongoing"
   },
   {
      id: "project-ongoing-2",
      tag: "Government Project M&E",
      title: "Impact Assessment – Jal Jeevan Mission (Bhabhra Block)",
      desc: "Conducting a comprehensive impact assessment study in Bhabhra Block under the Jal Jeevan Mission, evaluating service delivery, community outcomes and sustainability.",
      location: "Bhabhra Block",
      timeline: "Oct 2025 – Present",
      img: "/images/project_placeholder.svg",
      highlights: ["Service Delivery Study", "Community Outcomes", "Water Sustainability"],
      status: "ongoing"
   },
   {
      id: "project-ongoing-3",
      tag: "Community Development",
      title: "Community & Rural Development Initiative – Atul Gramin Prakriti, Maihar",
      desc: "Actively working with Atul Gramin Prakriti, Maihar on community-based natural resource management and rural development activities.",
      location: "Maihar",
      timeline: "2025 – Present",
      img: "/images/project_placeholder.svg",
      highlights: ["Natural Resource Mgmt", "Rural Development", "Community Action"],
      status: "ongoing"
   },
   {
      id: "project-ongoing-4",
      tag: "Youth Internship",
      title: "Internship Certification Program",
      desc: "Launched structured Internship Certification, ensuring standardized learning outcomes, skill validation and professional recognition for participating students.",
      location: "AQUATIC AgriX",
      timeline: "Apr 2025 – Present",
      img: "/images/project_placeholder.svg",
      highlights: ["Skill Validation", "Standardized Learning", "Student Recognition"],
      status: "ongoing"
   },
   {
      id: "project-ongoing-5",
      tag: "Consultancy & DPR",
      title: "DPR Development & Project Planning",
      desc: "Currently engaged in 10 Detailed Project Report (DPR) assignments across agriculture, fisheries, livelihood and rural development sectors.",
      location: "AQUACONS",
      timeline: "2025 – Present",
      img: "/images/project_placeholder.svg",
      highlights: ["10 DPR Assignments", "Fisheries & Livelihood", "Technical Planning"],
      status: "ongoing"
   },
   {
      id: "project-ongoing-6",
      tag: "Fisheries Department",
      title: "Fisheries & Women Livelihood Impact Assessment",
      desc: "Conducting impact assessment of women livelihood activities in collaboration with the Fisheries Department, focusing on income generation, skill enhancement and sustainability.",
      location: "Fisheries Vertical",
      timeline: "Nov 2025 – Present",
      img: "/images/project_placeholder.svg",
      highlights: ["Fisheries Dept Advisory", "Income Generation", "Skill Enhancement"],
      status: "ongoing"
   },
   {
      id: "project-completed-101",
      tag: "Consultancy & DPR",
      title: "Institutional Consultancy for 15 NGOs, 10 FPOs & 20+ SHGs",
      desc: "Completed end-to-end project planning, Detailed Project Report (DPR) preparation, impact assessment, and SOP development for partner organizations.",
      location: "AQUACONS • 49+ Districts",
      timeline: "2023 – 2025",
      img: "/images/project_placeholder.svg",
      highlights: ["15 NGOs & 10 FPOs", "20+ SHGs Supported", "DPR & SOP Reporting"],
      status: "completed"
   },
   {
      id: "project-completed-102",
      tag: "Research & M&E",
      title: "23+ Baseline Survey & Impact Assessment Studies",
      desc: "Delivered evidence-based baseline surveys, mid-term reviews, and monitoring & evaluation reports across rural development and government schemes.",
      location: "Madhya Pradesh",
      timeline: "2023 – 2025",
      img: "/images/project_placeholder.svg",
      highlights: ["23+ Studies Completed", "Baseline Surveys", "Evidence-Based M&E"],
      status: "completed"
   },
   {
      id: "project-completed-103",
      tag: "Skill & Agriculture",
      title: "Natural Farming Demo Sites & Farmer Training (2,000+ Farmers)",
      desc: "Conducted field demonstrations, natural farming workshops, and capacity-building programs reaching 2,000+ farmers and 570+ students.",
      location: "AQUATIC AgriX",
      timeline: "2024 – 2025",
      img: "/images/project_placeholder.svg",
      highlights: ["2,000+ Farmers Reached", "570+ Students Trained", "Natural Farming Demos"],
      status: "completed"
   },
   {
      id: "project-completed-104",
      tag: "Sustainable Inputs",
      title: "Bundelkhand Bio-Input & Soil Health Program",
      desc: "Supplied eco-friendly bio-inputs, organic soil conditioners, and soil testing guidance to improve crop productivity across the Bundelkhand belt.",
      location: "Bundelkhand Region",
      timeline: "Sep 2024 – 2025",
      img: "/images/project_placeholder.svg",
      highlights: ["Organic Bio-Inputs", "Soil Health Guidance", "Improved Crop Yields"],
      status: "completed"
   },
   {
      id: "project-completed-105",
      tag: "Women Enterprise",
      title: "Mahima ALF Women-Led Food Processing Launch (7+ Products)",
      desc: "Established women-led food processing operations and launched 7+ nutritious, hygienic value-added food products with market linkages.",
      location: "Bhopal, MP",
      timeline: "2025",
      img: "/images/project_placeholder.svg",
      highlights: ["7+ Food Products", "Women-Led Unit", "Nutrition & Packaging"],
      status: "completed"
   },
   {
      id: "project-completed-106",
      tag: "Aquatic Solutions",
      title: "950+ Aquarium Design & Aquatic Health Installations",
      desc: "Completed 950+ custom aquarium design, installation, maintenance, and aquatic health advisory projects for homes, offices, and institutions.",
      location: "AQUATIC AquaCare",
      timeline: "Jan 2024 – 2025",
      img: "/images/project_placeholder.svg",
      highlights: ["950+ Services Delivered", "Homes & Institutions", "Aquatic Health Care"],
      status: "completed"
   }
];

interface GrowthStoryEvent {
   year: string;
   title: string;
   desc: string;
}

const growthStoryFallback: GrowthStoryEvent[] = [
   {
      year: "2023",
      title: "Company Incorporated",
      desc: "AQUATIC Nature Private Limited was formally incorporated with a vision to work in agriculture, aquaculture and rural development."
   },
   {
      year: "September 2023",
      title: "AQUACONS Launched",
      desc: "First subsidiary unit AQUACONS established to provide consultancy services for NGOs, FPOs, SHGs and development projects."
   },
   {
      year: "January 2024",
      title: "AQUATIC AquaCare Established",
      desc: "Started AQUATIC AquaCare to deliver complete aquarium services including design, manufacturing, maintenance and aquatic health solutions."
   },
   {
      year: "September 2024",
      title: "AQUATIC Nature Bio Input Established",
      desc: "Launched agriculture bio-input supply unit to support sustainable farming practices, especially in the Bundelkhand region."
   },
   {
      year: "April 2025",
      title: "AQUATIC AgriX Launched",
      desc: "Student internship and training vertical AQUATIC AgriX established to promote skill development and practical exposure for youth and farmers."
   },
   {
      year: "December 2025",
      title: "AQUATIC Finance Development Initiated",
      desc: "Started financial and livelihood support services for SHGs, women entrepreneurs and rural enterprises."
   }
];

export default function Events() {
   const [projectTab, setProjectTab] = useState<"ongoing" | "completed">("ongoing");
   const [activeStep, setActiveStep] = useState(0);
   const mobileTimelineRef = useRef<HTMLDivElement>(null);
   const { scrollYProgress: mobileScrollProgress } = useScroll({
      target: mobileTimelineRef,
      offset: ["start 65%", "end 85%"]
   });
   const mobileScaleY = useSpring(mobileScrollProgress, {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001
   });

   const [eventsDocs] = useCollection<{
      payload?: {
         header?: {
            eyebrow?: string;
            headingLine1?: string;
            completedHeadingLine1?: string;
            headingLine2?: string;
         };
         projects?: ProjectItem[];
         completedProjects?: ProjectItem[];
      };
   }>("sections", { page: "home", section: "events" }, []);
   const eventsPayload = eventsDocs[0]?.payload;
   const eventsHeader = eventsPayload?.header;

   const [projectDocs] = useCollection<ProjectItem>("projects", undefined, projectsFallback);
   const ongoingProjects: ProjectItem[] = projectDocs.filter((p) => p.status !== "completed");
   const completedProjects: ProjectItem[] = projectDocs.filter((p) => p.status === "completed");
   const visibleProjects = projectTab === "ongoing" ? ongoingProjects : completedProjects;

   const [timelineDocs] = useCollection<GrowthStoryEvent & { date?: string }>("timelineEvents", { placement: "home" }, []);
   const growthStory: GrowthStoryEvent[] =
      timelineDocs.length > 0
         ? timelineDocs.map((d) => ({ year: d.year, title: d.title, desc: d.desc }))
         : growthStoryFallback;
   const safeStep = Math.min(activeStep, Math.max(growthStory.length - 1, 0));
   const activeMilestone = growthStory[safeStep] ?? growthStoryFallback[0];
   const journeyProgress = growthStory.length > 1 ? safeStep / (growthStory.length - 1) : 1;

   // Build a smooth horizontal S-wave SVG path across all milestones (800x120 viewBox)
   const totalSteps = Math.max(growthStory.length, 2);
   const stepX = (i: number) => ((i + 0.5) / totalSteps) * 800;
   const stepY = (i: number) => (i % 2 === 0 ? 34 : 86);
   const wavePath = growthStory
      .map((_, i) => {
         const x = stepX(i);
         const y = stepY(i);
         if (i === 0) return `M ${x} ${y}`;
         const px = stepX(i - 1);
         const py = stepY(i - 1);
         const mx = (px + x) / 2;
         return `C ${mx} ${py}, ${mx} ${y}, ${x} ${y}`;
      })
      .join(" ");

   return (
      <div id="projects" className="w-full font-heading">

         {/* ── SECTION 1: ONGOING & COMPLETED PROJECTS ── */}
         <section className="relative w-full py-16 lg:py-28 bg-background overflow-hidden border-t border-foreground/5">
            <div className="container mx-auto px-2 max-w-[1400px]">

               {/* Header + Ongoing / Completed Toggle */}
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-8 mb-10 lg:mb-16">
                  <div className="flex flex-col items-start space-y-3">
                     <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
                        <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">{eventsHeader?.eyebrow ?? "PROJECTS & PROGRAMS"}</span>
                     </div>
                     <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
                        {projectTab === "ongoing"
                           ? (eventsHeader?.headingLine1 ?? "Ongoing Projects")
                           : (eventsHeader?.completedHeadingLine1 ?? "Completed Projects")} <br />
                        <span className="text-brand-secondary italic font-light">{eventsHeader?.headingLine2 ?? "& Strategic Activities"}</span>
                     </h2>
                  </div>

                  {/* Total Projects Count Badge + Ongoing / Completed Switcher */}
                  <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
                     <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-[10px] font-mono font-bold uppercase tracking-wider text-foreground/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                        {projectTab === "ongoing"
                           ? "10+ Active Projects Total • Showing 6 Key Highlights"
                           : "23+ Completed Projects Total • Showing 6 Key Highlights"}
                     </span>

                     <div className="inline-flex items-center p-1.5 rounded-full bg-foreground/[0.04] border border-foreground/10">
                        <button
                           type="button"
                           onClick={() => setProjectTab("ongoing")}
                           className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                              projectTab === "ongoing"
                                 ? "bg-brand-primary text-brand-on-primary shadow-sm"
                                 : "text-foreground/60 hover:text-foreground"
                           }`}
                        >
                           Ongoing ({ongoingProjects.length})
                        </button>
                        <button
                           type="button"
                           onClick={() => setProjectTab("completed")}
                           className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                              projectTab === "completed"
                                 ? "bg-brand-secondary text-brand-on-primary shadow-sm"
                                 : "text-foreground/60 hover:text-foreground"
                           }`}
                        >
                           Completed ({completedProjects.length})
                        </button>
                     </div>
                  </div>
               </div>

               {/* Harmonized Projects Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {visibleProjects.map((p, i) => (
                     <motion.div
                        key={`${projectTab}-${p.id}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        className="group flex flex-col justify-between rounded-[15px] bg-background border border-foreground/10 hover:border-brand-primary hover:shadow-xl transition-all duration-300 overflow-hidden p-5 space-y-4"
                     >
                        <div className="space-y-4">
                           <div className="relative w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-foreground/10 bg-foreground/5">
                              <Image
                                 src={p.img || "/images/project_placeholder.svg"}
                                 alt={p.title}
                                 fill
                                 sizes="(max-width: 768px) 100vw, 33vw"
                                 className="object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
                                 <span className="px-3 py-1 bg-background/90 backdrop-blur-md text-brand-dark text-[10px] font-mono font-black tracking-wider uppercase rounded-full border border-foreground/10 shadow-sm">
                                    {p.tag}
                                 </span>
                              </div>
                           </div>

                           <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-mono font-bold text-foreground/60 flex items-center gap-1.5 uppercase">
                                 <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0" /> {p.location}
                              </span>
                              <div className="flex items-center gap-2 shrink-0">
                                 {p.timeline && (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-foreground/55">
                                       <Clock className="w-3 h-3 text-brand-primary" />
                                       {p.timeline}
                                    </span>
                                 )}
                                 <span
                                    className={`text-[9px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full text-brand-on-primary shadow-sm ${
                                       projectTab === "completed" ? "bg-brand-secondary" : "bg-brand-primary"
                                    }`}
                                 >
                                    {projectTab === "completed" ? "Completed" : "Active"}
                                 </span>
                              </div>
                           </div>

                           <h3 className="text-base sm:text-lg font-extrabold text-foreground leading-tight group-hover:text-brand-secondary transition-colors">
                              {p.title}
                           </h3>

                           <p className="text-xs text-foreground/75 leading-relaxed font-medium">
                              {p.desc}
                           </p>

                           <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-foreground/10">
                              {p.highlights.map((h, idx) => (
                                 <span key={idx} className="text-[10px] font-semibold text-foreground/80 bg-foreground/5 border border-foreground/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-brand-primary" />
                                    <span>{h}</span>
                                 </span>
                              ))}
                           </div>
                        </div>
                     </motion.div>
                  ))}
               </div>
            </div>
         </section>

         {/* ── SECTION 2: OUR GROWTH STORY (Compact Interactive Winding Journey Roadmap) ── */}
         <section className="relative w-full py-12 lg:py-16 bg-background overflow-hidden border-t border-foreground/5">
            <div className="container mx-auto px-2 max-w-[1400px]">

               {/* Section Header */}
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 lg:gap-6 mb-8 lg:mb-10">
                  <div className="flex flex-col items-start space-y-2">
                     <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-brand-primary" />
                        <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">COMPANY MILESTONES & ROADMAP</span>
                     </div>
                     <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-foreground leading-[1.08]">
                        Our Growth Story <br />
                        <span className="text-brand-secondary italic font-light">From 2023 to Present</span>
                     </h2>
                  </div>
                  <div className="border-l-2 border-brand-primary pl-4 max-w-md">
                     <p className="text-xs text-foreground/75 leading-relaxed font-light italic">
                        Interactive chronological journey of AQUATIC Nature Private Limited expanding across 6 key business verticals.
                     </p>
                  </div>
               </div>

               {/* ── DESKTOP: Winding Horizontal Journey Map (8 Stops, Zero Vertical Bloat) ── */}
               <div className="hidden lg:block relative mb-6 pt-16 pb-16">
                  <div className="relative h-[120px] w-full">
                     {/* SVG Winding Track */}
                     <svg
                        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                        preserveAspectRatio="none"
                        viewBox="0 0 800 120"
                     >
                        <defs>
                           <linearGradient id="journey-wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="var(--brand-primary)" />
                              <stop offset="50%" stopColor="var(--brand-secondary)" />
                              <stop offset="100%" stopColor="var(--brand-primary)" />
                           </linearGradient>
                        </defs>

                        {/* Dashed Base Road */}
                        <path
                           d={wavePath}
                           stroke="rgba(168, 208, 166, 0.28)"
                           strokeWidth="3"
                           strokeDasharray="6 6"
                           fill="none"
                           strokeLinecap="round"
                        />

                        {/* Animated Active Journey Progress Path */}
                        <motion.path
                           d={wavePath}
                           stroke="url(#journey-wave-gradient)"
                           strokeWidth="4"
                           fill="none"
                           strokeLinecap="round"
                           initial={{ pathLength: 0 }}
                           animate={{ pathLength: journeyProgress }}
                           transition={{ duration: 0.45, ease: "easeOut" }}
                        />
                     </svg>

                     {/* Clickable Journey Nodes */}
                     {growthStory.map((item, idx) => {
                        const isTop = idx % 2 === 0;
                        const isActive = safeStep === idx;
                        const isReached = idx <= safeStep;
                        const leftPct = ((idx + 0.5) / growthStory.length) * 100;
                        const topPct = isTop ? (34 / 120) * 100 : (86 / 120) * 100;

                        return (
                           <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveStep(idx)}
                              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                              className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-10"
                           >
                              {/* Alternating Label Above (Even) or Below (Odd) */}
                              <div
                                 className={`absolute left-1/2 -translate-x-1/2 w-[210px] text-center transition-all duration-300 ${
                                    isTop ? "bottom-full mb-3" : "top-full mt-3"
                                 }`}
                              >
                                 <span
                                    className={`inline-block text-[9px] font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1 transition-colors ${
                                       isActive
                                          ? "bg-brand-primary text-brand-on-primary shadow-sm"
                                          : isReached
                                          ? "bg-brand-secondary/20 text-foreground"
                                          : "bg-foreground/5 text-foreground/50"
                                    }`}
                                 >
                                    {item.year}
                                 </span>
                                 <p
                                    className={`text-[11px] font-extrabold leading-tight line-clamp-2 transition-colors ${
                                       isActive
                                          ? "text-foreground"
                                          : "text-foreground/55 group-hover:text-foreground"
                                    }`}
                                 >
                                    {item.title}
                                 </p>
                              </div>

                              {/* Glowing Milestone Stop Marker */}
                              <div
                                 className={`relative w-9 h-9 rounded-full flex items-center justify-center font-mono text-[11px] font-black transition-all duration-300 border-2 ${
                                    isActive
                                       ? "bg-brand-primary border-brand-dark text-brand-on-primary scale-115 shadow-lg shadow-brand-primary/40"
                                       : isReached
                                       ? "bg-background border-brand-primary text-foreground shadow-sm"
                                       : "bg-background border-foreground/20 text-foreground/45 group-hover:border-brand-secondary"
                                 }`}
                              >
                                 {isActive && (
                                    <span className="absolute inset-0 rounded-full bg-brand-primary animate-ping opacity-30" />
                                 )}
                                 <span className="relative z-10">{String(idx + 1).padStart(2, "0")}</span>
                              </div>
                           </button>
                        );
                     })}
                  </div>
               </div>

               {/* ── MOBILE / TABLET: Original Vertical Scroll-Drawn Zig-Zag Journey ── */}
               <div ref={mobileTimelineRef} className="lg:hidden relative">
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                     <defs>
                        <linearGradient id="mobile-zigzag-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                           <stop offset="0%" stopColor="var(--brand-primary)" />
                           <stop offset="50%" stopColor="var(--brand-secondary)" />
                           <stop offset="100%" stopColor="var(--brand-primary)" />
                        </linearGradient>
                     </defs>
                     <path
                        d="M 5 1 Q 12 7, 5 13 T 5 25 T 5 37 T 5 49 T 5 61 T 5 73 T 5 85 T 5 97"
                        stroke="rgba(168, 208, 166, 0.2)"
                        strokeWidth="2.5"
                        fill="none"
                        strokeLinecap="round"
                     />
                     <motion.path
                        d="M 5 1 Q 12 7, 5 13 T 5 25 T 5 37 T 5 49 T 5 61 T 5 73 T 5 85 T 5 97"
                        stroke="url(#mobile-zigzag-gradient)"
                        strokeWidth="2.5"
                        fill="none"
                        strokeLinecap="round"
                        style={{ pathLength: mobileScaleY }}
                     />
                  </svg>

                  <div className="space-y-6 relative z-10">
                     {growthStory.map((item, idx) => (
                        <motion.div
                           key={idx}
                           initial={{ opacity: 0, y: 20 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.4, delay: idx * 0.04 }}
                           className="flex flex-col items-start gap-2 relative pl-9"
                        >
                           <div className="absolute left-3.5 -translate-x-1/2 top-2 w-5 h-5 rounded-full bg-background border-2 border-brand-primary flex items-center justify-center shadow-md z-20">
                              <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                           </div>

                           <div className="w-full space-y-2 p-2 group">
                              <div className="flex items-center gap-2">
                                 <span className="bg-brand-primary text-brand-on-primary text-[10px] font-mono font-black uppercase tracking-widest px-3 py-0.5 rounded-full shadow-sm">
                                    {item.year}
                                 </span>
                                 <span className="text-[10px] font-mono font-black text-brand-secondary uppercase tracking-wider">
                                    Step {String(idx + 1).padStart(2, "0")}
                                 </span>
                              </div>

                              <div className="space-y-1">
                                 <h3 className="text-base font-black text-foreground tracking-tight group-hover:text-brand-secondary transition-colors leading-tight">
                                    {item.title}
                                 </h3>
                                 <p className="text-xs text-foreground/80 leading-relaxed font-medium">
                                    {item.desc}
                                 </p>
                              </div>
                           </div>
                        </motion.div>
                     ))}
                  </div>
               </div>

               {/* ── DESKTOP ACTIVE MILESTONE SPOTLIGHT CARD ── */}
               <div className="hidden lg:block rounded-[15px] border border-brand-primary/40 bg-foreground/[0.02] p-6 shadow-sm">
                  <AnimatePresence mode="wait">
                     <motion.div
                        key={safeStep}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-5"
                     >
                        <div className="space-y-2 max-w-3xl">
                           <div className="flex flex-wrap items-center gap-2.5">
                              <span className="bg-brand-primary text-brand-on-primary text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full">
                                 {activeMilestone.year}
                              </span>
                              <span className="text-[10px] sm:text-xs font-mono font-black text-brand-secondary uppercase tracking-wider">
                                 Milestone {String(safeStep + 1).padStart(2, "0")} / {String(growthStory.length).padStart(2, "0")}
                              </span>
                           </div>
                           <h3 className="text-lg sm:text-2xl font-black text-foreground tracking-tight leading-snug">
                              {activeMilestone.title}
                           </h3>
                           <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
                              {activeMilestone.desc}
                           </p>
                        </div>

                        {/* Prev / Next Journey Controls */}
                        <div className="flex items-center gap-2.5 shrink-0">
                           <button
                              type="button"
                              onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                              disabled={safeStep === 0}
                              aria-label="Previous milestone"
                              className="w-10 h-10 rounded-full border border-foreground/15 flex items-center justify-center text-foreground hover:bg-brand-primary hover:text-brand-on-primary hover:border-brand-primary transition-all disabled:opacity-30 disabled:pointer-events-none"
                           >
                              <ArrowLeft className="w-4 h-4" />
                           </button>
                           <button
                              type="button"
                              onClick={() => setActiveStep((s) => Math.min(growthStory.length - 1, s + 1))}
                              disabled={safeStep === growthStory.length - 1}
                              aria-label="Next milestone"
                              className="px-4 h-10 rounded-full bg-brand-primary hover:bg-brand-hover text-brand-on-primary flex items-center gap-2 text-xs font-black uppercase tracking-wider transition-all shadow-sm disabled:opacity-35 disabled:pointer-events-none"
                           >
                              <span>Next Stop</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                           </button>
                        </div>
                     </motion.div>
                  </AnimatePresence>
               </div>

            </div>
         </section>

      </div>
   );
}
