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
    name: "DR. ANKIT R. UPADHAYAY",
    role: "CHAIRMAN",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Dr._Ankit_R_Upadhyay_team.jpeg",
    location: "Headquarters, Bhopal",
    bio: "Founding Chairman directing corporate strategy."
  },
  2: {
    id: 2,
    name: "MR. SUDHEER KOL",
    role: "MANAGING DIRECTOR",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Mr._Sudheer_Kol.jpeg",
    location: "Headquarters, Bhopal",
    bio: "Heading field execution, aquaculture consultancy."
  },
  3: {
    id: 3,
    name: "MISS RAMAN DEEP KAUR",
    role: "CHIEF EXECUTIVE OFFICER",
    category: "board",
    categoryLabel: "EXECUTIVE BOARD",
    image: "/images/Miss_Raman_Deep_Kaur.jpeg",
    location: "Headquarters, Bhopal",
    bio: "Leading overall corporate operations."
  },
  4: {
    id: 4,
    name: "MR. PRATEEK SINGH",
    role: "CHIEF FUNCTIONAL OFFICER",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Prateek%20Singh.jpg",
    location: "Headquarters, Bhopal",
    bio: "Directing financial and functional planning."
  },
  5: {
    id: 5,
    name: "MR. YASHWARDHAN SINGH",
    role: "PROJECT HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/images/Shri_Yashwardan_Singh.jpeg",
    location: "Regional HQ, Bhopal",
    bio: "Supervising DPR planning and turnkey projects."
  },
  6: {
    id: 6,
    name: "MR. SHRINARAYAN SHUKLA",
    role: "STATE HEAD",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Shrinarayan%20Shukla.jpg",
    location: "Bundelkhand Hub, UP",
    bio: "Directing state intervention projects."
  },
  7: {
    id: 7,
    name: "MR. KAMLESH KUMAR GARG",
    role: "BRANCH HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Kamlesh%20Kumar%20Garg.jpg",
    location: "Branch Office",
    bio: "Managing regional branch operations."
  },
  8: {
    id: 8,
    name: "MRS. PUSHPA KUSHAWAHA",
    role: "FOOD PROCESSING UNIT / PRODUCTION HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Pushpa%20Kushawaha.jpg",
    location: "Food Processing Hub",
    bio: "Leading Mahima ALF Enterprises quality control."
  },
  9: {
    id: 9,
    name: "MR. RAVIKANT DHURVEY",
    role: "HR HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Ravikant%20Dhurvey.jpg",
    location: "Headquarters, Bhopal",
    bio: "Overseeing talent acquisition and HR policy."
  },
  10: {
    id: 10,
    name: "MRS. RAKHI SHARANAGAT",
    role: "PROJECT OPERATIONAL HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Rakhi%20Sharanagat.jpg",
    location: "Regional HQ, Bhopal",
    bio: "Coordinating multi-district field operations."
  },
  11: {
    id: 11,
    name: "MR. ARUN SHARMA",
    role: "ACCOUNTANT",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Arun%20Sharma.jpg",
    location: "Headquarters, Bhopal",
    bio: "Managing accounts and tax compliance."
  },
  12: {
    id: 12,
    name: "MR. ANAND SINGH",
    role: "ZONAL MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Anand%20Singh.jpg",
    location: "Regional Hub",
    bio: "Zonal management and operations."
  },
  13: {
    id: 13,
    name: "MISS NUPOOR KHANDELVAL",
    role: "DEVELOPMENT & BUSINESS ANALYSIS",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Nupoor%20Khandelval.jpg",
    location: "Headquarters, Bhopal",
    bio: "Analyzing business growth and strategy."
  },
  14: {
    id: 14,
    name: "MR. AZAD SINGH",
    role: "SATNA BRANCH MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Azad%20Singh.jpg",
    location: "Satna Branch",
    bio: "Branch management and operations."
  },
  15: {
    id: 15,
    name: "MR. PARTHVI SINGH RAJPUT",
    role: "DISTRICT PROJECT MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Parthvi%20Singh%20Rajput.jpg",
    location: "District Hub",
    bio: "Executing district-level projects."
  },
  16: {
    id: 16,
    name: "MR. DEV VARAT SHARNAGT",
    role: "RURAL DEVELOPMENT MANAGER",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Dev%20Varat%20Sharnagt.jpg",
    location: "Field Cluster, MP",
    bio: "Executing district-level rural development."
  },
  17: {
    id: 17,
    name: "MR. MOHIT AGNIHOTRI",
    role: "DISTRICT HEAD",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Mohit%20Agnihotri.png",
    location: "District Hub",
    bio: "District head and local management."
  },
  18: {
    id: 18,
    name: "MISS RAMA PANDEY",
    role: "CHHATARPUR AGRI COORDINATOR",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Rama%20Pandey.jpg",
    location: "Chhatarpur Cluster",
    bio: "Managing registered office operations."
  },
  19: {
    id: 19,
    name: "MISS POOJA SINGH",
    role: "OFFICE ASSISTANT (R.O.)",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/Team/Pooja%20Singh.jpg",
    location: "Regional Office",
    bio: "Managing regional office administration."
  },
  20: {
    id: 20,
    name: "MISS RENU RAJPUT",
    role: "OFFICE ASSISTANT",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/Team/Renu%20Rajput.jpg",
    location: "Headquarters, Bhopal",
    bio: "Coordinating office workflow."
  },
  21: {
    id: 21,
    name: "MR. VIRENDRA PRASAD YADAV",
    role: "MARKETING HEAD",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Virendra%20Prasad%20Yadav.png",
    location: "Headquarters, Bhopal",
    bio: "Directing branding and product promotion."
  },
  22: {
    id: 22,
    name: "MISS ROSHNI GAUTAM",
    role: "SATNA OFFICE ASSISTANCE",
    category: "support",
    categoryLabel: "OFFICE SUPPORT",
    image: "/Team/Roshni%20Gautam.jpg",
    location: "Satna Office",
    bio: "Office assistance and support."
  },
  23: {
    id: 23,
    name: "MR. SURENDRA DALVI",
    role: "SALES EXECUTIVE",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Surendra%20Dalvi.jpg",
    location: "Headquarters, Bhopal",
    bio: "Executing sales strategies."
  },
  24: {
    id: 24,
    name: "MR. ANKIT CHOUDHARY",
    role: "PROJECT MANAGER",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Ankit%20Choudhary.jpg",
    location: "Headquarters",
    bio: "Project management."
  },
  25: {
    id: 25,
    name: "MR. JIGYANSHU SINGH",
    role: "PROJECT CO-ORDINATOR",
    category: "ops",
    categoryLabel: "MANAGEMENT & OPS",
    image: "/Team/Jigyanshu%20Singh.jpg",
    location: "Headquarters",
    bio: "Project coordination."
  },
};


