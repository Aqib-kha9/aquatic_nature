"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { useCollection } from "@/lib/useContent";

interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  quote: string;
  img: string;
}

const testimonialsFallback: TestimonialItem[] = [
  { 
    name: "Vikramaditya Sharma", 
    role: "NGO Development Director", 
    location: "Madhya Pradesh",
    quote: "AQUACONS prepared our Detailed Project Reports (DPRs) and SOPs with utmost technical precision. Their impact assessment studies are thoroughly evidence-based.",
    img: "/images/avatar_placeholder.svg" 
  },
  { 
    name: "Rameshwar Patel", 
    role: "Progressive Farmer & Bio-Input User", 
    location: "Bundelkhand, MP",
    quote: "Aquatic Nature Bio Inputs improved our soil health and crop resilience significantly. The soil testing guidance helped us transition towards sustainable farming with higher yields.",
    img: "/images/avatar_placeholder.svg" 
  },
  { 
    name: "Sunita Verma", 
    role: "SHG Enterprise Lead, Mahima ALF", 
    location: "Bhopal, MP",
    quote: "Through Mahima ALF Enterprises, rural women in our block have gained direct employment, financial independence, and pride in producing quality nutritious food products.",
    img: "/images/avatar_placeholder.svg" 
  },
  { 
    name: "Dr. Ananya Roy", 
    role: "Aquaculture Project Consultant", 
    location: "Indore, MP",
    quote: "AQUATIC AquaCare delivered turnkey biofloc setup & aquarium maintenance for our commercial units. Their technical support & aquatic medicine advisory are top-notch.",
    img: "/images/avatar_placeholder.svg" 
  }
];

export default function Testimonials() {
  const [testimonials] = useCollection<TestimonialItem>("testimonials", undefined, testimonialsFallback);
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-10 lg:py-16 bg-background border-t border-foreground/5 overflow-hidden font-heading">
      <div className="container mx-auto px-2 max-w-[1400px]">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 px-2">
          <div className="flex flex-col items-start space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">VOICES & TESTIMONIALS</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
              Voices of Farmers, <span className="text-brand-secondary italic font-light">Women & Partners</span>
            </h2>
          </div>
        </div>

        {/* Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative px-2">
          
          {/* Left Column: Compact Portrait Container */}
          <div className="lg:col-span-3 flex justify-center lg:justify-start">
             <div className="relative group w-full max-w-[180px] sm:max-w-[220px]">
                <div className="absolute -inset-2 border border-brand-primary/20 rounded-[15px] group-hover:scale-[1.02] transition-transform duration-700" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 0.98, x: -10 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 1.02, x: 10 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full aspect-square max-h-[180px] sm:max-h-[220px] rounded-[15px] overflow-hidden shadow-lg bg-card z-10 border border-foreground/10"
                  >
                    <Image 
                       src={testimonials[current].img} 
                       alt={testimonials[current].name} 
                       fill 
                       priority
                       className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                    />
                  </motion.div>
                </AnimatePresence>
             </div>
          </div>

          {/* Right Column: Quote + Top Avatars Navigation Bar */}
          <div className="lg:col-span-9 flex flex-col justify-center">

             {/* ── Top Reviewer Avatars Navigation Bar ── */}
             <div className="flex items-center justify-between gap-4 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-foreground/10">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  {testimonials.map((item, idx) => {
                    const isSelected = current === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`relative group rounded-full transition-all duration-300 ${
                          isSelected
                            ? "w-10 h-10 sm:w-13 sm:h-13 ring-2 ring-brand-primary ring-offset-2 ring-offset-background scale-105 shadow-md z-10"
                            : "w-8 h-8 sm:w-10 sm:h-10 opacity-40 hover:opacity-100 hover:scale-105"
                        }`}
                        aria-label={`View testimonial by ${item.name}`}
                        title={item.name}
                      >
                        <div className="relative w-full h-full rounded-full overflow-hidden border border-foreground/20">
                          <Image
                            src={item.img}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        {isSelected && (
                          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-brand-primary rounded-full border-2 border-background shadow-sm" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-mono font-bold text-foreground/50 uppercase tracking-widest bg-foreground/5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-foreground/10">
                    {String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                  </span>
                </div>
             </div>

             <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.4 }}
                  className="relative space-y-4 sm:space-y-5"
                >
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold tracking-normal leading-relaxed text-foreground/90">
                     &ldquo;{testimonials[current].quote}&rdquo;
                  </p>

                  {/* Authorship Row */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-foreground/10 pt-4 sm:pt-5">
                     <div className="space-y-1">
                        <h4 className="text-sm sm:text-base md:text-lg font-black text-foreground leading-none">
                          {testimonials[current].name}
                        </h4>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span className="w-6 sm:w-8 h-[2px] bg-brand-primary" />
                          <p className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-foreground/60 uppercase">
                            {testimonials[current].role} • {testimonials[current].location}
                          </p>
                        </div>
                     </div>

                     {/* Navigation Cluster */}
                     <div className="flex items-center gap-2.5 sm:gap-3">
                       <button 
                         onClick={prev} 
                         className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-foreground/15 flex items-center justify-center text-foreground hover:bg-brand-primary hover:text-brand-on-primary hover:border-brand-primary transition-all"
                         aria-label="Previous testimonial"
                       >
                         <ArrowLeft className="w-4 h-4" />
                       </button>
                       <button 
                          onClick={next} 
                          className="w-12 h-12 rounded-full bg-brand-primary text-brand-on-primary flex items-center justify-center hover:bg-brand-hover transition-all shadow-lg"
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
