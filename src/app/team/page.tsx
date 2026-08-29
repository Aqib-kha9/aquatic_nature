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
 Touchpad,
 Move,
 MousePointer,
 X,
 Sparkle,
 ArrowRight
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
    role: "FOOD PROCESSING HEAD",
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
    role: "DEVELOPMENT & BUS. ANALYSIS",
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
    name: "MR. PARTHVI S. RAJPUT",
    role: "DISTRICT PROJECT MGR",
    category: "field",
    categoryLabel: "FIELD OPERATIONS",
    image: "/Team/Parthvi%20Singh%20Rajput.jpg",
    location: "District Hub",
    bio: "Executing district-level projects."
  },
  16: {
    id: 16,
    name: "MR. DEV VARAT SHARNAGT",
    role: "RURAL DEV MANAGER",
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
    role: "CHHATARPUR AGRI COORD",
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
    name: "MR. VIRENDRA P. YADAV",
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
    role: "SATNA OFFICE ASST",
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

// ── ORG NODE COMPONENT FOR CANVAS ──
const OrgNode = ({ id, x, y, isActive }: { id: number, x: number, y: number, isActive: boolean }) => {
  const member = memberData[id];
  if (!member) return null;

  let borderColor = "border-[#A8D0A6]";
  let labelColor = "text-[#A8D0A6]";
  
  if (member.role === "CHAIRMAN") {
    borderColor = "border-[#101827]";
    labelColor = "text-[#101827]";
  } else if (member.role === "MANAGING DIRECTOR" || member.role === "CHIEF EXECUTIVE OFFICER") {
    borderColor = "border-[#2B6A9C]";
    labelColor = "text-[#2B6A9C]";
  } else if (member.category === "ops") {
    borderColor = "border-[#E1B12C]";
    labelColor = "text-[#E1B12C]";
  }

  return (
    <div 
      className={`absolute flex flex-col items-center p-3 bg-white border-2 ${borderColor} rounded-[15px] shadow-lg cursor-zoom-in hover:shadow-2xl hover:scale-105 transition-all z-20 ${isActive ? 'opacity-100' : 'opacity-30 grayscale'}`}
      style={{ left: x, top: y, width: 200, height: 110 }}
      onClick={() => window.dispatchEvent(new CustomEvent('openLightbox', { detail: member.image }))}
    >
      <div className={`absolute -top-6 w-14 h-14 rounded-full overflow-hidden border-[3px] bg-white ${borderColor} shadow-md`}>
        <img src={member.image} alt={member.name} className="w-full h-full object-cover" style={{ objectPosition: member.objectPosition ?? "center top" }} />
      </div>
      <div className="pt-6 w-full flex flex-col items-center overflow-hidden">
        <h5 className="text-[10px] font-black text-gray-900 uppercase leading-tight truncate w-full text-center" title={member.name}>
          {member.name}
        </h5>
        <p className={`text-[9px] font-mono font-bold uppercase mt-1 truncate w-full text-center ${labelColor}`} title={member.role}>
          {member.role}
        </p>
      </div>
    </div>
  );
};


export default function TeamPage() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"canvas" | "grid">("canvas");

  // Canvas Engine State
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [initialPinchDist, setInitialPinchDist] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "board" | "ops" | "field">("all");
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showCtrlNotice, setShowCtrlNotice] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const ctrlTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleLightbox = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setLightboxImage(customEvent.detail);
    };
    window.addEventListener('openLightbox', handleLightbox);
    return () => window.removeEventListener('openLightbox', handleLightbox);
  }, []);

  // Set lower initial zoom level on mobile devices for optimal framing
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setZoomLevel(0.4); // Zoomed out more to see the wide structure
      setPan({ x: -200, y: 0 });
    } else {
      setZoomLevel(0.85); // Fit well on desktop
    }
  }, []);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.15, 2.0));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.15, 0.2));
  const handleResetView = () => {
    const defaultZoom = typeof window !== "undefined" && window.innerWidth < 768 ? 0.4 : 0.85;
    setZoomLevel(defaultZoom);
    setPan(typeof window !== "undefined" && window.innerWidth < 768 ? { x: -200, y: 0 } : { x: 0, y: 0 });
  };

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

  const handleWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const zoomFactor = e.deltaY > 0 ? -0.06 : 0.06;
      setZoomLevel((prev) => Math.min(Math.max(prev + zoomFactor, 0.2), 2.0));
    } else {
      if (ctrlTimeoutRef.current) clearTimeout(ctrlTimeoutRef.current);
      setShowCtrlNotice(true);
      ctrlTimeoutRef.current = setTimeout(() => {
        setShowCtrlNotice(false);
      }, 1600);
    }
  };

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
      setZoomLevel((prev) => Math.min(Math.max(prev + delta, 0.2), 2.0));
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

  // Base canvas size for perfectly mapped org chart
  const CANVAS_W = 2800;
  const CANVAS_H = 1400;

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-x-hidden">
      
      {/* ── 1. HERO BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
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
              Use the interactive canvas below to zoom and pan across our precisely structured corporate organization chart.
            </p>
          </div>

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

      {/* ── 2. VIEW MODE A: INTERACTIVE ORGANOGRAM CANVAS (STRUCTURED ORG CHART) ── */}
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
              <button onClick={() => setActiveFilter("all")} className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${activeFilter === "all" ? "bg-[#A8D0A6] text-[#101827] shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"}`}>ALL (25)</button>
              <button onClick={() => setActiveFilter("board")} className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${activeFilter === "board" ? "bg-blue-600 text-white shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"}`}>BOARD (3)</button>
              <button onClick={() => setActiveFilter("ops")} className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${activeFilter === "ops" ? "bg-amber-500 text-white shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"}`}>OPS (12)</button>
              <button onClick={() => setActiveFilter("field")} className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${activeFilter === "field" ? "bg-teal-600 text-white shadow-sm" : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"}`}>FIELD/SUPPORT (10)</button>
            </div>

            {/* Canvas Controls */}
            <div className="flex items-center gap-2 font-mono">
              <button onClick={handleZoomOut} className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 active:scale-95 transition-all flex items-center gap-1 text-xs font-mono font-bold" title="Zoom Out"><ZoomOut className="w-4 h-4" /></button>
              <span className="px-3 py-1 rounded-md bg-[#101827] text-[#A8D0A6] text-xs font-mono font-black border border-[#A8D0A6]/30">{Math.round(zoomLevel * 100)}%</span>
              <button onClick={handleZoomIn} className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 active:scale-95 transition-all flex items-center gap-1 text-xs font-mono font-bold" title="Zoom In"><ZoomIn className="w-4 h-4" /></button>
              <button onClick={handleResetView} className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 active:scale-95 transition-all flex items-center gap-1 text-xs font-mono font-bold" title="Reset View"><RotateCcw className="w-4 h-4" /></button>
              <button onClick={toggleFullscreen} className="px-3 sm:px-4 py-2 rounded-lg bg-[#A8D0A6] text-[#101827] hover:bg-[#96c494] active:scale-95 transition-transform flex items-center gap-1.5 text-xs font-mono font-black shadow-md">
                {isFullscreen ? <><Minimize2 className="w-4 h-4" /><span className="hidden sm:inline">EXIT FULLSCREEN</span></> : <><Maximize2 className="w-4 h-4" /><span className="hidden sm:inline">FULLSCREEN</span></>}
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
              isFullscreen ? "bg-slate-50 border-foreground/20 h-[calc(100vh-140px)]" : "bg-slate-50 border-foreground/10 h-[80vh] sm:h-[90vh]"
            } ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
          >

            <AnimatePresence>
              {showCtrlNotice && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center pointer-events-none">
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
              className="w-full h-full flex items-center justify-center pt-24"
            >
              <div className="relative shrink-0" style={{ width: CANVAS_W, height: CANVAS_H }}>
                
                {/* ── SVG LINES FOR PERFECT ORG CHART STRUCTURE ── */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  {/* Common Stroke Color for structure lines */}
                  <g stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round">
                    {/* Tier 1 to Split */}
                    <line x1="1500" y1="210" x2="1500" y2="260" />
                    {/* Split Line connecting MD (1000) and CEO (2000) */}
                    <line x1="1000" y1="260" x2="2000" y2="260" />
                    <line x1="1000" y1="260" x2="1000" y2="300" />
                    <line x1="2000" y1="260" x2="2000" y2="300" />

                    {/* MD drop down to Tier 3 Split */}
                    <line x1="1000" y1="410" x2="1000" y2="480" />
                    {/* MD Horizontal Split across columns (400, 800, 1200) */}
                    <line x1="400" y1="480" x2="1200" y2="480" />
                    <line x1="400" y1="480" x2="400" y2="550" />
                    <line x1="800" y1="480" x2="800" y2="550" />
                    <line x1="1200" y1="480" x2="1200" y2="550" />

                    {/* CEO drop down to Tier 3 Split */}
                    <line x1="2000" y1="410" x2="2000" y2="480" />
                    {/* CEO Horizontal Split across columns (1600, 2000, 2400) */}
                    <line x1="1600" y1="480" x2="2400" y2="480" />
                    <line x1="1600" y1="480" x2="1600" y2="550" />
                    <line x1="2000" y1="480" x2="2000" y2="550" />
                    <line x1="2400" y1="480" x2="2400" y2="550" />

                    {/* VERTICAL BRANCHES (TIER 4 & 5) */}
                    {/* Col 1 (400) - 2 children */}
                    <line x1="400" y1="660" x2="400" y2="750" />
                    <line x1="400" y1="860" x2="400" y2="900" />

                    {/* Col 2 (800) - 2 children */}
                    <line x1="800" y1="660" x2="800" y2="750" />
                    <line x1="800" y1="860" x2="800" y2="900" />

                    {/* Col 3 (1200) - 2 children */}
                    <line x1="1200" y1="660" x2="1200" y2="750" />
                    <line x1="1200" y1="860" x2="1200" y2="900" />

                    {/* Col 4 (1600) - 4 children */}
                    <line x1="1600" y1="660" x2="1600" y2="750" />
                    <line x1="1600" y1="860" x2="1600" y2="900" />
                    <line x1="1600" y1="1010" x2="1600" y2="1050" />
                    <line x1="1600" y1="1160" x2="1600" y2="1200" />

                    {/* Col 5 (2000) - 3 children */}
                    <line x1="2000" y1="660" x2="2000" y2="750" />
                    <line x1="2000" y1="860" x2="2000" y2="900" />
                    <line x1="2000" y1="1010" x2="2000" y2="1050" />

                    {/* Col 6 (2400) - 3 children */}
                    <line x1="2400" y1="660" x2="2400" y2="750" />
                    <line x1="2400" y1="860" x2="2400" y2="900" />
                    <line x1="2400" y1="1010" x2="2400" y2="1050" />
                  </g>
                </svg>

                {/* ── PLACED ORG NODES USING EXACT COORDINATES ── */}
                {/* Note: Nodes are w-200. X passed to OrgNode is left (center X - 100). */}
                
                {/* TIER 1 */}
                <OrgNode id={1} x={1400} y={100} isActive={isNodeActive(memberData[1].category)} />

                {/* TIER 2 */}
                <OrgNode id={2} x={900} y={300} isActive={isNodeActive(memberData[2].category)} />
                <OrgNode id={3} x={1900} y={300} isActive={isNodeActive(memberData[3].category)} />

                {/* TIER 3 (Department Heads) */}
                <OrgNode id={4} x={300} y={550} isActive={isNodeActive(memberData[4].category)} />
                <OrgNode id={5} x={700} y={550} isActive={isNodeActive(memberData[5].category)} />
                <OrgNode id={9} x={1100} y={550} isActive={isNodeActive(memberData[9].category)} />
                <OrgNode id={10} x={1500} y={550} isActive={isNodeActive(memberData[10].category)} />
                <OrgNode id={21} x={1900} y={550} isActive={isNodeActive(memberData[21].category)} />
                <OrgNode id={6} x={2300} y={550} isActive={isNodeActive(memberData[6].category)} />

                {/* TIER 4 & 5 (Vertical Dropdowns) */}
                
                {/* Col 1 (Under ID 4) */}
                <OrgNode id={11} x={300} y={750} isActive={isNodeActive(memberData[11].category)} />
                <OrgNode id={13} x={300} y={900} isActive={isNodeActive(memberData[13].category)} />

                {/* Col 2 (Under ID 5) */}
                <OrgNode id={24} x={700} y={750} isActive={isNodeActive(memberData[24].category)} />
                <OrgNode id={25} x={700} y={900} isActive={isNodeActive(memberData[25].category)} />

                {/* Col 3 (Under ID 9) */}
                <OrgNode id={19} x={1100} y={750} isActive={isNodeActive(memberData[19].category)} />
                <OrgNode id={20} x={1100} y={900} isActive={isNodeActive(memberData[20].category)} />

                {/* Col 4 (Under ID 10) */}
                <OrgNode id={14} x={1500} y={750} isActive={isNodeActive(memberData[14].category)} />
                <OrgNode id={22} x={1500} y={900} isActive={isNodeActive(memberData[22].category)} />
                <OrgNode id={17} x={1500} y={1050} isActive={isNodeActive(memberData[17].category)} />
                <OrgNode id={18} x={1500} y={1200} isActive={isNodeActive(memberData[18].category)} />

                {/* Col 5 (Under ID 21) */}
                <OrgNode id={23} x={1900} y={750} isActive={isNodeActive(memberData[23].category)} />
                <OrgNode id={15} x={1900} y={900} isActive={isNodeActive(memberData[15].category)} />
                <OrgNode id={16} x={1900} y={1050} isActive={isNodeActive(memberData[16].category)} />

                {/* Col 6 (Under ID 6) */}
                <OrgNode id={12} x={2300} y={750} isActive={isNodeActive(memberData[12].category)} />
                <OrgNode id={7} x={2300} y={900} isActive={isNodeActive(memberData[7].category)} />
                <OrgNode id={8} x={2300} y={1050} isActive={isNodeActive(memberData[8].category)} />
                
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 3. VIEW MODE B: NORMAL TEAM GRID VIEW ── */}
      {viewMode === "grid" && (
        <section className="relative w-full py-12 lg:py-20 px-4 bg-background border-t border-foreground/5 overflow-hidden font-heading max-w-[1400px] mx-auto rounded-3xl mt-8">
          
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
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {allTeamList.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="flex flex-col group cursor-pointer bg-card p-3 sm:p-4 rounded-[20px] border border-foreground/10 hover:shadow-lg transition-all"
                onClick={() => setLightboxImage(member.image)}
              >
                <div className="relative aspect-[4/5] rounded-[12px] overflow-hidden mb-4 bg-accent">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectPosition: member.objectPosition ?? "center top" }}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1 text-center">
                  <h3 className="text-xs sm:text-sm lg:text-base font-black tracking-tighter text-foreground leading-tight uppercase">
                    {member.name}
                  </h3>
                  <p className="text-[9px] sm:text-[10px] lg:text-[11px] font-mono font-bold text-[#A8D0A6] mt-1 uppercase">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-8 sm:pt-12 font-mono">
        <div className="p-6 sm:p-12 rounded-[20px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl border border-white/10">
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
