"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Network,
  LayoutGrid,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
  Hand,
  UserCheck,
  Building2,
  Mail,
  Phone,
  MapPin,
  X,
  ExternalLink,
  ChevronRight,
  Sparkle,
  ArrowRight,
  TrendingUp,
  Briefcase,
  Users,
  Megaphone,
  Cog,
  Calculator,
  Target,
  Move,
  MousePointer,
  Touchpad
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

const memberData: Record<number, MemberDetail> = {
  1: {
    id: 1,
    name: "DR. ANKIT R. UPADHYAY",
    role: "CHAIRMAN",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Dr._Ankit_R_Upadhyay_team.jpeg",
    qualification: "Ph.D. in Environmental Science & Aqua Bio-Technology",
    location: "Headquarters, Bhopal",
    bio: "Founding Chairman directing corporate strategy, R&D in aquatic bio-inputs, and pan-India government alliance initiatives."
  },
  2: {
    id: 2,
    name: "MR. SUDHEER KOL",
    role: "MANAGING DIRECTOR (MD)",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Mr._Sudheer_Kol.jpeg",
    qualification: "Master of Fisheries Science (M.F.Sc.)",
    location: "Headquarters, Bhopal",
    bio: "Heading field execution, aquaculture consultancy (AQUACONS), and state operational cluster expansion across MP, UP, CG & RJ."
  },
  3: {
    id: 3,
    name: "MISS RAMAN DEEP KAUR",
    role: "CHIEF EXECUTIVE OFFICER (CEO)",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Miss_Raman_Deep_Kaur.jpeg",
    qualification: "Founder & CEO, LIVOXA Foundation",
    location: "Headquarters, Bhopal",
    bio: "Leading overall corporate operations, AgriXa Career Academy internships, and food processing unit (Mahima ALF & NARIVA Foods)."
  },
  4: {
    id: 4,
    name: "MR. PRATEEK SINGH",
    role: "CHIEF FINANCIAL OFFICER (CFO)",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/alumni_1.png",
    qualification: "Financial Strategy & Banking Relations",
    location: "Headquarters, Bhopal",
    bio: "Directing financial planning, corporate auditing, capital allocation, and rural micro-finance extension schemes."
  },
  5: {
    id: 5,
    name: "MR. YASHWARDAN SINGH",
    role: "COMPANY PROJECT MANAGER",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/Shri_Yashwardan_Singh.jpeg",
    qualification: "Senior Project Operations Specialist",
    location: "Regional HQ, Bhopal",
    bio: "Supervising DPR planning, turnkey hatchery projects, watershed execution, and inter-departmental workflows."
  },
  6: {
    id: 6,
    name: "MRS. RAKHI SHARNAGAT",
    role: "PROJECT OPERATIONS HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/alumni_2.png",
    qualification: "Project Management & Field Monitoring",
    location: "Regional HQ, Bhopal",
    bio: "Coordinating multi-district field operations, monitoring timeline deliverables, and managing project field officers."
  },
  7: {
    id: 7,
    name: "MR. DEVVRAT SHARNAGAT",
    role: "RURAL DEV PROJECT MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/images/alumni_1.png",
    location: "Field Cluster, MP",
    bio: "Executing district-level rural development programs, bio-floc installations, and farmer capacity training camps."
  },
  8: {
    id: 8,
    name: "MR. SHRINRAYA SHUKLA",
    role: "UP STATE OPERATIONS HEAD",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/images/alumni_2.png",
    location: "Bundelkhand Hub, UP",
    bio: "Directing state intervention projects across Bundelkhand districts (Chitrakoot, Banda, Mahoba, Jhansi, Lalitpur)."
  },
  9: {
    id: 9,
    name: "MR. MANISH",
    role: "CHHATARPUR REGIONAL HEAD",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/images/alumni_3.png",
    location: "Chhatarpur Cluster, MP",
    bio: "Managing registered office operations, Kathi incubation facility, and local farmer group extension networks."
  },
  10: {
    id: 10,
    name: "MR. RAVIKANT DHURWAY",
    role: "HEAD HUMAN RESOURCES (HR)",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/parent_1.png",
    location: "Headquarters, Bhopal",
    bio: "Overseeing talent acquisition, AgriXa student internship placements, staff welfare, and corporate HR policy."
  },
  11: {
    id: 11,
    name: "MR. VIRENDRA PRASAD YADAV",
    role: "COMPANY MARKETING MANAGER",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/alumni_3.png",
    location: "Headquarters, Bhopal",
    bio: "Directing branding, bio-input product promotion, NARIVA Foods market expansion, and distributor alliances."
  },
  12: {
    id: 12,
    name: "MRS. PUSHPA KUSHWAHA",
    role: "HEAD - FOOD PROCESSING UNIT",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/parent_2.png",
    location: "Food Processing Hub, Bhopal",
    bio: "Leading Mahima ALF Enterprises & NARIVA Foods quality control, packaging, and rural women self-help group production."
  },
  13: {
    id: 13,
    name: "MR. KAMLESH KUMAR GARG",
    role: "BRANCH HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/alumni_1.png",
    location: "Branch Office",
    bio: "Managing regional branch operations, client relationships, and local distribution logistics."
  },
  14: {
    id: 14,
    name: "MR. ARUN SHARMA",
    role: "COMPANY ACCOUNTANT",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/alumni_2.png",
    location: "Headquarters, Bhopal",
    bio: "Managing accounts, tax compliance, vendor payments, and daily financial reporting."
  },
  15: {
    id: 15,
    name: "MRS. RAKHI SANAGAT",
    role: "OFFICE ASSISTANT",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/images/alumni_3.png",
    location: "Headquarters, Bhopal",
    bio: "Assisting daily office administration, documentation, and executive communication."
  },
  16: {
    id: 16,
    name: "MISS. RENU KARN",
    role: "OFFICE ASSISTANT",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/images/parent_1.png",
    location: "Headquarters, Bhopal",
    bio: "Coordinating office workflow, visitor management, and administrative records."
  }
};

