"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2, Clock, MapPin, ChevronRight, TrendingUp, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface OngoingProject {
   id: number;
   tag: string;
   title: string;
   desc: string;
   location: string;
   img: string;
   highlights: string[];
}

const ongoingProjectsFallback: OngoingProject[] = [
   {
      id: 1,
      tag: "Women Livelihood",
      title: "Women Training Center – Airajpur",
      desc: "Established a Women Training Center at Airajpur, focusing on skill development, livelihood enhancement and entrepreneurship for rural women.",
      location: "Airajpur",
      img: "/Incubation Center/Picture147.jpg",
      highlights: ["Women Entrepreneurship", "Livelihood Training", "Skill Certification"]
   },
   {
      id: 2,
      tag: "Government Project M&E",
      title: "Impact Assessment – Jal Jeevan Mission (Bhabhra Block)",
      desc: "Conducting a comprehensive impact assessment study in Bhabhra Block under the Jal Jeevan Mission, evaluating service delivery, community outcomes and sustainability.",
      location: "Bhabhra Block",
      img: "/AQUACONS Baseline Survey & Monitoring/Picture14.jpg",
      highlights: ["Service Delivery Study", "Community Outcomes", "Water Sustainability"]
   },
   {
      id: 3,
      tag: "Community Development",
      title: "Community & Rural Development Initiative – Atul Gramin Prakriti, Maihar",
      desc: "Actively working with Atul Gramin Prakriti, Maihar on community-based natural resource management and rural development activities.",
      location: "Maihar",
      img: "/Farmer Traning & Visit/Picture152.jpg",
      highlights: ["Natural Resource Mgmt", "Rural Development", "Community Action"]
   },
   {
      id: 4,
      tag: "Youth Internship",
      title: "Internship Certification Program",
      desc: "Launched structured Internship Certification, ensuring standardized learning outcomes, skill validation and professional recognition for participating students.",
      location: "AQUATIC AgriX",
      img: "/Agri ex (Farmer Natural Farming traning)/Picture26.jpg",
      highlights: ["Skill Validation", "Standardized Learning", "Student Recognition"]
   },
   {
      id: 5,
      tag: "Consultancy & DPR",
      title: "DPR Development & Project Planning",
      desc: "Currently engaged in 10 Detailed Project Report (DPR) assignments across agriculture, fisheries, livelihood and rural development sectors.",
      location: "AQUACONS",
      img: "/AQUACONS Baseline Survey & Monitoring/Picture15.jpg",
      highlights: ["10 DPR Assignments", "Fisheries & Livelihood", "Technical Planning"]
   },
   {
      id: 6,
      tag: "Fisheries Department",
      title: "Fisheries & Women Livelihood Impact Assessment",
      desc: "Conducting impact assessment of women livelihood activities in collaboration with the Fisheries Department, focusing on income generation, skill enhancement and sustainability.",
      location: "Fisheries Vertical",
      img: "/Fisheries Tranning/Picture103.jpg",
      highlights: ["Fisheries Dept Advisory", "Income Generation", "Skill Enhancement"]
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
      year: "2024",
      title: "Brand Identity Updated",
      desc: "Company logo and brand identity were redesigned to reflect growth, innovation and ecosystem-based development approach."
   },
   {
      year: "April 2025",
      title: "AQUATIC AgriX Launched",
      desc: "Student internship and training vertical AQUATIC AgriX established to promote skill development and practical exposure for youth and farmers."
   },
   {
      year: "September 2025",
      title: "Mahima ALF Enterprises Started",
      desc: "Women-led food processing unit launched, focusing on nutritious, value-added food products and rural livelihoods."
   },
   {
      year: "December 2025",
      title: "AQUATIC Finance Development Initiated",
      desc: "Started financial and livelihood support services for SHGs, women entrepreneurs and rural enterprises."
   }
];

