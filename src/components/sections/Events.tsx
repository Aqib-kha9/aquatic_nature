"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ongoingProjects = [
  {
    id: 1,
    tag: "Women Livelihood",
    title: "Women Training Center – Airajpur",
    desc: "Established a Women Training Center focused on skill development, livelihood enhancement & entrepreneurship for rural women.",
    location: "Airajpur",
    img: "/images/students.png"
  },
  {
    id: 2,
    tag: "Government Project M&E",
    title: "Jal Jeevan Mission Impact Assessment",
    desc: "Conducting comprehensive impact assessment study in Bhabhra Block evaluating service delivery, community outcomes & sustainability.",
    location: "Bhabhra Block",
    img: "/images/hero.png"
  },
  {
    id: 3,
    tag: "Community Development",
    title: "Natural Resource Management – Maihar",
    desc: "Actively working with Atul Gramin Prakriti, Maihar on community-based natural resource management & rural development.",
    location: "Maihar",
    img: "/images/classroom.png"
  },
  {
    id: 4,
    tag: "Youth Internship",
    title: "Internship Certification Program",
    desc: "Launched structured Internship Certification ensuring standardized learning outcomes & skill validation for students.",
    location: "AQUATIC AgriX",
    img: "/images/why_choose_iqra_main.png"
  },
  {
    id: 5,
    tag: "Consultancy & DPR",
    title: "10 Detailed Project Reports (DPRs)",
    desc: "Currently engaged in 10 DPR assignments across agriculture, fisheries, livelihood & rural development sectors.",
    location: "AQUACONS",
    img: "/images/student_success.png"
  },
  {
    id: 6,
    tag: "Fisheries Department",
    title: "Fisheries & Women Livelihood Study",
    desc: "Conducting impact assessment of women livelihood activities in collaboration with the Fisheries Department.",
    location: "Fisheries Vertical",
    img: "/images/alumni_1.png"
  }
];

const growthStory = [
  { year: "2023", title: "Company Incorporated", desc: "AQUATIC Nature Private Limited formally incorporated with a vision in agriculture, aquaculture & rural development." },
  { year: "Sep 2023", title: "AQUACONS Launched", desc: "First subsidiary unit AQUACONS established to provide consultancy services for NGOs, FPOs, SHGs & CSR projects." },
  { year: "Jan 2024", title: "AQUATIC AquaCare Established", desc: "Started delivering complete aquarium services including design, manufacturing, maintenance & aquatic health." },
  { year: "Sep 2024", title: "Bio Input Unit Established", desc: "Launched agriculture bio-input supply unit supporting sustainable farming, especially in Bundelkhand region." },
  { year: "2024", title: "Brand Identity Redesigned", desc: "Updated company logo and brand identity reflecting growth, innovation & ecosystem-based approach." },
  { year: "Apr 2025", title: "AQUATIC AgriX Launched", desc: "Student internship & training vertical launched to promote skill development for youth & farmers." },
  { year: "Sep 2025", title: "Mahima ALF Enterprises Started", desc: "Women-led food processing unit launched, producing nutritious, value-added food products." },
  { year: "Dec 2025", title: "AQUATIC Finance Development", desc: "Initiated financial & livelihood support services for SHGs, women entrepreneurs & rural enterprises." }
];

export default function Events() {
  return (
    <div id="projects" className="w-full font-heading">

       {/* ── SECTION 1: ONGOING PROJECTS & ACTIVITIES ── */}
       <section className="relative w-full py-20 lg:py-28 bg-background overflow-hidden border-t border-foreground/5">
          <div className="container mx-auto px-2 lg:px-4 max-w-[1400px]">

             {/* Header */}
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-2">
                <div className="flex flex-col items-start space-y-4">
                   <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
                      <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">PROJECTS & PROGRAMS</span>
                   </div>
                   <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-none">
                      Ongoing Projects <br />
                      <span className="text-[#87CEFA] italic font-light">& Strategic Activities</span>
                   </h2>
                </div>
                <Link href="#contact">
                   <Button variant="outline" className="rounded-full px-8 h-12 text-xs font-black border-foreground/15 text-foreground hover:bg-[#A8D0A6] hover:text-[#101827] hover:border-[#A8D0A6] transition-all uppercase tracking-widest">
                      Inquire On Projects <ArrowRight className="ml-2 h-4 w-4" />
                   </Button>
                </Link>
             </div>

             {/* Projects Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-2">
                {ongoingProjects.map((p, i) => (
                   <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="group flex flex-col justify-between p-6 rounded-[2rem] bg-card border border-foreground/10 hover:border-[#A8D0A6] hover:shadow-xl transition-all duration-300"
                   >
                      <div className="space-y-4">
                         <div className="flex items-center justify-between">
                            <span className="px-3 py-1 bg-[#87CEFA]/20 text-[#101827] text-[10px] font-mono font-bold tracking-wider uppercase rounded-full">
                               {p.tag}
                            </span>
                            <span className="text-xs font-mono font-bold text-foreground/40 flex items-center gap-1">
                               <MapPin className="w-3 h-3 text-[#A8D0A6]" /> {p.location}
                            </span>
                         </div>

                         <h3 className="text-xl font-extrabold text-foreground leading-tight group-hover:text-[#87CEFA] transition-colors">
                            {p.title}
                         </h3>

                         <p className="text-xs text-foreground/60 leading-relaxed font-medium">
                            {p.desc}
                         </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-foreground/10 flex items-center justify-between">
                         <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-foreground/60">AQUATIC Nature Active</span>
                         <ArrowRight className="w-4 h-4 text-foreground/80 group-hover:translate-x-1 transition-transform" />
                      </div>
                   </motion.div>
                ))}
             </div>
          </div>
       </section>

       {/* ── SECTION 2: OUR GROWTH STORY TIMELINE ── */}
       <section className="relative w-full py-20 lg:py-28 bg-background overflow-hidden border-t border-foreground/5">
          <div className="container mx-auto px-2 lg:px-4 max-w-[1400px]">

             {/* Header */}
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-2">
                <div className="flex flex-col items-start space-y-4">
                   <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#A8D0A6]" />
                      <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">MILESTONES & JOURNEY</span>
                   </div>
                   <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-none">
                      Our Growth Story <br />
                      <span className="text-[#87CEFA] italic font-light">From 2023 to Present</span>
                   </h2>
                </div>
             </div>

             {/* Timeline Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-2">
                {growthStory.map((item, idx) => (
                   <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.08 }}
                      className="p-6 rounded-[2rem] bg-card border border-foreground/10 hover:border-[#A8D0A6] transition-all flex flex-col justify-between"
                   >
                      <div className="space-y-3">
                         <span className="text-xs font-mono font-extrabold tracking-widest text-[#101827] bg-[#A8D0A6] px-3 py-1 rounded-full w-fit block">
                            {item.year}
                         </span>
                         <h4 className="text-lg font-extrabold text-foreground leading-tight">
                            {item.title}
                         </h4>
                         <p className="text-xs text-foreground/60 leading-relaxed font-medium">
                            {item.desc}
                         </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-foreground/10 flex items-center gap-1.5 text-[10px] font-mono font-bold text-foreground/60 uppercase">
                         <CheckCircle2 className="w-3.5 h-3.5 text-[#A8D0A6]" /> Milestone Achieved
                      </div>
                   </motion.div>
                ))}
             </div>

          </div>
       </section>

    </div>
  );
}
