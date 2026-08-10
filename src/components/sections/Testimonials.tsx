"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";

const testimonials = [
  { 
    name: "Rameshwar Patel", 
    role: "Progressive Farmer & Bio-Input User", 
    location: "Bundelkhand, MP",
    quote: "Aquatic Nature Bio Inputs improved our soil health and crop resilience significantly. The soil testing guidance helped us transition towards sustainable farming with higher yields.",
    img: "/images/alumni_1.png" 
  },
  { 
    name: "Sunita Verma", 
    role: "SHG Enterprise Lead, Mahima ALF", 
    location: "Bhopal, MP",
    quote: "Through Mahima ALF Enterprises, rural women in our block have gained direct employment, financial independence, and pride in producing quality nutritious food products.",
    img: "/images/alumni_2.png" 
  },
  { 
    name: "Vikramaditya Sharma", 
    role: "NGO Development Director", 
    location: "Madhya Pradesh",
    quote: "AQUACONS prepared our Detailed Project Reports (DPRs) and SOPs with utmost technical precision. Their impact assessment studies are thoroughly evidence-based.",
    img: "/images/alumni_3.png" 
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 lg:py-24 bg-background border-t border-foreground/5 overflow-hidden font-heading">
      <div className="container mx-auto px-2 lg:px-4 max-w-[1400px]">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 px-2">
          <div className="flex flex-col items-start space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">VOICES & TESTIMONIALS</span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
              Voices of Farmers, <span className="text-[#87CEFA] italic font-light">Women & Partners</span>
            </h2>
          </div>
        </div>

        {/* Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center relative px-2">
          
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5">
             <div className="relative group">
                <div className="absolute -inset-4 border border-[#A8D0A6]/20 rounded-[3rem] group-hover:scale-[1.02] transition-transform duration-700" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 0.98, x: -10 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 1.02, x: 10 }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full aspect-[4/4] lg:aspect-[3/3.2] rounded-[2.5rem] overflow-hidden shadow-2xl bg-card z-10 border border-foreground/10"
                  >
                    <Image 
                       src={testimonials[current].img} 
                       alt={testimonials[current].name} 
                       fill 
                       className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                    />
                  </motion.div>
                </AnimatePresence>
             </div>
          </div>

          {/* Right Column: Quote */}
          <div className="lg:col-span-7 flex flex-col justify-center">
             <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.5 }}
                  className="relative space-y-8"
                >
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug text-foreground">
                     &ldquo;{testimonials[current].quote}&rdquo;
                  </h3>

                  {/* Authorship Row */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-foreground/10 pt-8">
                     <div className="space-y-2">
                        <h4 className="text-xl md:text-2xl font-black text-foreground uppercase leading-none">
                          {testimonials[current].name}
                        </h4>
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-[2px] bg-[#A8D0A6]" />
                          <p className="text-xs font-mono font-bold tracking-wider text-foreground/60 uppercase">
                            {testimonials[current].role} • {testimonials[current].location}
                          </p>
                        </div>
                     </div>

                     {/* Navigation Cluster */}
                     <div className="flex items-center gap-3">
                       <button 
                         onClick={prev} 
                         className="w-12 h-12 rounded-full border border-foreground/15 flex items-center justify-center text-foreground hover:bg-[#A8D0A6] hover:text-[#101827] hover:border-[#A8D0A6] transition-all"
                         aria-label="Previous testimonial"
                       >
                         <ArrowLeft className="w-4 h-4" />
                       </button>
                       <button 
                          onClick={next} 
                          className="w-12 h-12 rounded-full bg-[#A8D0A6] text-[#101827] flex items-center justify-center hover:bg-[#96c494] transition-all shadow-lg"
                          aria-label="Next testimonial"
                       >
                          <ArrowRight className="w-4 h-4" />
                       </button>
                     </div>
                  </div>
                </motion.div>
             </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