const allTeamList = [
  memberData[1],
  memberData[2],
  memberData[3],
  memberData[5],
  memberData[4],
  memberData[6],
  memberData[11],
  memberData[10],
  memberData[12],
  memberData[13],
  memberData[14],
  memberData[15],
  memberData[16]
];

// Landing Page Style Team Card Component
function LandingStyleTeamCard({ member, index }: { member: MemberDetail; index: number }) {
  const [showBio, setShowBio] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="flex flex-col group cursor-pointer"
    >
      <div className="relative aspect-[4/5] rounded-[15px] overflow-hidden mb-4 bg-accent border border-foreground/5 group-hover:shadow-2xl transition-shadow duration-500">
        <Image
          src={member.image}
          alt={member.name}
          fill
          priority={index === 0}
          sizes="(max-width: 768px) 50vw, 25vw"
          style={{ objectPosition: member.objectPosition ?? "center top" }}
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
        {member.qualification && (
          <p className="text-[7px] sm:text-[8px] lg:text-[10px] font-bold tracking-wider text-[#A8D0A6]/80 uppercase">
            {member.qualification}
          </p>
        )}
      </div>

      <button
        onClick={() => setShowBio(!showBio)}
        className="mt-2 inline-flex items-center gap-1 text-[10px] font-mono font-bold text-foreground/50 hover:text-[#A8D0A6] uppercase tracking-wider transition-colors w-fit"
      >
        {showBio ? "Hide Bio ↑" : "Read Bio →"}
      </button>

      <AnimatePresence>
        {showBio && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden text-[10px] sm:text-xs text-foreground/70 leading-relaxed font-medium mt-2 pt-2 border-t border-foreground/10"
          >
            {member.bio}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TeamPage() {
  const [viewMode, setViewMode] = useState<"canvas" | "grid">("canvas");
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [initialPinchDist, setInitialPinchDist] = useState<number | null>(null);
  const [activeMemberId, setActiveMemberId] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "board" | "ops" | "field">("all");
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showCtrlNotice, setShowCtrlNotice] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const ctrlTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Set lower initial zoom level on mobile devices for optimal framing
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setZoomLevel(0.65);
    }
  }, []);

  // Zoom Controls
  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.15, 2.0));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.15, 0.35));
  const handleResetView = () => {
    const defaultZoom = typeof window !== "undefined" && window.innerWidth < 768 ? 0.65 : 1;
    setZoomLevel(defaultZoom);
    setPan({ x: 0, y: 0 });
  };

  // Fullscreen Toggle
  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (canvasWrapperRef.current?.requestFullscreen) {
        canvasWrapperRef.current.requestFullscreen().catch(() => {});
      }
      setIsFullscreen(true);
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // ── GOOGLE MAPS STYLE CTRL + WHEEL ZOOM LOGIC ──
  const handleWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const zoomFactor = e.deltaY > 0 ? -0.06 : 0.06;
      setZoomLevel((prev) => Math.min(Math.max(prev + zoomFactor, 0.35), 2.0));
    } else {
      if (ctrlTimeoutRef.current) clearTimeout(ctrlTimeoutRef.current);
      setShowCtrlNotice(true);
      ctrlTimeoutRef.current = setTimeout(() => {
        setShowCtrlNotice(false);
      }, 1600);
    }
  };

  // Mouse Drag-to-Pan Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  // ── MOBILE TOUCH HANDLERS (1-FINGER TOUCH PAN & 2-FINGER PINCH ZOOM) ──
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - pan.x,
        y: e.touches[0].clientY - pan.y
      });
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setInitialPinchDist(dist);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1 && isDragging) {
      setPan({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y
      });
    } else if (e.touches.length === 2 && initialPinchDist !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const delta = (dist - initialPinchDist) * 0.006;
      setZoomLevel((prev) => Math.min(Math.max(prev + delta, 0.35), 2.0));
      setInitialPinchDist(dist);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setInitialPinchDist(null);
  };

  const isNodeActive = (cat: string) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "board" && cat === "board") return true;
    if (activeFilter === "ops" && (cat === "ops" || cat === "support")) return true;
    if (activeFilter === "field" && cat === "field") return true;
    return false;
  };

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-x-hidden">
      
      {/* ── 1. HERO BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN (7 COLS) */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2">
              EXECUTIVE LEADERSHIP & TEAM
            </div>

            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              LEADERSHIP TEAM.
            </h1>

            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              ORGANIZATION STRUCTURE.
            </h2>

            {/* VIEW MODE TOGGLE BUTTONS */}
            <div className="flex items-center gap-2 pt-2 font-mono">
              <button
                onClick={() => setViewMode("canvas")}
                className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase flex items-center gap-2 transition-all ${
                  viewMode === "canvas"
                    ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                    : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
                }`}
              >
                <Network className="w-4 h-4" />
                <span>ORGANOGRAM CANVAS VIEW</span>
              </button>

              <button
                onClick={() => setViewMode("grid")}
                className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase flex items-center gap-2 transition-all ${
                  viewMode === "grid"
                    ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                    : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>NORMAL GRID VIEW</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium uppercase tracking-wide pt-2 text-justify max-w-2xl">
              Switch between our interactive Organogram Tree Canvas and standard Team Cards Grid View to explore our executive board, department heads, and regional managers.
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CLEAN IMAGE CONTAINER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
              <img
                src="/about_us.png"
                alt="Aquatic Nature Leadership Team"
                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ── 2. VIEW MODE A: NORMAL TEAM GRID VIEW ── */}
      {viewMode === "grid" && (
        <section className="relative w-full py-12 lg:py-20 px-2 bg-background border-t border-foreground/5 overflow-hidden font-heading max-w-[1400px] mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 lg:mb-16">
            <div className="flex flex-col items-start space-y-4 lg:space-y-6">
              <div className="flex items-center gap-2">
                <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">OUR LEADERSHIP</span>
              </div>
              
              <h2 className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9] uppercase">
                MEET OUR <br />
                <span className="text-[#87CEFA] italic font-light lowercase">experienced </span>EXPERTS
              </h2>
            </div>
            
            <div className="relative lg:pb-4 border-l-2 border-[#A8D0A6] pl-4 max-w-md">
              <p className="text-xs lg:text-sm text-foreground/80 leading-relaxed font-light italic">
                “Our team of experienced leaders and specialists guide every vertical to deliver real ground impact across all districts.”
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {allTeamList.map((member, i) => (
              <LandingStyleTeamCard key={member.id} member={member} index={i} />
            ))}
          </div>

        </section>
      )}

      {/* ── 3. VIEW MODE B: INTERACTIVE ORGANOGRAM CANVAS VIEW (FULLY TOUCH-ENABLED FOR MOBILE) ── */}
      {viewMode === "canvas" && (
        <div ref={canvasWrapperRef} className={`w-full ${
          isFullscreen ? "fixed inset-0 z-[99999] bg-background text-foreground p-4 sm:p-6 overflow-hidden flex flex-col justify-between" : "max-w-[1400px] mx-auto px-2 sm:px-4 lg:px-2 py-4 sm:py-12 border-t border-foreground/10"
        }`}>
          
          {/* Top Controls Toolbar */}
          <div className={`flex flex-col lg:flex-row items-center justify-between gap-4 mb-4 sm:mb-6 p-4 rounded-[15px] border shadow-md font-mono ${
            isFullscreen ? "bg-background border-foreground/20 text-foreground" : "bg-background/90 backdrop-blur-md border-foreground/10"
          }`}>
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] dark:text-[#A8D0A6]">
                <Touchpad className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-black uppercase font-heading text-foreground flex items-center gap-2">
                  <span>Organogram Canvas Engine</span>
                  {isFullscreen && <span className="text-[10px] font-mono font-bold text-[#101827] dark:text-[#A8D0A6] bg-[#A8D0A6] px-2 py-0.5 rounded uppercase">FULLSCREEN</span>}
                </h2>
                <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono text-[#A8D0A6] font-bold uppercase pt-0.5">
                  <Move className="w-3 h-3 text-[#A8D0A6] animate-pulse" />
                  <span>TOUCH & DRAG TO PAN • PINCH / BUTTONS TO ZOOM</span>
                </div>
              </div>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono justify-center">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                  activeFilter === "all" ? "bg-[#A8D0A6] text-[#101827] shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
                }`}
              >
                ALL (16)
              </button>
              <button
                onClick={() => setActiveFilter("board")}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                  activeFilter === "board" ? "bg-blue-600 text-white shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
                }`}
              >
                BOARD (3)
              </button>
              <button
                onClick={() => setActiveFilter("ops")}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                  activeFilter === "ops" ? "bg-teal-600 text-white shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
                }`}
              >
                OPS (9)
              </button>
              <button
                onClick={() => setActiveFilter("field")}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                  activeFilter === "field" ? "bg-amber-600 text-white shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
                }`}
              >
                FIELD (4)
              </button>
            </div>

            {/* Canvas Controls */}
            <div className="flex items-center gap-2 font-mono">
              <button
                onClick={handleZoomOut}
                className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 active:scale-95 transition-all flex items-center gap-1 text-xs font-mono font-bold"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <span className="px-3 py-1 rounded-md bg-[#101827] text-[#A8D0A6] text-xs font-mono font-black border border-[#A8D0A6]/30">
                {Math.round(zoomLevel * 100)}%
              </span>

              <button
                onClick={handleZoomIn}
                className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 active:scale-95 transition-all flex items-center gap-1 text-xs font-mono font-bold"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                onClick={handleResetView}
                className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 active:scale-95 transition-all flex items-center gap-1 text-xs font-mono font-bold"
                title="Reset View"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={toggleFullscreen}
                className="px-3 sm:px-4 py-2 rounded-lg bg-[#A8D0A6] text-[#101827] hover:bg-[#96c494] active:scale-95 transition-transform flex items-center gap-1.5 text-xs font-mono font-black shadow-md"
                title="Toggle Fullscreen Canvas"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-4 h-4" />
                    <span className="hidden sm:inline">EXIT FULLSCREEN</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-4 h-4" />
                    <span className="hidden sm:inline">FULLSCREEN</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* ── CANVAS VIEWPORT CONTAINER WITH MOUSE & TOUCH EVENT HANDLERS ── */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onDoubleClick={handleResetView}
            onWheel={handleWheelZoom}
            style={{ touchAction: "none" }}
            className={`w-full overflow-hidden flex-1 rounded-[20px] border shadow-inner relative user-select-none touch-none ${
              isFullscreen ? "bg-background border-foreground/20 h-[calc(100vh-140px)]" : "bg-foreground/[0.01] border-foreground/10 min-h-[580px] sm:min-h-[720px]"
            } ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
          >

            {/* ── GOOGLE MAPS STYLE OVERLAY NOTICE ── */}
            <AnimatePresence>
              {showCtrlNotice && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center pointer-events-none"
                >
                  <div className="bg-[#101827]/95 border-2 border-[#A8D0A6] text-[#A8D0A6] px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2.5 font-mono font-black text-xs sm:text-base uppercase tracking-wider">
                    <MousePointer className="w-4 h-4 text-[#A8D0A6] animate-bounce" />
                    <span>Use ctrl + scroll to zoom canvas</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0px) scale(${zoomLevel})`,
                transformOrigin: "center center",
                transition: isDragging ? "none" : "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                willChange: "transform"
              }}
              className="w-full flex flex-col items-center justify-center space-y-0 px-2 sm:px-4 pt-12 sm:pt-16 pb-20"
            >

              {/* ── TOP CASCADE: NODE 1 (CHAIRMAN) ── */}
              <div className="flex items-center justify-center relative w-full">
                <div
                  className={`relative group cursor-pointer transition-all duration-300 ${isNodeActive("board") ? "opacity-100" : "opacity-30"}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMemberId(activeMemberId === 1 ? null : 1);
                  }}
                >
                  <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-blue-600 text-white font-mono font-black text-sm flex items-center justify-center z-20 shadow-lg border-2 border-white">
                    1
                  </div>

                  <div className={`w-[340px] sm:w-[500px] rounded-[18px] bg-background border-2 ${activeMemberId === 1 ? "border-blue-600 shadow-[0_0_35px_rgba(37,99,235,0.6)] scale-102" : "border-blue-600"} p-4 sm:p-5 flex items-center gap-3 sm:gap-5 shadow-xl group-hover:scale-105 transition-all duration-300`}>
                    <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-[12px] overflow-hidden border-2 border-foreground/10 shrink-0 bg-foreground/5 shadow-md">
                      <img src="/images/Dr._Ankit_R_Upadhyay_team.jpeg" alt="Dr. Ankit R. Upadhyay" className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="space-y-1 sm:space-y-1.5 text-left">
                      <span className="text-[10px] sm:text-xs font-mono font-black uppercase text-blue-600 tracking-wider block bg-blue-600/10 px-2.5 py-0.5 rounded-full w-fit">
                        CHAIRMAN
                      </span>
                      <h3 className="text-lg sm:text-2xl font-black font-heading text-foreground uppercase leading-tight group-hover:text-blue-600 transition-colors">
                        Dr. Ankit R. Upadhyay
                      </h3>
                      <p className="text-[10px] sm:text-xs font-mono text-foreground/60 uppercase">Ph.D. in Environmental Science</p>
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-[#A8D0A6] uppercase tracking-wider block pt-1">
                        {activeMemberId === 1 ? "HIDE PROFILE CALLOUT ▲" : "CLICK FOR ARROW PROFILE CALLOUT ↗"}
                      </span>
                    </div>
                  </div>

                  {/* SILKY SVG DASHED ARROW ANIMATION */}
                  <AnimatePresence>
                    {activeMemberId === 1 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: 10, filter: "blur(6px)" }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.9, y: 5, filter: "blur(4px)" }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        className="absolute left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-[510px] top-full sm:-top-12 z-40 flex flex-col sm:flex-row items-center sm:items-start shrink-0 pointer-events-auto mt-4 sm:mt-0"
                      >
                        <svg className="hidden sm:block w-24 h-24 overflow-visible shrink-0 pointer-events-none" viewBox="0 0 100 100">
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            d="M 0,60 C 40,60 40,15 95,15"
                            fill="none"
                            stroke="#059669"
                            strokeWidth="3"
                            strokeDasharray="6 4"
                          />
                          <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} cx="95" cy="15" r="5" fill="#059669" />
                        </svg>

                        <div className="w-[300px] sm:w-[380px] rounded-[16px] border-2 border-emerald-600 bg-background shadow-2xl overflow-hidden font-mono translate-x-0 sm:translate-x-2 translate-y-0 sm:-translate-y-6">
                          <div className="bg-emerald-600 text-white px-4 sm:px-5 py-2.5 flex items-center justify-between font-black text-xs uppercase tracking-wider">
                            <div className="flex items-center gap-2">
                              <UserCheck className="w-4 h-4 text-emerald-200" />
                              <span>CHAIRMAN PROFILE</span>
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); setActiveMemberId(null); }} className="p-1 rounded-full hover:bg-white/20 text-white transition-colors">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="p-4 space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-emerald-600 shrink-0 shadow">
                                <img src={memberData[1].image} alt={memberData[1].name} className="w-full h-full object-cover object-top" />
                              </div>
                              <div>
                                <h4 className="text-xs sm:text-sm font-black font-heading text-foreground uppercase">{memberData[1].name}</h4>
                                <p className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-600 uppercase">{memberData[1].qualification}</p>
                              </div>
                            </div>
                            <p className="text-xs text-foreground/80 font-mono leading-relaxed uppercase border-t border-emerald-600/20 pt-2 text-justify">
                              {memberData[1].bio}
                            </p>
                            <div className="flex items-center justify-between text-[10px] font-mono text-foreground/60 uppercase pt-1 border-t border-emerald-600/20">
                              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-600" /> {memberData[1].location}</span>
                              <Link href="/contact" className="text-emerald-600 font-bold hover:underline">CONTACT →</Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="w-0.5 h-10 bg-blue-600" />

              {/* ── TOP CASCADE: NODE 2 (MD) ── */}
              <div className="flex items-center justify-center relative w-full">
                <div
                  className={`relative group cursor-pointer transition-all duration-300 ${isNodeActive("board") ? "opacity-100" : "opacity-30"}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMemberId(activeMemberId === 2 ? null : 2);
                  }}
                >
                  <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-emerald-600 text-white font-mono font-black text-sm flex items-center justify-center z-20 shadow-lg border-2 border-white">
                    2
                  </div>

                  <div className={`w-[340px] sm:w-[500px] rounded-[18px] bg-background border-2 ${activeMemberId === 2 ? "border-emerald-600 shadow-[0_0_35px_rgba(5,150,105,0.6)] scale-102" : "border-emerald-600"} p-4 sm:p-5 flex items-center gap-3 sm:gap-5 shadow-xl group-hover:scale-105 transition-all duration-300`}>
                    <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-[12px] overflow-hidden border-2 border-foreground/10 shrink-0 bg-foreground/5 shadow-md">
                      <img src="/images/Mr._Sudheer_Kol.jpeg" alt="Mr. Sudheer Kol" className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="space-y-1 sm:space-y-1.5 text-left">
                      <span className="text-[10px] sm:text-xs font-mono font-black uppercase text-emerald-600 tracking-wider block bg-emerald-600/10 px-2.5 py-0.5 rounded-full w-fit">
                        MANAGING DIRECTOR (MD)
                      </span>
                      <h3 className="text-lg sm:text-2xl font-black font-heading text-foreground uppercase leading-tight group-hover:text-emerald-600 transition-colors">
                        Mr. Sudheer Kol
                      </h3>
                      <p className="text-[10px] sm:text-xs font-mono text-foreground/60 uppercase">Master of Fisheries Science</p>
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-[#A8D0A6] uppercase tracking-wider block pt-1">
                        {activeMemberId === 2 ? "HIDE PROFILE CALLOUT ▲" : "↖ CLICK FOR ARROW PROFILE CALLOUT"}
                      </span>
                    </div>
                  </div>

                  {/* SILKY SVG DASHED ARROW ANIMATION */}
                  <AnimatePresence>
                    {activeMemberId === 2 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85, x: 10, filter: "blur(6px)" }}
                        animate={{ opacity: 1, scale: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.9, x: -5, filter: "blur(4px)" }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        className="absolute left-1/2 -translate-x-1/2 sm:translate-x-0 sm:-left-[390px] top-full sm:top-0 z-40 flex flex-col sm:flex-row-reverse items-center shrink-0 pointer-events-auto mt-4 sm:mt-0"
                      >
                        <svg className="hidden sm:block w-24 h-24 overflow-visible shrink-0 pointer-events-none" viewBox="0 0 100 100">
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            d="M 100,50 C 60,50 60,50 5,50"
                            fill="none"
                            stroke="#059669"
                            strokeWidth="3"
                            strokeDasharray="6 4"
                          />
                          <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} cx="5" cy="50" r="5" fill="#059669" />
                        </svg>

                        <div className="w-[300px] sm:w-[380px] rounded-[16px] border-2 border-emerald-600 bg-background shadow-2xl overflow-hidden font-mono translate-x-0 sm:-translate-x-2">
                          <div className="bg-emerald-600 text-white px-4 sm:px-5 py-2.5 flex items-center justify-between font-black text-xs uppercase tracking-wider">
                            <div className="flex items-center gap-2">
                              <UserCheck className="w-4 h-4 text-emerald-200" />
                              <span>MD EXECUTIVE PROFILE</span>
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); setActiveMemberId(null); }} className="p-1 rounded-full hover:bg-white/20 text-white transition-colors">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="p-4 space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-emerald-600 shrink-0 shadow">
                                <img src={memberData[2].image} alt={memberData[2].name} className="w-full h-full object-cover object-top" />
                              </div>
                              <div>
                                <h4 className="text-xs sm:text-sm font-black font-heading text-foreground uppercase">{memberData[2].name}</h4>
                                <p className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-600 uppercase">{memberData[2].qualification}</p>
                              </div>
                            </div>
                            <p className="text-xs text-foreground/80 font-mono leading-relaxed uppercase border-t border-emerald-600/20 pt-2 text-justify">
                              {memberData[2].bio}
                            </p>
                            <div className="flex items-center justify-between text-[10px] font-mono text-foreground/60 uppercase pt-1 border-t border-emerald-600/20">
                              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-600" /> {memberData[2].location}</span>
                              <Link href="/contact" className="text-emerald-600 font-bold hover:underline">CONTACT →</Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="w-0.5 h-10 bg-emerald-600" />

              {/* ── TOP CASCADE: NODE 3 (CEO) ── */}
              <div className="flex items-center justify-center relative w-full">
                <div
                  className={`relative group cursor-pointer transition-all duration-300 ${isNodeActive("board") ? "opacity-100" : "opacity-30"}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMemberId(activeMemberId === 3 ? null : 3);
                  }}
                >
                  <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-blue-600 text-white font-mono font-black text-sm flex items-center justify-center z-20 shadow-lg border-2 border-white">
                    3
                  </div>

                  <div className={`w-[340px] sm:w-[500px] rounded-[18px] bg-background border-2 ${activeMemberId === 3 ? "border-blue-600 shadow-[0_0_35px_rgba(37,99,235,0.6)] scale-102" : "border-blue-600"} p-4 sm:p-5 flex items-center gap-3 sm:gap-5 shadow-xl group-hover:scale-105 transition-all duration-300`}>
                    <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-[12px] overflow-hidden border-2 border-foreground/10 shrink-0 bg-foreground/5 shadow-md">
                      <img src="/images/Miss_Raman_Deep_Kaur.jpeg" alt="Miss Raman Deep Kaur" className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="space-y-1 sm:space-y-1.5 text-left">
                      <span className="text-[10px] sm:text-xs font-mono font-black uppercase text-blue-600 tracking-wider block bg-blue-600/10 px-2.5 py-0.5 rounded-full w-fit">
                        CHIEF EXECUTIVE OFFICER (CEO)
                      </span>
                      <h3 className="text-lg sm:text-2xl font-black font-heading text-foreground uppercase leading-tight group-hover:text-blue-600 transition-colors">
                        Miss Raman Deep Kaur
                      </h3>
                      <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 uppercase">Founder & CEO</p>
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-[#A8D0A6] uppercase tracking-wider block pt-1">
                        {activeMemberId === 3 ? "HIDE PROFILE CALLOUT ▲" : "CLICK FOR ARROW PROFILE CALLOUT ↘"}
                      </span>
                    </div>
                  </div>

                  {/* SILKY SVG DASHED ARROW ANIMATION */}
                  <AnimatePresence>
                    {activeMemberId === 3 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: -10, filter: "blur(6px)" }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.9, y: -5, filter: "blur(4px)" }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        className="absolute left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-[510px] top-full sm:top-6 z-40 flex flex-col sm:flex-row items-center sm:items-start shrink-0 pointer-events-auto mt-4 sm:mt-0"
                      >
                        <svg className="hidden sm:block w-24 h-24 overflow-visible shrink-0 pointer-events-none" viewBox="0 0 100 100">
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            d="M 0,20 C 40,20 40,75 95,75"
                            fill="none"
                            stroke="#059669"
                            strokeWidth="3"
                            strokeDasharray="6 4"
                          />
                          <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} cx="95" cy="75" r="5" fill="#059669" />
                        </svg>

                        <div className="w-[300px] sm:w-[380px] rounded-[16px] border-2 border-emerald-600 bg-background shadow-2xl overflow-hidden font-mono translate-x-0 sm:translate-x-2 translate-y-0 sm:translate-y-8">
                          <div className="bg-emerald-600 text-white px-4 sm:px-5 py-2.5 flex items-center justify-between font-black text-xs uppercase tracking-wider">
                            <div className="flex items-center gap-2">
                              <UserCheck className="w-4 h-4 text-emerald-200" />
                              <span>CEO EXECUTIVE PROFILE</span>
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); setActiveMemberId(null); }} className="p-1 rounded-full hover:bg-white/20 text-white transition-colors">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="p-4 space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-emerald-600 shrink-0 shadow">
                                <img src={memberData[3].image} alt={memberData[3].name} className="w-full h-full object-cover object-top" />
                              </div>
                              <div>
                                <h4 className="text-xs sm:text-sm font-black font-heading text-foreground uppercase">{memberData[3].name}</h4>
                                <p className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-600 uppercase">{memberData[3].qualification}</p>
                              </div>
                            </div>
                            <p className="text-xs text-foreground/80 font-mono leading-relaxed uppercase border-t border-emerald-600/20 pt-2 text-justify">
                              {memberData[3].bio}
                            </p>
                            <div className="flex items-center justify-between text-[10px] font-mono text-foreground/60 uppercase pt-1 border-t border-emerald-600/20">
                              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-600" /> {memberData[3].location}</span>
                              <Link href="/contact" className="text-emerald-600 font-bold hover:underline">CONTACT →</Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="w-0.5 h-12 bg-blue-600" />

              {/* ── MAIN HORIZONTAL BRANCH LINE ── */}
              <div className="w-[1350px] h-0.5 bg-blue-600 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-white" />
              </div>

              {/* ── MIDDLE ROW: NODES 4, 5, 11, 10, 12, 13, 14 & ASSISTANTS ── */}
              <div className="pt-8 flex items-start gap-4 justify-between w-[1400px]">
                
                {/* Node 4: CFO */}
                <div className={`flex flex-col items-center relative group w-[175px] cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 4 ? null : 4); }}>
                  <div className="w-0.5 h-8 bg-blue-600 -mt-8 mb-0" />
                  <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-teal-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                    4
                  </div>
                  <div className="w-full rounded-[14px] bg-background border-2 border-teal-500 p-4 text-center space-y-2.5 shadow-md group-hover:scale-105 transition-all">
                    <div className="flex items-center justify-center gap-1 text-teal-600 text-xs font-mono font-black uppercase">
                      <TrendingUp className="w-4 h-4" />
                      <span>CFO</span>
                    </div>
                    <div className="w-18 h-18 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                      <img src="/images/alumni_1.png" alt="Mr. Prateek Singh" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Prateek Singh</h4>
                  </div>
                </div>

                {/* Node 5: COMPANY PROJECT MANAGER */}
                <div className="flex flex-col items-center relative group w-[185px]">
                  <div className="w-0.5 h-8 bg-blue-600 -mt-8 mb-0" />
                  <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-orange-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                    5
                  </div>
                  <div className={`w-full rounded-[14px] bg-background border-2 border-orange-500 p-4 text-center space-y-2.5 shadow-md group-hover:scale-105 transition-all cursor-pointer ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 5 ? null : 5); }}>
                    <div className="flex items-center justify-center gap-1 text-orange-600 text-xs font-mono font-black uppercase">
                      <Briefcase className="w-4 h-4" />
                      <span>PROJECT MGR</span>
                    </div>
                    <div className="w-18 h-18 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                      <img src="/images/Shri_Yashwardan_Singh.jpeg" alt="Mr. Yashwardan Singh" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Yashwardan Singh</h4>
                  </div>

                  <div className="w-0.5 h-10 bg-orange-500 my-1" />

                  {/* Node 6: PROJECT OPERATIONS HEAD */}
                  <div className={`relative group w-[280px] cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 6 ? null : 6); }}>
                    <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-orange-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                      6
                    </div>
                    <div className="w-full rounded-[14px] bg-background border-2 border-orange-500 p-3.5 flex items-center gap-3.5 shadow-md group-hover:scale-105 transition-all">
                      <div className="w-16 h-16 rounded-[10px] overflow-hidden border border-foreground/10 shrink-0 shadow-sm">
                        <img src="/images/alumni_2.png" alt="Mrs. Rakhi Sharnagat" className="w-full h-full object-cover object-top" />
                      </div>
                      <div className="space-y-0.5 text-left">
                        <span className="text-[9px] font-mono font-black uppercase text-orange-600 block">PROJECT OPERATIONS HEAD</span>
                        <p className="text-[9px] font-mono text-foreground/60 uppercase">Regional Office, Bhopal</p>
                        <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mrs. Rakhi Sharnagat</h4>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Node 11: MARKETING MANAGER */}
                <div className={`flex flex-col items-center relative group w-[175px] cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 11 ? null : 11); }}>
                  <div className="w-0.5 h-8 bg-blue-600 -mt-8 mb-0" />
                  <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-pink-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                    11
                  </div>
                  <div className="w-full rounded-[14px] bg-background border-2 border-pink-500 p-4 text-center space-y-2.5 shadow-md group-hover:scale-105 transition-all">
                    <div className="flex items-center justify-center gap-1 text-pink-600 text-xs font-mono font-black uppercase">
                      <Megaphone className="w-4 h-4" />
                      <span>MARKETING</span>
                    </div>
                    <div className="w-18 h-18 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                      <img src="/images/alumni_3.png" alt="Mr. Virendra Prasad Yadav" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Virendra Prasad Yadav</h4>
                  </div>
                </div>

                {/* Node 10: HR MANAGER */}
                <div className={`flex flex-col items-center relative group w-[175px] cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 10 ? null : 10); }}>
                  <div className="w-0.5 h-8 bg-blue-600 -mt-8 mb-0" />
                  <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-teal-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                    10
                  </div>
                  <div className="w-full rounded-[14px] bg-background border-2 border-teal-600 p-4 text-center space-y-2.5 shadow-md group-hover:scale-105 transition-all">
                    <div className="flex items-center justify-center gap-1 text-teal-600 text-xs font-mono font-black uppercase">
                      <Users className="w-4 h-4" />
                      <span>HR MANAGER</span>
                    </div>
                    <div className="w-18 h-18 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                      <img src="/images/parent_1.png" alt="Mr. Ravikant Dhurway" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Ravikant Dhurway</h4>
                  </div>
                </div>

                {/* Node 12: HEAD - FOOD PROCESSING */}
                <div className={`flex flex-col items-center relative group w-[175px] cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 12 ? null : 12); }}>
                  <div className="w-0.5 h-8 bg-blue-600 -mt-8 mb-0" />
                  <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-purple-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                    12
                  </div>
                  <div className="w-full rounded-[14px] bg-background border-2 border-purple-500 p-4 text-center space-y-2.5 shadow-md group-hover:scale-105 transition-all">
                    <div className="flex items-center justify-center gap-1 text-purple-600 text-xs font-mono font-black uppercase">
                      <Cog className="w-4 h-4" />
                      <span>FOOD PROC.</span>
                    </div>
                    <div className="w-18 h-18 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                      <img src="/images/parent_2.png" alt="Mrs. Pushpa Kushwaha" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mrs. Pushpa Kushwaha</h4>
                  </div>
                </div>

                {/* Node 13: BRANCH HEAD */}
                <div className={`flex flex-col items-center relative group w-[175px] cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 13 ? null : 13); }}>
                  <div className="w-0.5 h-8 bg-blue-600 -mt-8 mb-0" />
                  <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-indigo-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                    13
                  </div>
                  <div className="w-full rounded-[14px] bg-background border-2 border-indigo-500 p-4 text-center space-y-2.5 shadow-md group-hover:scale-105 transition-all">
                    <div className="flex items-center justify-center gap-1 text-indigo-600 text-xs font-mono font-black uppercase">
                      <Building2 className="w-4 h-4" />
                      <span>BRANCH HEAD</span>
                    </div>
                    <div className="w-18 h-18 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                      <img src="/images/alumni_1.png" alt="Mr. Kamlesh Kumar Garg" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Kamlesh Kumar Garg</h4>
                  </div>
                </div>

                {/* Node 14: COMPANY ACCOUNTANT + SIDE BRANCH TO 15 & 16 */}
                <div className="flex items-center gap-5 relative group">
                  
                  <div className={`flex flex-col items-center relative w-[175px] cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 14 ? null : 14); }}>
                    <div className="w-0.5 h-8 bg-blue-600 -mt-8 mb-0" />
                    <div className="absolute -top-3.5 -left-2.5 w-7 h-7 rounded-full bg-amber-600 text-white font-mono font-black text-xs flex items-center justify-center z-20 shadow-md">
                      14
                    </div>
                    <div className="w-full rounded-[14px] bg-background border-2 border-amber-500 p-4 text-center space-y-2.5 shadow-md group-hover:scale-105 transition-all">
                      <div className="flex items-center justify-center gap-1 text-amber-600 text-xs font-mono font-black uppercase">
                        <Calculator className="w-4 h-4" />
                        <span>ACCOUNTANT</span>
                      </div>
                      <div className="w-18 h-18 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                        <img src="/images/alumni_2.png" alt="Mr. Arun Sharma" className="w-full h-full object-cover object-top" />
                      </div>
                      <h4 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Arun Sharma</h4>
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-0.5 border-t-2 border-dashed border-blue-500" />
                  </div>

                  <div className="space-y-4 w-[210px]">
                    {/* Node 15 */}
                    <div className={`relative group cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 15 ? null : 15); }}>
                      <div className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-teal-600 text-white font-mono font-black text-[10px] flex items-center justify-center z-20 shadow-md">
                        15
                      </div>
                      <div className="w-full rounded-[12px] bg-background border-2 border-teal-500 p-3 flex items-center gap-3 shadow-md group-hover:scale-105 transition-all">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-foreground/10 shrink-0 shadow-sm">
                          <img src="/images/alumni_3.png" alt="Mrs. Rakhi Sanagat" className="w-full h-full object-cover object-top" />
                        </div>
                        <div>
                          <span className="text-[9px] font-mono font-black uppercase text-teal-600 block">OFFICE ASSISTANT</span>
                          <h5 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mrs. Rakhi Sanagat</h5>
                        </div>
                      </div>
                    </div>

                    {/* Node 16 */}
                    <div className={`relative group cursor-pointer transition-opacity duration-300 ${isNodeActive("ops") ? "opacity-100" : "opacity-30"}`} onClick={(e) => { e.stopPropagation(); setActiveMemberId(activeMemberId === 16 ? null : 16); }}>
                      <div className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-teal-600 text-white font-mono font-black text-[10px] flex items-center justify-center z-20 shadow-md">
                        16
                      </div>
                      <div className="w-full rounded-[12px] bg-background border-2 border-teal-500 p-3 flex items-center gap-3 shadow-md group-hover:scale-105 transition-all">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-foreground/10 shrink-0 shadow-sm">
                          <img src="/images/parent_1.png" alt="Miss. Renu Karn" className="w-full h-full object-cover object-top" />
                        </div>
                        <div>
                          <span className="text-[9px] font-mono font-black uppercase text-teal-600 block">OFFICE ASSISTANT</span>
                          <h5 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Miss. Renu Karn</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* ── BOTTOM FIELD OPERATIONS ROW (CONNECTED BELOW NODE 6) ── */}
              <div className="pt-12 flex flex-col items-center w-full">
                
                <div className="w-0.5 h-10 bg-orange-500" />
                <div className="w-[1000px] h-0.5 bg-amber-500" />

                <div className="grid grid-cols-4 gap-8 w-[1100px] pt-6">
                  
                  <div className={`relative group transition-opacity duration-300 ${isNodeActive("field") ? "opacity-100" : "opacity-30"}`}>
                    <div className="w-0.5 h-6 bg-amber-500 absolute -top-6 left-1/2 -translate-x-1/2" />
                    <div className="p-4 rounded-[14px] bg-background border-2 border-amber-500 space-y-2.5 shadow-md text-center">
                      <div className="flex items-center justify-center gap-1 text-amber-600 text-[9px] font-mono font-black uppercase">
                        <Users className="w-3.5 h-3.5" />
                        <span>RURAL DEV PM</span>
                      </div>
                      <div className="w-16 h-16 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                        <img src="/images/alumni_1.png" alt="Mr. Devvrat Sharnagat" className="w-full h-full object-cover object-top" />
                      </div>
                      <h5 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Devvrat Sharnagat</h5>
                    </div>
                  </div>

                  <div className={`relative group transition-opacity duration-300 ${isNodeActive("field") ? "opacity-100" : "opacity-30"}`}>
                    <div className="w-0.5 h-6 bg-amber-500 absolute -top-6 left-1/2 -translate-x-1/2" />
                    <div className="p-4 rounded-[14px] bg-background border-2 border-amber-500 space-y-2.5 shadow-md text-center">
                      <div className="flex items-center justify-center gap-1 text-amber-600 text-[9px] font-mono font-black uppercase">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>UP STATE HEAD</span>
                      </div>
                      <div className="w-16 h-16 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                        <img src="/images/alumni_2.png" alt="Mr. Shrinraya Shukla" className="w-full h-full object-cover object-top" />
                      </div>
                      <h5 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Shrinraya Shukla</h5>
                    </div>
                  </div>

                  <div className={`relative group transition-opacity duration-300 ${isNodeActive("field") ? "opacity-100" : "opacity-30"}`}>
                    <div className="w-0.5 h-6 bg-amber-500 absolute -top-6 left-1/2 -translate-x-1/2" />
                    <div className="p-4 rounded-[14px] bg-background border-2 border-amber-500 space-y-2.5 shadow-md text-center">
                      <div className="flex items-center justify-center gap-1 text-amber-600 text-[9px] font-mono font-black uppercase">
                        <Target className="w-3.5 h-3.5" />
                        <span>CHHATARPUR HEAD</span>
                      </div>
                      <div className="w-16 h-16 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                        <img src="/images/alumni_3.png" alt="Mr. Manish" className="w-full h-full object-cover object-top" />
                      </div>
                      <h5 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Mr. Manish</h5>
                    </div>
                  </div>

                  <div className={`relative group transition-opacity duration-300 ${isNodeActive("field") ? "opacity-100" : "opacity-30"}`}>
                    <div className="w-0.5 h-6 bg-amber-500 absolute -top-6 left-1/2 -translate-x-1/2" />
                    <div className="p-4 rounded-[14px] bg-background border-2 border-amber-500 space-y-2.5 shadow-md text-center">
                      <div className="flex items-center justify-center gap-1 text-amber-600 text-[9px] font-mono font-black uppercase">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>SATNA MANAGER</span>
                      </div>
                      <div className="w-16 h-16 rounded-[10px] overflow-hidden border border-foreground/10 mx-auto shadow-sm">
                        <img src="/images/parent_1.png" alt="Shri Azad Singh" className="w-full h-full object-cover object-top" />
                      </div>
                      <h5 className="text-xs font-black font-heading text-foreground uppercase leading-tight">Shri Azad Singh</h5>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      )}

      {/* ── CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6 font-mono">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-3xl font-black uppercase font-heading text-[#A8D0A6]">Connect With Our Leadership</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold uppercase tracking-wider max-w-xl leading-relaxed">
              Inquire about strategic partnerships, consultancy projects, or career opportunities.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-lg shrink-0 flex items-center justify-center gap-2 text-center"
          >
            <span>GET IN TOUCH</span> <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </main>
  );
}
