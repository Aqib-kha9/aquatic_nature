"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { MapPin, Sparkle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCollection } from "@/lib/useContent";

interface MemberDetail {
  id: number;
  name: string;
  role: string;
  category: "board" | "ops" | "field" | "support";
  categoryLabel: string;
  image: string;
  qualification?: string;
  location?: string;
  bio: string;
  objectPosition?: string;
}

const memberDataFallback: MemberDetail[] = [
  {
    id: 1,
    name: "DR. ANKIT R. UPADHAYAY",
    role: "CHAIRMAN",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Dr._Ankit_R_Upadhyay_team.jpeg",
    location: "Headquarters, Bhopal",
    bio: "Founding Chairman directing corporate strategy.",
  },
  {
    id: 2,
    name: "MR. SUDHEER KOL",
    role: "MANAGING DIRECTOR",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Mr._Sudheer_Kol.jpeg",
    location: "Headquarters, Bhopal",
    bio: "Heading field execution, aquaculture consultancy.",
  },
  {
    id: 3,
    name: "MISS RAMAN DEEP KAUR",
    role: "CHIEF EXECUTIVE OFFICER",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Miss_Raman_Deep_Kaur.jpeg",
    location: "Headquarters, Bhopal",
    bio: "Leading overall corporate operations.",
  },
  {
    id: 4,
    name: "MR. PRATEEK SINGH",
    role: "CHIEF FUNCTIONAL OFFICER",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Prateek%20Singh.jpg",
    location: "Headquarters, Bhopal",
    bio: "Directing financial and functional planning.",
  },
  {
    id: 5,
    name: "MR. YASHWARDHAN SINGH",
    role: "PROJECT HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/Shri_Yashwardan_Singh.jpeg",
    location: "Regional HQ, Bhopal",
    bio: "Supervising DPR planning and turnkey projects.",
  },
  {
    id: 6,
    name: "MR. SHRINARAYAN SHUKLA",
    role: "STATE HEAD",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Shrinarayan%20Shukla.jpg",
    location: "Bundelkhand Hub, UP",
    bio: "Directing state intervention projects.",
  },
  {
    id: 7,
    name: "MR. KAMLESH KUMAR GARG",
    role: "BRANCH HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Kamlesh%20Kumar%20Garg.jpg",
    location: "Branch Office",
    bio: "Managing regional branch operations.",
  },
  {
    id: 8,
    name: "MRS. PUSHPA KUSHAWAHA",
    role: "FOOD PROCESSING HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Pushpa%20Kushawaha.jpg",
    location: "Food Processing Hub",
    bio: "Leading Mahima ALF Enterprises quality control.",
  },
  {
    id: 9,
    name: "MR. RAVIKANT DHURVEY",
    role: "HR HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Ravikant%20Dhurvey.jpg",
    location: "Headquarters, Bhopal",
    bio: "Overseeing talent acquisition and HR policy.",
  },
  {
    id: 10,
    name: "MRS. RAKHI SHARANAGAT",
    role: "PROJECT OPERATIONAL HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Rakhi%20Sharanagat.jpg",
    location: "Regional HQ, Bhopal",
    bio: "Coordinating multi-district field operations.",
  },
  {
    id: 11,
    name: "MR. ARUN SHARMA",
    role: "ACCOUNTANT",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Arun%20Sharma.jpg",
    location: "Headquarters, Bhopal",
    bio: "Managing accounts and tax compliance.",
  },
  {
    id: 12,
    name: "MR. ANAND SINGH",
    role: "ZONAL MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Anand%20Singh.jpg",
    location: "Regional Hub",
    bio: "Zonal management and operations.",
  },
  {
    id: 13,
    name: "MISS NUPOOR KHANDELVAL",
    role: "DEVELOPMENT & BUS. ANALYSIS",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Nupoor%20Khandelval.jpg",
    location: "Headquarters, Bhopal",
    bio: "Analyzing business growth and strategy.",
  },
  {
    id: 14,
    name: "MR. AZAD SINGH",
    role: "SATNA BRANCH MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Azad%20Singh.jpg",
    location: "Satna Branch",
    bio: "Branch management and operations.",
  },
  {
    id: 15,
    name: "MR. PARTHVI S. RAJPUT",
    role: "DISTRICT PROJECT MGR",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Parthvi%20Singh%20Rajput.jpg",
    location: "District Hub",
    bio: "Executing district-level projects.",
  },
  {
    id: 16,
    name: "MR. DEV VARAT SHARNAGT",
    role: "RURAL DEV MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Dev%20Varat%20Sharnagt.jpg",
    location: "Field Cluster, MP",
    bio: "Executing district-level rural development.",
  },
  {
    id: 17,
    name: "MR. MOHIT AGNIHOTRI",
    role: "DISTRICT HEAD",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Mohit%20Agnihotri.png",
    location: "District Hub",
    bio: "District head and local management.",
  },
  {
    id: 18,
    name: "MISS RAMA PANDEY",
    role: "CHHATARPUR AGRI COORD",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Rama%20Pandey.jpg",
    location: "Chhatarpur Cluster",
    bio: "Managing registered office operations.",
  },
  {
    id: 19,
    name: "MISS POOJA SINGH",
    role: "OFFICE ASSISTANT (R.O.)",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/Team/Pooja%20Singh.jpg",
    location: "Regional Office",
    bio: "Managing regional office administration.",
  },
  {
    id: 20,
    name: "MISS RENU RAJPUT",
    role: "OFFICE ASSISTANT",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/Team/Renu%20Rajput.jpg",
    location: "Headquarters, Bhopal",
    bio: "Coordinating office workflow.",
  },
  {
    id: 21,
    name: "MR. VIRENDRA P. YADAV",
    role: "MARKETING HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Virendra%20Prasad%20Yadav.png",
    location: "Headquarters, Bhopal",
    bio: "Directing branding and product promotion.",
  },
  {
    id: 22,
    name: "MISS ROSHNI GAUTAM",
    role: "SATNA OFFICE ASST",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/Team/Roshni%20Gautam.jpg",
    location: "Satna Office",
    bio: "Office assistance and support.",
  },
  {
    id: 23,
    name: "MR. SURENDRA DALVI",
    role: "SALES EXECUTIVE",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Surendra%20Dalvi.jpg",
    location: "Headquarters, Bhopal",
    bio: "Executing sales strategies.",
  },
  {
    id: 24,
    name: "MR. ANKIT CHOUDHARY",
    role: "PROJECT MANAGER",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Ankit%20Choudhary.jpg",
    location: "Headquarters",
    bio: "Project management.",
  },
  {
    id: 25,
    name: "MR. JIGYANSHU SINGH",
    role: "PROJECT CO-ORDINATOR",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Jigyanshu%20Singh.jpg",
    location: "Headquarters",
    bio: "Project coordination.",
  },
];

