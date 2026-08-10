"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Quote, UserCheck, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";

export default function PrincipalMessage() {
  const [showBio, setShowBio] = useState(false);

  return (
    <section className="relative w-full py-16 lg:py-24 px-2 bg-background overflow-hidden font-heading border-t border-foreground/5">

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left (5 Cols): Dr. Ankit R. Upadhyay Portrait Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative w-full aspect-[4/4.8] rounded-[15px] overflow-hidden shadow-2xl group border border-foreground/10"
        >
          <Image 
            src="/images/Dr.Ankit_R.Upadhyay.jpeg" 
            alt="Dr. Ankit R. Upadhyay - Chairman AQUATIC Nature Private Limited"
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex items-end p-6 lg:p-8">
            <div className="flex flex-col text-white space-y-1">
               <span className="text-[#A8D0A6] font-mono font-black text-[10px] uppercase tracking-[0.25em]">
                  CHAIRMAN & STRATEGIC LEADER
               </span>
               <h3 className="font-extrabold text-xl lg:text-2xl text-white">
                  Dr. Ankit R. Upadhyay
               </h3>
               <p className="text-white/80 font-mono text-xs font-semibold uppercase tracking-wider">
                  Chairman | AQUATIC Nature Private Limited
               </p>
               <p className="text-[#87CEFA] font-mono text-[11px] font-bold">
                  Ph.D. in Environmental Science
               </p>
            </div>
          </div>
        </motion.div>

        {/* Right (7 Cols): Content & Chairman's Vision */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
           
           <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">
                 CHAIRMAN&apos;S VISION & LEADERSHIP
              </span>
           </div>
           
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl lg:text-5xl font-black tracking-tight text-foreground leading-[1.05]"
           >
             Comprehensive Solutions <br />
             <span className="text-[#87CEFA] italic font-light lowercase">in agri & rural</span> Development
           </motion.h2>

           {/* Core Vision Quote Box */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="relative pl-6 py-3 border-l-4 border-[#A8D0A6] bg-foreground/[0.02] rounded-r-[15px] w-full"
           >
              <Quote className="w-5 h-5 text-[#A8D0A6] mb-2 opacity-60" />
              <p className="text-xs sm:text-sm text-foreground/90 italic font-medium leading-relaxed">
                &ldquo;Our goal is to establish ourselves as a reliable partner in the implementation and dissemination of knowledge pertaining to sustainable agriculture, aquaculture, and rural development by providing comprehensive solutions, empowering local communities, and assisting government initiatives through professional impact assessments, monitoring, and evidence-based planning.&rdquo;
              </p>
           </motion.div>

           {/* Interactive Toggle Button for Chairman Bio */}
           <div>
              <button
                onClick={() => setShowBio(!showBio)}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-foreground/60 hover:text-[#A8D0A6] uppercase tracking-wider transition-colors"
              >
                {showBio ? "Hide Bio ↑" : "Read Bio →"}
              </button>
           </div>

           {/* Expandable Chairman Bio Paragraph */}
           <AnimatePresence>
             {showBio && (
               <motion.div
                 initial={{ opacity: 0, height: 0 }}
                 animate={{ opacity: 1, height: "auto" }}
                 exit={{ opacity: 0, height: 0 }}
                 className="overflow-hidden w-full pt-1"
               >
                 <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium pt-2 border-t border-foreground/10">
                   As the Chairman of AQUATIC Nature Private Limited, Dr. Ankit R. Upadhyay provides strategic leadership to advance the Company&apos;s mission of sustainable development, environmental conservation, and rural transformation. With over 5 years of professional experience in rural development and sustainability planning, he guides the organization in delivering innovative solutions across agriculture, aquaculture, environmental management, and community development. He is also a motivational speaker who inspires youth, entrepreneurs, and communities to build a more sustainable and prosperous future.
                 </p>
               </motion.div>
             )}
           </AnimatePresence>

           {/* Footer Action Strip */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full border-t border-foreground/10 pt-6"
           >
              <div className="flex flex-col">
                 <span className="text-base lg:text-lg font-extrabold text-foreground">
                    Dr. Ankit R. Upadhyay
                 </span>
                 <span className="text-xs font-mono font-bold text-[#87CEFA] uppercase tracking-wider mt-0.5">
                    Chairman, AQUATIC Nature Pvt. Ltd. • Ph.D. Environmental Science
                 </span>
              </div>
              
              <Link href="#contact">
                <button className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] text-xs font-black tracking-widest px-8 py-3.5 rounded-full transition-transform hover:scale-105 shadow-xl shadow-[#A8D0A6]/20 flex items-center gap-2 uppercase shrink-0">
                   CONNECT WITH US <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
           </motion.div>
        
        </div>
      </div>
    </section>
  );
}
