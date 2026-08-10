"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const teamMembers = [
  {
    name: "DR. ANIL SHARMA",
    role: "DIRECTOR & FOUNDER",
    image: "/images/iqra_principal_portrait.png"
  },
  {
    name: "MRS. SARAH KHAN",
    role: "AQUACONS CONSULTANCY LEAD",
    image: "/images/iqra_teacher_math_portrait.jpg"
  },
  {
    name: "MR. DAVID AHMED",
    role: "AQUATIC AGRIX TRAINING HEAD",
    image: "/images/iqra_teacher_math_portrait1.jpg"
  },
  {
    name: "MS. EMILY SINGH",
    role: "MAHIMA ALF FOOD UNIT LEAD",
    image: "/images/iqra_teacher_math_portrait2.jpg"
  }
];

export default function MeetTeachers() {
  return (
    <section id="team" className="relative w-full py-16 lg:py-24 px-2 lg:px-3 bg-background border-t border-foreground/5 overflow-hidden font-heading">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ── Branded Header (Exact match to user's screenshot layout & typography) ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 lg:mb-20">
          <div className="flex flex-col items-start space-y-4 lg:space-y-6">
             <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-foreground/40 fill-foreground/10" />
                <span className="text-[9px] sm:text-xs font-black tracking-[0.4em] text-foreground/40 uppercase">OUR TEAM</span>
             </div>
             
             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9] uppercase"
             >
               MEET YOUR <br />
               <span className="text-secondary italic font-light lowercase">dedicated </span>EXPERTS
             </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative lg:pb-4 border-l-4 border-secondary pl-6"
          >
             <p className="max-w-[450px] text-xs lg:text-base text-foreground/50 leading-relaxed font-bold normal-case italic">
               &ldquo;At AQUATIC Nature, every vertical is led by domain experts who combine professional knowledge with ground execution.&rdquo;
             </p>
          </motion.div>
        </div>

        {/* ── Minimalist Portrait Grid (Exact match to screenshot card structure) ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
           {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden mb-4 bg-accent border border-foreground/5 group-hover:shadow-2xl transition-shadow duration-500">
                <Image 
                  src={member.image} 
                  alt={member.name} 
                  fill 
                  priority={i === 0}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm md:text-lg lg:text-2xl font-black tracking-tighter text-foreground leading-none">
                  {member.name}
                </h3>
                <p className="text-[7px] sm:text-[9px] lg:text-xs font-black tracking-[0.2em] text-foreground/40 uppercase mt-1">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