const TEAM_FILTERS = [
  { key: "all", label: "All Team" },
  { key: "board", label: "Executive Board" },
  { key: "ops", label: "Management & Ops" },
  { key: "field", label: "Field Operations" },
  { key: "support", label: "Office Support" },
] as const;

export default function TeamPage() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "board" | "ops" | "field" | "support">("all");

  const [teamMemberRows] = useCollection<MemberDetail>(
    "teamMembers",
    { visibleOn: "team-page" },
    memberDataFallback
  );

  const allTeamList = useMemo(
    () => (teamMemberRows.length > 0 ? teamMemberRows : memberDataFallback),
    [teamMemberRows]
  );

  const filteredTeam = useMemo(() => {
    if (activeFilter === "all") return allTeamList;
    return allTeamList.filter((m) => m.category === activeFilter);
  }, [allTeamList, activeFilter]);

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-28 pb-16 sm:pb-24 overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 space-y-10 sm:space-y-12">
        {/* ── Clean Team Header ── */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-foreground/10 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.35em] text-foreground/50 uppercase">
                OUR PEOPLE &amp; LEADERSHIP
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.02]">
              Meet Our <span className="text-brand-secondary italic font-light">Team</span>
            </h1>
            <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-medium">
              Our executive leadership, project specialists, and regional field teams driving sustainable agriculture, aquaculture, and rural empowerment across 49+ districts.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 font-mono shrink-0">
            {TEAM_FILTERS.map((f) => {
              const count =
                f.key === "all"
                  ? allTeamList.length
                  : allTeamList.filter((m) => m.category === f.key).length;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all ${
                    activeFilter === f.key
                      ? "bg-brand-primary text-brand-on-primary shadow-sm"
                      : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
                  }`}
                >
                  {f.label} ({count})
                </button>
              );
            })}
          </div>
        </section>

        {/* ── Standard Company Team Grid (Compact Portraits) ── */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {filteredTeam.map((member, i) => (
            <motion.div
              key={`${member.id}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: Math.min(i * 0.03, 0.25), duration: 0.35 }}
              onClick={() => setLightboxImage(member.image)}
              className="group cursor-pointer rounded-[15px] border border-foreground/10 bg-foreground/[0.015] hover:border-brand-primary hover:shadow-lg transition-all duration-300 p-3.5 sm:p-5 flex flex-col items-center text-center justify-between gap-3"
            >
              <div className="flex flex-col items-center space-y-2.5 w-full">
                {/* Small Centered Portrait */}
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-[14px] overflow-hidden bg-accent border border-foreground/10 group-hover:shadow-md transition-shadow shrink-0 mx-auto">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 80px, 112px"
                    style={{ objectPosition: member.objectPosition ?? "center top" }}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {member.categoryLabel && (
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-primary/15 border border-brand-primary/30 text-[8px] sm:text-[9px] font-mono font-black uppercase tracking-wider text-foreground/75">
                    {member.categoryLabel}
                  </span>
                )}

                <div className="space-y-1">
                  <h2 className="text-xs sm:text-sm lg:text-base font-black tracking-tight text-foreground leading-snug uppercase">
                    {member.name}
                  </h2>
                  <p className="text-[9px] sm:text-[11px] font-mono font-black text-brand-text dark:text-brand-primary uppercase tracking-wider">
                    {member.role}
                  </p>
                  <p className="text-[10px] sm:text-xs text-foreground/70 leading-relaxed font-medium line-clamp-2 pt-0.5">
                    {member.bio}
                  </p>
                </div>
              </div>

              {member.location && (
                <div className="w-full pt-2.5 border-t border-foreground/10 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-mono font-bold text-foreground/50">
                  <MapPin className="w-3 h-3 text-brand-secondary shrink-0" />
                  <span className="truncate">{member.location}</span>
                </div>
              )}
            </motion.div>
          ))}
        </section>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm cursor-zoom-out"
            onClick={() => setLightboxImage(null)}
          >
            <div className="relative w-full max-w-3xl h-[80vh]">
              <Image
                src={lightboxImage}
                alt="Team Member Full View"
                fill
                className="object-contain rounded-lg shadow-2xl"
                sizes="100vw"
                quality={100}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxImage(null);
                }}
                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
