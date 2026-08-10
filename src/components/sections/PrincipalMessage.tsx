"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PrincipalMessage() {
  return (
    <section className="relative w-full py-16 lg:py-24 px-2 lg:px-4 bg-background overflow-hidden font-heading border-t border-foreground/5">
      
      {/* Background Glow */}
      <div className="absolute left-[-5%] top-[20%] w-[40%] aspect-square bg-[#87CEFA]/10 rounded-full -z-10 blur-[120px]" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Left: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[4/3] rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl group border border-foreground/10"
        >
          <Image 
            src="/images/iqra_principal_portrait.png" 
            alt="Leadership AQUATIC Nature"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 lg:p-10">
            <div className="flex flex-col text-white">
               <span className="text-[#87CEFA] font-mono font-bold text-xs uppercase tracking-widest">ECOSYSTEM LEADERSHIP</span>
               <span className="font-extrabold text-xl lg:text-2xl mt-1">AQUATIC Nature Private Limited</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Content */}
        <div className="flex flex-col items-start space-y-6">
           
           <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">DIRECTOR&apos;S VISION</span>
           </div>
           
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl lg:text-5xl font-black tracking-tight text-foreground leading-[1.05]"
           >
             Comprehensive Solutions <br />
             <span className="text-[#87CEFA] italic font-light">In Agri & Rural</span> Development
           </motion.h2>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="relative pl-6 py-2 border-l-4 border-[#A8D0A6]"
           >
              <p className="text-xs sm:text-sm lg:text-base text-foreground/80 leading-relaxed font-medium">
                &ldquo;Our goal is to establish ourselves as a reliable partner in the implementation and dissemination of knowledge pertaining to sustainable agriculture, aquaculture, and rural development by providing comprehensive solutions, empowering local communities, and assisting government initiatives through professional impact assessments, monitoring, and evidence-based planning.&rdquo;
              </p>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="flex flex-col md:flex-row items-start md:items-center gap-6 w-full border-t border-foreground/10 pt-6"
           >
              <div className="flex flex-col">
                 <span className="text-lg lg:text-xl font-extrabold text-foreground">MANAGEMENT & DIRECTORS</span>
                 <span className="text-xs font-mono font-bold text-foreground/60 uppercase tracking-wider mt-0.5">AQUATIC Nature Pvt. Ltd.</span>
              </div>
              
              <Link href="#contact" className="md:ml-auto">
                <button className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] text-xs font-black tracking-widest px-8 py-3.5 rounded-full transition-transform hover:scale-105 shadow-xl shadow-[#A8D0A6]/20 flex items-center gap-2 uppercase">
                   CONNECT WITH US <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
           </motion.div>
        
        </div>
      </div>
    </section>
  );
}