export default function Events() {
   const timelineRef = useRef<HTMLDivElement>(null);
   const { scrollYProgress } = useScroll({
      target: timelineRef,
      offset: ["start 65%", "end 85%"]
   });

   const scaleY = useSpring(scrollYProgress, {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001
   });

   const [eventsDocs] = useCollection<{
      payload?: {
         header?: { eyebrow?: string; headingLine1?: string; headingLine2?: string };
         projects?: OngoingProject[];
      };
   }>("sections", { page: "home", section: "events" }, []);
   const eventsPayload = eventsDocs[0]?.payload;
   const eventsHeader = eventsPayload?.header;
   const ongoingProjects: OngoingProject[] = eventsPayload?.projects ?? ongoingProjectsFallback;

   const [timelineDocs] = useCollection<GrowthStoryEvent & { date?: string }>("timelineEvents", { placement: "home" }, []);
   const growthStory: GrowthStoryEvent[] =
      timelineDocs.length > 0
         ? timelineDocs.map((d) => ({ year: d.year, title: d.title, desc: d.desc }))
         : growthStoryFallback;

   return (
      <div id="projects" className="w-full font-heading">

         {/* ── SECTION 1: ONGOING PROJECTS & ACTIVITIES ── */}
         <section className="relative w-full py-16 lg:py-28 bg-background overflow-hidden border-t border-foreground/5">
            <div className="container mx-auto px-2 max-w-[1400px]">

               {/* Header */}
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-8 mb-10 lg:mb-16">
                  <div className="flex flex-col items-start space-y-3">
                     <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
                        <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">{eventsHeader?.eyebrow ?? "PROJECTS & PROGRAMS"}</span>
                     </div>
                     <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
                        {eventsHeader?.headingLine1 ?? "Ongoing Projects"} <br />
                        <span className="text-[#87CEFA] italic font-light">{eventsHeader?.headingLine2 ?? "& Strategic Activities"}</span>
                     </h2>
                  </div>
                  <Link href="#contact">
                     <Button className="rounded-full px-8 py-6 text-xs font-black bg-[#A8D0A6] text-[#101827] hover:bg-[#96c494] transition-all uppercase tracking-widest shadow-lg shadow-[#A8D0A6]/20">
                        Inquire On Projects <ArrowRight className="ml-2 h-4 w-4 stroke-[2.5]" />
                     </Button>
                  </Link>
               </div>

               {/* Harmonized 6 Projects Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {ongoingProjects.map((p, i) => (
                     <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        className="group flex flex-col justify-between rounded-[15px] bg-background border border-foreground/10 hover:border-[#A8D0A6] hover:shadow-xl transition-all duration-300 overflow-hidden p-5 space-y-4"
                     >
                        <div className="space-y-4">
                           <div className="relative w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-foreground/10 bg-foreground/5">
                              <Image
                                 src={p.img}
                                 alt={p.title}
                                 fill
                                 sizes="(max-width: 768px) 100vw, 33vw"
                                 className="object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
                                 <span className="px-3 py-1 bg-background/90 backdrop-blur-md text-[#101827] text-[10px] font-mono font-black tracking-wider uppercase rounded-full border border-foreground/10 shadow-sm">
                                    {p.tag}
                                 </span>
                              </div>
                           </div>

                           <div className="flex items-center justify-between">
                              <span className="text-[11px] font-mono font-bold text-foreground/60 flex items-center gap-1.5 uppercase">
                                 <MapPin className="w-3.5 h-3.5 text-[#A8D0A6]" /> {p.location}
                              </span>
                              <span className="text-[9px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-[#A8D0A6] text-[#101827] shadow-sm">
                                 Active
                              </span>
                           </div>

                           <h3 className="text-base sm:text-lg font-extrabold text-foreground leading-tight group-hover:text-[#87CEFA] transition-colors">
                              {p.title}
                           </h3>

                           <p className="text-xs text-foreground/75 leading-relaxed font-medium">
                              {p.desc}
                           </p>

                           <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-foreground/10">
                              {p.highlights.map((h, idx) => (
                                 <span key={idx} className="text-[10px] font-semibold text-foreground/80 bg-foreground/5 border border-foreground/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-[#A8D0A6]" />
                                    <span>{h}</span>
                                 </span>
                              ))}
                           </div>
                        </div>

                        <Link href="#contact" className="pt-3 border-t border-foreground/10 flex items-center justify-between block">
                           <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-foreground/60">AQUATIC Nature Project</span>
                           <div className="flex items-center gap-1 text-xs font-black text-[#87CEFA] group-hover:text-[#A8D0A6] transition-colors">
                              <span>Inquire</span>
                              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                           </div>
                        </Link>
                     </motion.div>
                  ))}
               </div>
            </div>
         </section>

         {/* ── SECTION 2: OUR GROWTH STORY (Scroll-Drawn Ultra-Thick SVG Zig-Zag Path) ── */}
         <section ref={timelineRef} className="relative w-full py-16 lg:py-28 bg-background overflow-hidden border-t border-foreground/5">
            <div className="container mx-auto px-2 max-w-[1400px]">

               {/* Section Header */}
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-8 mb-16 lg:mb-24">
                  <div className="flex flex-col items-start space-y-3">
                     <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#A8D0A6]" />
                        <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">COMPANY MILESTONES & ROADMAP</span>
                     </div>
                     <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
                        Our Growth Story <br />
                        <span className="text-[#87CEFA] italic font-light">From 2023 to Present</span>
                     </h2>
                  </div>
                  <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md">
                     <p className="text-xs text-foreground/75 leading-relaxed font-light italic">
                        Chronological roadmap of AQUATIC Nature Private Limited expanding its ecosystem across 6 key business verticals.
                     </p>
                  </div>
               </div>

               {/* Visual Zig-Zag Roadmap Container */}
               <div className="relative">

                  {/* ── SVG Thick Glowing Zig-Zag Scroll Path (Desktop) ── */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" preserveAspectRatio="none" viewBox="0 0 100 100">
                     <defs>
                        <linearGradient id="zigzag-laser-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                           <stop offset="0%" stopColor="#A8D0A6" />
                           <stop offset="50%" stopColor="#87CEFA" />
                           <stop offset="100%" stopColor="#A8D0A6" />
                        </linearGradient>
                     </defs>

                     {/* Unfilled Muted Track */}
                     <path
                        d="M 50 1 Q 40 7, 50 13 T 50 25 T 50 37 T 50 49 T 50 61 T 50 73 T 50 85 T 50 97"
                        stroke="rgba(168, 208, 166, 0.15)"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                     />

                     {/* Animated Scroll-Drawn Thick Laser Path */}
                     <motion.path
                        d="M 50 1 Q 40 7, 50 13 T 50 25 T 50 37 T 50 49 T 50 61 T 50 73 T 50 85 T 50 97"
                        stroke="url(#zigzag-laser-gradient)"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                        style={{ pathLength: scaleY }}
                     />
                  </svg>

                  {/* ── MOBILE SVG SCROLL-DRAWN ZIG-ZAG PATH ── */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none md:hidden" preserveAspectRatio="none" viewBox="0 0 100 100">
                     <defs>
                        <linearGradient id="mobile-zigzag-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                           <stop offset="0%" stopColor="#A8D0A6" />
                           <stop offset="50%" stopColor="#87CEFA" />
                           <stop offset="100%" stopColor="#A8D0A6" />
                        </linearGradient>
                     </defs>

                     {/* Unfilled Muted Track */}
                     <path
                        d="M 5 1 Q 12 7, 5 13 T 5 25 T 5 37 T 5 49 T 5 61 T 5 73 T 5 85 T 5 97"
                        stroke="rgba(168, 208, 166, 0.2)"
                        strokeWidth="2.5"
                        fill="none"
                        strokeLinecap="round"
                     />

                     {/* Animated Scroll-Drawn Mobile Laser Zig-Zag Path */}
                     <motion.path
                        d="M 5 1 Q 12 7, 5 13 T 5 25 T 5 37 T 5 49 T 5 61 T 5 73 T 5 85 T 5 97"
                        stroke="url(#mobile-zigzag-gradient)"
                        strokeWidth="2.5"
                        fill="none"
                        strokeLinecap="round"
                        style={{ pathLength: scaleY }}
                     />
                  </svg>

                  {/* Milestones Stack */}
                  <div className="space-y-6 sm:space-y-8 relative z-10">
                     {growthStory.map((item, idx) => {
                        const isEven = idx % 2 === 0;
                        return (
                           <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.4, delay: idx * 0.04 }}
                              className={`flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-8 relative pl-9 md:pl-0 ${isEven ? "md:flex-row-reverse" : ""
                                 }`}
                           >
                              {/* Glowing 3D Node Dot on Central/Left Rail */}
                              <div className="absolute left-3.5 md:left-1/2 -translate-x-1/2 top-2 md:top-6 w-5 h-5 md:w-7 md:h-7 rounded-full bg-background border-2 border-[#A8D0A6] flex items-center justify-center shadow-md z-20">
                                 <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#A8D0A6] animate-pulse" />
                              </div>

                              {/* ── DIRECT TEXT LAYOUT ── */}
                              <div className="w-full md:w-1/2 space-y-2 p-2 sm:p-6 group">
                                 {/* Meta Row: Year Badge + Step Index */}
                                 <div className="flex items-center gap-2 sm:gap-3">
                                    <span className="bg-[#A8D0A6] text-[#101827] text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full shadow-sm">
                                       {item.year}
                                    </span>
                                    <span className="text-[10px] sm:text-xs font-mono font-black text-[#87CEFA] uppercase tracking-wider">
                                       Step 0{idx + 1}
                                    </span>
                                 </div>

                                 {/* Title & Description */}
                                 <div className="space-y-1 sm:space-y-2">
                                    <h3 className="text-base sm:text-2xl font-black text-foreground tracking-tight group-hover:text-[#87CEFA] transition-colors leading-tight">
                                       {item.title}
                                    </h3>

                                    <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
                                       {item.desc}
                                    </p>
                                 </div>
                              </div>

                              {/* Empty Opposite Column for Desktop Symmetrical Balance */}
                              <div className="hidden md:block w-1/2" />

                           </motion.div>
                        );
                     })}
                  </div>

               </div>

            </div>
         </section>

      </div>
   );
}
