"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ToppersSpotlight() {
  const achievements = [
    {
      metric: "15 NGOs & 10 FPOs",
      unit: "AQUACONS",
      title: "Consultancy & DPR Support",
      desc: "Supported 20+ SHGs and organizations in DPR preparation, impact assessment & SOP reporting.",
      image: "/images/students.png"
    },
    {
      metric: "570+ Students",
      unit: "AQUATIC AgriX",
      title: "Internships & Farmer Training",
      desc: "Reached 2,000+ farmers with practical field training and capacity building.",
      image: "/images/classroom.png"
    },
    {
      metric: "950+ Projects",
      unit: "AQUATIC AquaCare",
      title: "Aquarium & Aquatic Care",
      desc: "Designing, manufacturing, maintenance & aquatic medicine for homes and offices.",
      image: "/images/hero.png"
    },
    {
      metric: "7+ Products",
      unit: "Mahima ALF Enterprises",
      title: "Women-Led Food Processing",
      desc: "Safe, nutritious & value-added food products strengthening local agri-value chains.",
      image: "/images/student_success.png"
    }
  ];

  return (
    <section className="relative w-full py-20 lg:py-28 bg-background overflow-hidden font-heading border-t border-foreground/5">
      <div className="max-w-[1400px] mx-auto px-2 lg:px-4 relative z-10">
        
        {/* ── Branded Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 lg:mb-16">
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">COMPANY ACHIEVEMENTS</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]"
            >
              Consistent Ground Impact <br />
              <span className="text-[#87CEFA] italic font-light">Across All Verticals</span>
            </motion.h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:pb-2 border-l-4 border-[#A8D0A6] pl-6 max-w-md"
          >
            <p className="text-sm lg:text-base text-foreground/70 leading-relaxed font-medium">
              AQUATIC Nature Private Limited has consistently delivered measurable outcomes in sustainable agriculture, aquaculture, skill development, and women-led entrepreneurship.
            </p>
          </motion.div>
        </div>

        {/* ── Grid Roster ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Spotlight Card (Spans 6 cols) */}
          <div className="lg:col-span-6 relative group flex flex-col justify-center">
             <motion.div 
               initial={{ opacity: 0, scale: 0.98 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative w-full aspect-[4/3] rounded-[2rem] lg:rounded-[3rem] overflow-hidden border border-foreground/10 shadow-2xl"
             >
                <Image 
                  src="/images/why_choose_iqra_main.png" 
                  alt="AQUATIC Nature Achievement Showcase" 
                  fill 
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8 text-white space-y-3">
                   <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#87CEFA]">
                     <CheckCircle2 className="w-4 h-4 text-[#87CEFA]" />
                     <span>Bundelkhand & MP Ground Presence</span>
                   </div>
                   <h3 className="text-2xl md:text-4xl font-black leading-tight">
                     Empowering Communities Through Professional DPRs & Bio-Inputs
                   </h3>
                   <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed">
                     Providing bio-fertilizers, organic soil conditioners, and DPR consultancy for government and private development projects.
                   </p>
                </div>
             </motion.div>
          </div>

          {/* Right Column: Achievements Roster (Spans 6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            {achievements.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl border border-foreground/10 bg-card hover:border-[#A8D0A6] hover:shadow-xl transition-all duration-300 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#101827] bg-[#A8D0A6] px-2.5 py-0.5 rounded-full">
                      {item.unit}
                    </span>
                  </div>
                  <h4 className="text-lg font-extrabold text-foreground">
                    {item.title}
                  </h4>
                  <p className="text-xs text-foreground/60 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xl md:text-2xl font-black text-foreground block">
                    {item.metric}
                  </span>
                </div>
              </motion.div>
            ))}

            <Link href="#contact" className="mt-4">
              <button className="w-full sm:w-auto bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] text-xs font-black tracking-widest px-8 py-4 rounded-full transition-transform hover:scale-105 shadow-xl shadow-[#A8D0A6]/20 flex items-center justify-center gap-3 uppercase">
                PARTNER ON DEVELOPMENT PROJECTS <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