const allTeamList = Object.values(memberData);

// Landing Page Style Team Card Component
function LandingStyleTeamCard({ member, index, onImageClick }: { member: MemberDetail; index: number; onImageClick?: (url: string) => void }) {
 const [showBio, setShowBio] = useState(false);

 return (
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, amount: 0.1 }}
 transition={{ delay: index * 0.08, duration: 0.5 }}
 className="flex flex-col group cursor-pointer"
 >
 <div 
    onClick={() => onImageClick?.(member.image)}
    className="relative aspect-[4/5] rounded-[15px] overflow-hidden mb-4 bg-accent border border-foreground/5 group-hover:shadow-2xl transition-shadow duration-500 cursor-zoom-in">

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
 <p className="text-[7px] sm:text-[9px] lg:text-xs font-black tracking-[0.2em] text-foreground/40 mt-1">
 {member.role}
 </p>
 {member.qualification && (
 <p className="text-[7px] sm:text-[8px] lg:text-[10px] font-bold tracking-wider text-[#A8D0A6]/80 ">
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


const OrgNode = ({ id, x, y, borderColor }: { id: number, x: number, y: number, borderColor: string }) => {
  const member = memberData[id];
  if (!member) return null;
  return (
    <div 
      className={`absolute flex items-center gap-3 p-3 bg-white dark:bg-gray-900 border-2 ${borderColor} rounded-xl shadow-lg cursor-zoom-in hover:scale-105 transition-transform z-10`}
      style={{ left: x, top: y, width: 200, height: 80 }}
      onClick={() => window.dispatchEvent(new CustomEvent('openLightbox', { detail: member.image }))}
    >
      <img src={member.image} alt={member.name} className="w-12 h-12 rounded-full object-cover shrink-0 border border-gray-200" />
      <div className="flex flex-col justify-center overflow-hidden">
        <h5 className="text-[10px] font-black font-heading text-gray-900 dark:text-white uppercase leading-tight truncate w-full" title={member.name}>
          {member.name}
        </h5>
        <p className="text-[8px] font-mono text-gray-500 uppercase mt-0.5 truncate w-full" title={member.role}>
          {member.role}
        </p>
      </div>
    </div>
  );
};

export default function TeamPage() {

  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
 const [viewMode, setViewMode] = useState<"canvas" | "grid">("grid");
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

  useEffect(() => {
    const handleLightbox = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setLightboxImage(customEvent.detail);
    };
    window.addEventListener('openLightbox', handleLightbox);
    return () => window.removeEventListener('openLightbox', handleLightbox);
  }, []);

 const canvasWrapperRef = useRef<HTMLDivElement>(null);
 const ctrlTimeoutRef = useRef<NodeJS.Timeout | null>(null);

 // Set lower initial zoom level on mobile devices for optimal framing
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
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

 <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
 Leadership Team.
 </h1>

 <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight sm:whitespace-nowrap">
 Organization Structure.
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

 <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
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
 
 <h2 className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9]">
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
 <LandingStyleTeamCard key={member.id} member={member} index={i} onImageClick={setLightboxImage} />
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
 <h2 className="text-sm sm:text-base font-black font-heading text-foreground flex items-center gap-2">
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
  isFullscreen ? "bg-background border-foreground/20 h-[calc(100vh-140px)]" : "bg-foreground/[0.01] border-foreground/10 h-[90vh]"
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
    className="w-full flex justify-center pt-12 pb-20"
  >
    <div className="relative w-[1850px] h-[1150px] bg-white/5 rounded-3xl shrink-0">
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <defs>
          <marker id="arrow-black" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#101827" />
          </marker>
          <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#60A5FA" />
          </marker>
          <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#34D399" />
          </marker>
          <marker id="arrow-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#F87171" />
          </marker>
          <marker id="arrow-blue-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#3B82F6" />
          </marker>
        </defs>

        {/* Vertical Straight Lines (Black) */}
        <line x1="1150" y1="130" x2="1150" y2="190" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="1150" y1="280" x2="1150" y2="340" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        
        <line x1="400" y1="390" x2="400" y2="470" stroke="#84CC16" strokeWidth="3" markerEnd="url(#arrow-green)" />
        <line x1="400" y1="560" x2="400" y2="600" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="400" y1="690" x2="400" y2="730" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        
        <line x1="650" y1="430" x2="650" y2="470" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="650" y1="560" x2="650" y2="600" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="650" y1="690" x2="650" y2="730" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="650" y1="820" x2="650" y2="860" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="650" y1="950" x2="650" y2="990" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />

        <line x1="900" y1="690" x2="900" y2="730" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="900" y1="820" x2="900" y2="860" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />

        <line x1="1400" y1="560" x2="1400" y2="600" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="1400" y1="690" x2="1400" y2="730" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />

        <line x1="1650" y1="430" x2="1650" y2="470" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="1650" y1="560" x2="1650" y2="600" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />
        <line x1="1650" y1="690" x2="1650" y2="730" stroke="#101827" strokeWidth="2" markerEnd="url(#arrow-black)" />

        {/* Special Curved/Colored Lines */}
        {/* Ankit to Shrinarayan (Blue) */}
        <path d="M 1050 90 C 650 90, 650 200, 650 330" fill="none" stroke="#60A5FA" strokeWidth="5" markerEnd="url(#arrow-blue)" />
        
        {/* Shrinarayan Left T-Junction */}
        <line x1="550" y1="390" x2="250" y2="390" stroke="#84CC16" strokeWidth="3" markerEnd="url(#arrow-green)" />

        {/* Kamlesh to Arun Sharma (Pink curved) */}
        <path d="M 750 520 C 900 520, 900 550, 900 590" fill="none" stroke="#F87171" strokeWidth="4" markerEnd="url(#arrow-pink)" />

        {/* Raman Deep to Pushpa (Green curved) */}
        <path d="M 1250 240 C 1400 240, 1400 350, 1400 460" fill="none" stroke="#34D399" strokeWidth="6" markerEnd="url(#arrow-green)" />

        {/* Sudheer to Prateek (Dark Blue curved) */}
        <path d="M 1250 390 C 1500 390, 1500 340, 1640 340" fill="none" stroke="#3B82F6" strokeWidth="5" markerEnd="url(#arrow-blue-dark)" />

      </svg>

      {/* RENDER ALL NODES */}
      <OrgNode id={1} x={1050} y={50} borderColor="border-blue-600" />
      <OrgNode id={3} x={1050} y={200} borderColor="border-emerald-600" />
      <OrgNode id={2} x={1050} y={350} borderColor="border-amber-600" />
      <OrgNode id={6} x={550} y={350} borderColor="border-foreground/20" />
      <OrgNode id={7} x={550} y={480} borderColor="border-foreground/20" />
      <OrgNode id={5} x={550} y={610} borderColor="border-foreground/20" />
      <OrgNode id={10} x={550} y={740} borderColor="border-foreground/20" />
      <OrgNode id={12} x={550} y={870} borderColor="border-foreground/20" />
      <OrgNode id={25} x={550} y={1000} borderColor="border-foreground/20" />
      <OrgNode id={11} x={800} y={610} borderColor="border-foreground/20" />
      <OrgNode id={14} x={800} y={740} borderColor="border-foreground/20" />
      <OrgNode id={22} x={800} y={870} borderColor="border-foreground/20" />
      <OrgNode id={16} x={300} y={480} borderColor="border-foreground/20" />
      <OrgNode id={18} x={300} y={610} borderColor="border-foreground/20" />
      <OrgNode id={17} x={300} y={740} borderColor="border-foreground/20" />
      <OrgNode id={24} x={50} y={350} borderColor="border-foreground/20" />
      <OrgNode id={8} x={1300} y={480} borderColor="border-foreground/20" />
      <OrgNode id={21} x={1300} y={610} borderColor="border-foreground/20" />
      <OrgNode id={23} x={1300} y={740} borderColor="border-foreground/20" />
      <OrgNode id={4} x={1550} y={350} borderColor="border-foreground/20" />
      <OrgNode id={13} x={1550} y={480} borderColor="border-foreground/20" />
      <OrgNode id={19} x={1550} y={610} borderColor="border-foreground/20" />
      <OrgNode id={20} x={1550} y={740} borderColor="border-foreground/20" />
    </div>
  </div>
</div>
</div>
  )}

  {/* ── CTA BANNER ── */}
  <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6 font-mono">
  <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
 <div className="space-y-2">
 <h3 className="text-xl sm:text-3xl font-black font-heading text-[#A8D0A6]">Connect With Our Leadership</h3>
 <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold tracking-wider max-w-xl leading-relaxed">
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

 
      {/* FULL SCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm cursor-zoom-out"
            onClick={() => setLightboxImage(null)}
          >
            <div className="relative w-full max-w-4xl h-[80vh] sm:h-[90vh]">
              <Image
                src={lightboxImage}
                alt="Team Member Full View"
                fill
                className="object-contain rounded-lg shadow-2xl"
                sizes="100vw"
                quality={100}
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxImage(null);
                }}
                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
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
