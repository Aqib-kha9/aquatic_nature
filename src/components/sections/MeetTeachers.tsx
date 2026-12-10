"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkle, ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface TeamMember {
  name: string;
  role: string;
  roleDetail: string;
  image: string;
  objectPosition?: string;
  bio: string;
  qualification: string;
}

interface MeetTeachersSection {
  payload?: {
    header?: {
      eyebrow?: string;
      headingLine1?: string;
      headingHighlight?: string;
      headingLine2?: string;
      quote?: string;
      viewLabel?: string;
      viewHref?: string;
    };
    leaders?: TeamMember[];
  };
}

const teamMembersFallback: TeamMember[] = [
  {
    name: "DR. ANKIT R. UPADHYAY",
    role: "CHAIRMAN",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Dr._Ankit_R_Upadhyay_team.jpeg",
    objectPosition: "50% 5%",
    bio: "As the Chairman of AQUATIC Nature Private Limited, Dr. Ankit R. Upadhyay provides strategic leadership to advance the Company's mission of sustainable development, environmental conservation, and rural transformation. With over 5 years of professional experience in rural development and sustainability planning, he guides the organization in delivering innovative solutions across agriculture, aquaculture, environmental management, and community development. He is also a motivational speaker who inspires youth, entrepreneurs, and communities to build a more sustainable and prosperous future.",
    qualification: "Ph.D. in Environmental Science"
  },
  {
    name: "MR. SUDHEER KOL",
    role: "MANAGING DIRECTOR (MD)",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Mr._Sudheer_Kol.jpeg",
    bio: "As the Managing Director of AQUATIC Nature Private Limited, Mr. Sudheer Kol leads the Company's operations, business development, and technical initiatives in aquaculture and allied sectors. Holding a Master of Fisheries Science (Aquaculture), he brings strong technical expertise and practical experience in sustainable aquaculture, fisheries management, and value chain development. His leadership is focused on promoting innovation, enhancing productivity, and creating sustainable livelihood opportunities for farming communities.",
    qualification: "Master of Fisheries Science (Aquaculture)"
  },
  {
    name: "MISS RAMAN DEEP KAUR",
    role: "EXECUTIVE DIRECTOR (ED) & CEO",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Miss_Raman_Deep_Kaur.jpeg",
    bio: "Miss Raman Deep Kaur serves as the Executive Director (ED) and Chief Executive Officer (CEO) of AQUATIC Nature Private Limited. With over 8 years of experience in Rural Development, Women Entrepreneurship, and Community Empowerment, she leads the Company's strategic initiatives focused on sustainable livelihoods, skill development, women-led enterprises, and social impact. Her visionary leadership drives innovation, inclusive growth, and long-term development through collaborative partnerships and community-based solutions.",
    qualification: "Rural Development & Women Entrepreneurship"
  },
  {
    name: "SHRI YASHWARDAN SINGH",
    role: "PROJECT MANAGER",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Shri_Yashwardan_Singh.jpeg",
    bio: "Shri Yashwardan Singh serves as Project Manager at AQUATIC Nature Private Limited, bringing over 8 years of professional experience in agriculture, rural development, and government project implementation. As an Agriculture Expert, he has successfully managed and executed various Central Government schemes across Uttar Pradesh, Madhya Pradesh, Jharkhand, and Chhattisgarh. His expertise includes project planning, field implementation, stakeholder coordination, capacity building, and sustainable agricultural development, contributing to impactful rural transformation initiatives.",
    qualification: "Agriculture Expert & Government Project Specialist"
  }
];

