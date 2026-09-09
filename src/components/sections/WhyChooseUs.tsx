"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GraduationCap, BookOpen, Users, ShieldCheck, Sparkle, Compass, Target, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface WhyChooseUsContent {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  body: string;
  visionShort: string;
  visionFull: string;
  missionShort: string;
  missionFull: string;
  imageSrc: string;
  imageAlt: string;
  bottomFeatures: { icon: string; title: string; desc: string }[];
  discoverMoreLabel: string;
  discoverMoreHref: string;
}

interface BottomFeatureItem {
  icon: ReactNode;
  title: string;
  desc: string;
}

const featureIcons: Record<string, ReactNode> = {
  BookOpen: <BookOpen className="w-4 h-4 text-[#101827]" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4 text-[#101827]" />,
  GraduationCap: <GraduationCap className="w-4 h-4 text-[#101827]" />,
  Users: <Users className="w-4 h-4 text-[#101827]" />
};

const whyChooseUsFallback: WhyChooseUsContent = {
  eyebrow: "ABOUT US",
  headingLine1: "ABOUT",
  headingLine2: "aquatic NATURE",
  body: "AQUATIC Nature Private Limited is an integrated rural and agricultural development platform headquartered in Bhopal, Madhya Pradesh. Established in 2023, we provide multi-vertical solutions in sustainable agriculture, aquaculture, bio-inputs, women-led food processing, and rural financial inclusion. Our goal is to empower local communities and assist government & NGO initiatives through evidence-based planning, DPR preparation, and ground-level execution across 49+ districts.",
  visionShort: "To be a trusted partner in sustainable agriculture, aquaculture & rural development via evidence-based planning.",
  visionFull: "Our goal is to establish ourselves as a reliable partner in the implementation and dissemination of knowledge pertaining to sustainable agriculture, aquaculture, and rural development. We aim to achieve this by providing comprehensive solutions, empowering local communities, and assisting government initiatives through professional impact assessments, monitoring, and evidence-based planning.",
  missionShort: "Empowering farmers, women & youth while supporting government initiatives through sustainable ground execution.",
  missionFull: "To provide comprehensive solutions in agriculture, aquaculture, and rural development while empowering farmers, women, and youth, and assisting government initiatives through professional impact assessment, monitoring, and sustainable implementation.",
  imageSrc: "/AQUATIC Finance & Development Pvt. Ltd/Picture50.jpg",
  imageAlt: "AQUATIC Nature About Us",
  bottomFeatures: [
    { icon: "BookOpen", title: "SUSTAINABLE FARMING", desc: "Bio-inputs, soil testing & organic conditioners for higher crop productivity." },
    { icon: "ShieldCheck", title: "CONSULTANCY & DPRs", desc: "Detailed DPR reports & project advisory for 20+ NGOs, FPOs & SHGs." },
    { icon: "GraduationCap", title: "SKILL & TRAINING", desc: "570+ students & 2,000+ farmers trained through AQUATIC AgriX." },
    { icon: "Users", title: "WOMEN ENTERPRISES", desc: "Empowering rural women through Mahima ALF food processing & livelihoods." }
  ],
  discoverMoreLabel: "DISCOVER MORE ABOUT US",
  discoverMoreHref: "/about"
};

export default function WhyChooseUs() {
  const [showFullVision, setShowFullVision] = useState(false);
  const [showFullMission, setShowFullMission] = useState(false);

  const [sectionDocs] = useCollection<{ payload?: WhyChooseUsContent }>("sections", { page: "home", section: "whyChooseUs" }, []);
  const about = sectionDocs[0]?.payload ?? whyChooseUsFallback;
  const bottomFeatures: BottomFeatureItem[] = about.bottomFeatures.map((b) => ({
    icon: featureIcons[b.icon] ?? featureIcons.BookOpen,
    title: b.title,
    desc: b.desc
  }));

  return (
    <section id="about" className="relative w-full py-16 lg:py-24 px-2 bg-background overflow-hidden uppercase font-heading">
      
      {/* Top Section: Story + Image */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center mb-16 lg:mb-20">
        
        {/* Left: Content */}
        <div className="flex flex-col items-start space-y-8">
           <div className="flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50">{about.eyebrow}</span>
           </div>
           
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9]"
           >
             ABOUT <br />
             <span className="text-[#87CEFA] italic font-light lowercase">aquatic </span>NATURE
           </motion.h2>

           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-sm lg:text-base text-foreground/80 max-w-xl leading-relaxed font-bold normal-case"
           >
             {about.body}
           </motion.p>

           {/* Vision & Mission Line Accents with Read More Toggle */}
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.15 }}
             className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full pt-4 border-t border-foreground/10 normal-case"
           >
              <div className="space-y-2 border-l-2 border-[#A8D0A6] pl-4">
                 <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#A8D0A6] uppercase tracking-wider">
                   <Compass className="w-3.5 h-3.5 text-[#A8D0A6]" />
                   <span>OUR VISION</span>
                 </div>
                 <p className="text-xs text-foreground/80 leading-relaxed font-medium">
                   {showFullVision
                     ? about.visionFull
                     : about.visionShort
                   }
                 </p>
                 <button
                   onClick={() => setShowFullVision(!showFullVision)}
                   className="inline-flex items-center gap-1 text-[11px] font-mono font-black text-[#87CEFA] hover:underline uppercase tracking-wider pt-0.5"
                 >
                   {showFullVision ? "Read Less ↑" : "Read More →"}
                 </button>
              </div>

              <div className="space-y-2 border-l-2 border-[#A8D0A6] pl-4">
                 <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-foreground/90 uppercase tracking-wider">
                   <Target className="w-3.5 h-3.5 text-[#101827] bg-[#A8D0A6] rounded-full p-0.5" />
                   <span>OUR MISSION</span>
                 </div>
                 <p className="text-xs text-foreground/80 leading-relaxed font-medium">
                   {showFullMission
                     ? about.missionFull
                     : about.missionShort
                   }
                 </p>
                 <button
                   onClick={() => setShowFullMission(!showFullMission)}
                   className="inline-flex items-center gap-1 text-[11px] font-mono font-black text-[#87CEFA] hover:underline uppercase tracking-wider pt-0.5"
                 >
                   {showFullMission ? "Read Less ↑" : "Read More →"}
                 </button>
              </div>
           </motion.div>

           <Link href={about.discoverMoreHref}>
             <motion.button 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] text-[10px] font-black tracking-widest px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-xl shadow-[#A8D0A6]/20"
             >
               {about.discoverMoreLabel}
             </motion.button>
           </Link>
        </div>

        {/* Right: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[4/3.5] rounded-[15px] overflow-hidden shadow-2xl border border-foreground/10"
        >
           <Image
             src={about.imageSrc}
             alt={about.imageAlt}
             fill
             className="object-cover"
             priority
           />
        </motion.div>
      </div>

      {/* Decorative Divider (Exact match to original screenshot) */}
      <div className="max-w-[1400px] mx-auto mb-12">
         <div className="w-full h-px bg-foreground/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1/4 h-full bg-[#A8D0A6]" />
         </div>
      </div>

      {/* Bottom Section: Original 4-Column Feature Strip (Exact match to screenshot) */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {bottomFeatures.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col space-y-3"
          >
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-lg bg-[#A8D0A6] flex items-center justify-center shadow-sm">
                  {f.icon}
               </div>
               <h3 className="text-xs sm:text-sm font-black tracking-tight text-foreground">{f.title}</h3>
            </div>
            <p className="text-[11px] text-foreground/60 leading-relaxed font-bold normal-case">
              {f.desc}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