function TeamCard({ member, index, onImageClick }: { member: TeamMember; index: number; onImageClick: () => void }) {
  const [showBio, setShowBio] = useState(false);

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex flex-col items-center text-center group p-3.5 sm:p-6 rounded-[15px] border border-foreground/10 bg-foreground/[0.015] hover:border-brand-primary/60 hover:shadow-lg transition-all duration-300 h-full"
    >
      {/* Compact Centered Portrait */}
      <div 
        onClick={onImageClick}
        className="relative w-20 h-20 sm:w-32 sm:h-32 rounded-[15px] overflow-hidden mb-3 sm:mb-4 bg-accent border border-foreground/10 group-hover:shadow-md transition-shadow duration-500 cursor-pointer shrink-0 mx-auto"
      >
        <Image
          src={member.image}
          alt={member.name}
          fill
          priority={index === 0}
          sizes="(max-width: 640px) 80px, 128px"
          style={{ objectPosition: member.objectPosition ?? "center top" }}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Name & Role */}
      <div className="space-y-1 sm:space-y-1.5 flex-1 flex flex-col items-center">
        <h3 className="text-xs sm:text-base lg:text-lg font-black tracking-tight text-foreground leading-tight">
          {member.name}
        </h3>
        <p className="text-[8px] sm:text-[10px] lg:text-xs font-black tracking-[0.14em] sm:tracking-[0.18em] text-foreground/45 uppercase">
          {member.role}
        </p>
        <p className="text-[8px] sm:text-[10px] font-bold tracking-wider text-brand-primary/90 uppercase max-w-[240px]">
          {member.qualification}
        </p>
      </div>

      {/* Read Bio Toggle */}
      <button
        onClick={() => setShowBio(!showBio)}
        className="mt-3 sm:mt-4 inline-flex items-center justify-center gap-1 text-[9px] sm:text-[10px] font-mono font-bold text-foreground/50 hover:text-brand-primary uppercase tracking-wider transition-colors"
      >
        {showBio ? "Hide Bio ↑" : "Read Bio →"}
      </button>

      {/* Expandable Bio */}
      <AnimatePresence>
        {showBio && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden text-[10px] sm:text-xs text-foreground/70 leading-relaxed font-medium mt-3 pt-3 border-t border-foreground/10 text-left w-full"
          >
            {member.bio}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function MeetTeachers() {
  const [sectionDocs] = useCollection<MeetTeachersSection>("sections", { page: "home", section: "meetTeachers" }, []);
  const meetSection = sectionDocs[0]?.payload;
  const meetHeader = meetSection?.header;
  const teamMembers: TeamMember[] = meetSection?.leaders ?? teamMembersFallback;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="team" className="relative w-full py-16 lg:py-24 px-2 bg-background border-t border-foreground/5 overflow-hidden font-heading">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ── Branded Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div className="flex flex-col items-start space-y-3">
             <div className="flex items-center gap-2">
                <Sparkle className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">{meetHeader?.eyebrow ?? "OUR TEAM"}</span>
             </div>
             
             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-2xl sm:text-3xl lg:text-5xl font-black tracking-tighter text-foreground leading-[0.95] uppercase"
             >
               {meetHeader?.headingLine1 ?? "MEET OUR"} <br />
               <span className="text-brand-secondary italic font-light lowercase">{meetHeader?.headingHighlight ?? "experienced "}</span>{meetHeader?.headingLine2 ?? "EXPERTS"}
             </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative lg:pb-4 border-l-2 border-brand-primary pl-4 max-w-md"
          >
             <p className="text-xs lg:text-sm text-foreground/80 leading-relaxed font-light italic">
               {meetHeader?.quote ?? "“Our team of experienced leaders and specialists guide every vertical to deliver real ground impact across all districts.”"}
             </p>
             <Link 
               href={meetHeader?.viewHref ?? "/team"}
               className="inline-flex items-center gap-2 mt-5 text-[10px] sm:text-xs font-mono font-black text-foreground hover:text-brand-primary uppercase tracking-widest transition-all border-b-2 border-transparent hover:border-brand-primary pb-0.5 w-fit group"
             >
               {meetHeader?.viewLabel ?? "VIEW FULL TEAM DIRECTORY"} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
             </Link>
          </motion.div>
        </div>

        {/* ── Portrait Grid ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {teamMembers.map((member, i) => (
            <TeamCard key={i} member={member} index={i} onImageClick={() => setSelectedImage(member.image)} />
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-brand-primary transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-2xl aspect-[4/5] sm:aspect-[3/4] max-h-[85vh] rounded-[15px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={selectedImage}
                alt="Team Member"
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
