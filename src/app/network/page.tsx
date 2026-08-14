"use client";

import { useState, useEffect, useRef } from "react";
import { OFFICES, OPERATIONAL_CLUSTERS } from "@/data/locations";
import {
  MapPin,
  Building2,
  Phone,
  Mail,
  ArrowRight,
  Globe,
  Compass,
  Navigation,
  ExternalLink,
  Target,
  Sparkles,
  MousePointer,
  X,
  Layers,
  Map as MapIcon,
  CheckCircle2,
  Award,
  Users,
  UserCheck,
  GraduationCap,
  Microscope,
  Sparkle,
  ChevronDown,
  ArrowUpRight
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface LocationMarker {
  id: string;
  name: string;
  type: "HQ" | "INCUBATION" | "ACADEMY" | "BRANCH" | "CLUSTER";
  typeLabel: string;
  city: string;
  state: string;
  address: string;
  phone?: string;
  email?: string;
  pincode?: string;
  focusArea?: string;
  districts?: string[];
  lat: number;
  lng: number;
  radiusMeters: number;
  googleMapUrl: string;
}

const allRealGpsMarkers: LocationMarker[] = [
  {
    id: "bhopal-regional-hq",
    name: "AQUATIC NATURE REGIONAL OFFICE & HQ",
    type: "HQ",
    typeLabel: "HEADQUARTERS & REGIONAL HUB",
    city: "Bhopal",
    state: "Madhya Pradesh",
    address: "C/286 Upadhyay Villa Shahpura, Near Bansal Hospital, Bhopal, Madhya Pradesh 462016",
    pincode: "462016",
    phone: "+91 755-4322241",
    email: "info@aquaticnature.in",
    focusArea: "Agriculture, Fisheries, Nutrition, R&D Training, Student Internship Programs",
    lat: 23.2145,
    lng: 77.4321,
    radiusMeters: 95000,
    googleMapUrl: "https://maps.google.com/?q=Shahpura+Bhopal+Madhya+Pradesh+462016"
  },
  {
    id: "chhatarpur-registered",
    name: "AQUATIC NATURE REGISTERED OFFICE",
    type: "HQ",
    typeLabel: "REGISTERED CORPORATE OFFICE",
    city: "Chhatarpur",
    state: "Madhya Pradesh",
    address: "Om Nagar Colony Near MPEB, Bada Malehra, Chhatarpur, Madhya Pradesh 471311",
    pincode: "471311",
    phone: "+91 94794 13589",
    email: "info@aquaticnature.in",
    focusArea: "Corporate Compliance, Governance & Regional Extension",
    lat: 24.8,
    lng: 79.5,
    radiusMeters: 80000,
    googleMapUrl: "https://maps.google.com/?q=Chhatarpur+Madhya+Pradesh"
  },
  {
    id: "satna-corporate",
    name: "AQUATIC NATURE CORPORATE OFFICE",
    type: "HQ",
    typeLabel: "CORPORATE OFFICE & VINDHYA HUB",
    city: "Satna",
    state: "Madhya Pradesh",
    address: "Gali No. 14, Rajendra Nagar, Satna, Madhya Pradesh",
    focusArea: "Vindhya Region Distribution & Farmer Producer Support",
    lat: 24.58,
    lng: 80.83,
    radiusMeters: 75000,
    googleMapUrl: "https://maps.google.com/?q=Satna+Madhya+Pradesh"
  },
  {
    id: "khajuraho-incubation",
    name: "AQUATIC RESEARCH & INCUBATION CENTER",
    type: "INCUBATION",
    typeLabel: "INCUBATION & BIO-RESEARCH CENTER",
    city: "Khajuraho",
    state: "Madhya Pradesh",
    address: "Tourism & Bio Incubator Zone, Khajuraho, Chhatarpur, Madhya Pradesh",
    phone: "+91 94794 13589",
    focusArea: "Aquaculture R&D, Seed Hatchery & Bio-Input Testing",
    lat: 24.831,
    lng: 79.919,
    radiusMeters: 65000,
    googleMapUrl: "https://maps.google.com/?q=Khajuraho+Madhya+Pradesh"
  },
  {
    id: "kathi-incubation",
    name: "AQUATIC INCUBATION CENTER - KATHI",
    type: "INCUBATION",
    typeLabel: "RURAL INCUBATOR FACILITY",
    city: "Chhatarpur",
    state: "Madhya Pradesh",
    address: "Kathi Rural Incubator Facility, Chhatarpur, Madhya Pradesh",
    focusArea: "Rural Livelihood Training & Women Artisan Incubation",
    lat: 24.75,
    lng: 79.8,
    radiusMeters: 60000,
    googleMapUrl: "https://maps.google.com/?q=Chhatarpur+Madhya+Pradesh"
  },
  {
    id: "bhopal-agrixa-academy",
    name: "AGRIXA CAREER ACADEMY (LIVOXA FOUNDATION)",
    type: "ACADEMY",
    typeLabel: "AGRI CAREER ACADEMY & INTERNSHIP HUB",
    city: "Bhopal",
    state: "Madhya Pradesh",
    address: "Maharana Pratap Nagar, Zone – 1, Bhopal, Madhya Pradesh",
    focusArea: "Agri Career Training, Student Internships & Capacity Building",
    lat: 23.23,
    lng: 77.44,
    radiusMeters: 55000,
    googleMapUrl: "https://maps.google.com/?q=MP+Nagar+Bhopal+Madhya+Pradesh"
  },
  {
    id: "lucknow-branch",
    name: "LUCKNOW BRANCH OFFICE",
    type: "BRANCH",
    typeLabel: "UP STATE CAPITAL REGIONAL HUB",
    city: "Lucknow",
    state: "Uttar Pradesh",
    address: "State Capital Regional Hub, Lucknow, Uttar Pradesh",
    focusArea: "UP State Govt Schemes & Bundelkhand Water Conservation",
    lat: 26.846,
    lng: 80.946,
    radiusMeters: 140000,
    googleMapUrl: "https://maps.google.com/?q=Lucknow+Uttar+Pradesh"
  },
  {
    id: "sonbhadra-branch",
    name: "SONBHADRA BRANCH OFFICE",
    type: "BRANCH",
    typeLabel: "PURVANCHAL & BUNDELKHAND HUB",
    city: "Sonbhadra",
    state: "Uttar Pradesh",
    address: "Bundelkhand / Purvanchal Hub, Sonbhadra, Uttar Pradesh",
    focusArea: "Water Harvesting, Tribal Livelihoods & Agroforestry",
    lat: 24.68,
    lng: 83.06,
    radiusMeters: 90000,
    googleMapUrl: "https://maps.google.com/?q=Sonbhadra+Uttar+Pradesh"
  },
  {
    id: "patna-branch",
    name: "PATNA BRANCH OFFICE",
    type: "BRANCH",
    typeLabel: "BIHAR STATE OPERATIONS HUB",
    city: "Patna",
    state: "Bihar",
    address: "Bihar State Operations Hub, Patna, Bihar",
    focusArea: "Inland Aquaculture & Fish Farming Extension Services",
    lat: 25.594,
    lng: 85.137,
    radiusMeters: 110000,
    googleMapUrl: "https://maps.google.com/?q=Patna+Bihar"
  },
  {
    id: "raipur-branch",
    name: "RAIPUR BRANCH OFFICE",
    type: "BRANCH",
    typeLabel: "CHHATTISGARH REGIONAL HUB",
    city: "Raipur",
    state: "Chhattisgarh",
    address: "Chhattisgarh Regional Hub, Raipur, Chhattisgarh",
    focusArea: "Fish Farm Development, Bio-Inputs & Women Artisans",
    lat: 21.25,
    lng: 81.63,
    radiusMeters: 130000,
    googleMapUrl: "https://maps.google.com/?q=Raipur+Chhattisgarh"
  },
  {
    id: "ranchi-branch",
    name: "RANCHI BRANCH OFFICE",
    type: "BRANCH",
    typeLabel: "JHARKHAND REGIONAL HUB",
    city: "Ranchi",
    state: "Jharkhand",
    address: "Jharkhand Regional Hub, Ranchi, Jharkhand",
    focusArea: "Tribal Family Training & Integrated Rural Development",
    lat: 23.344,
    lng: 85.309,
    radiusMeters: 100000,
    googleMapUrl: "https://maps.google.com/?q=Ranchi+Jharkhand"
  },
  {
    id: "delhi-branch",
    name: "DELHI BRANCH OFFICE",
    type: "BRANCH",
    typeLabel: "NATIONAL CAPITAL REGION HUB",
    city: "New Delhi",
    state: "Delhi",
    address: "National Capital Region Hub, New Delhi, Delhi",
    phone: "+91 94794 13589",
    focusArea: "Corporate Affairs, Central Govt Liaison & CSR Alliances",
    lat: 28.6139,
    lng: 77.209,
    radiusMeters: 90000,
    googleMapUrl: "https://maps.google.com/?q=New+Delhi"
  },
  {
    id: "jaipur-cluster",
    name: "RAJASTHAN STATE CLUSTER",
    type: "CLUSTER",
    typeLabel: "STATE CLUSTER (8 DISTRICTS)",
    city: "Jaipur & Kota",
    state: "Rajasthan",
    address: "Active operations across 8 districts: Jaipur, Udaipur, Kota, Bhilwara, Ajmer, Jodhpur, Alwar & Sikar.",
    focusArea: "Dryland Agriculture, Horticulture & Watershed Development",
    districts: ["Jaipur", "Udaipur", "Kota", "Bhilwara", "Ajmer", "Jodhpur", "Alwar", "Sikar"],
    lat: 26.912,
    lng: 75.787,
    radiusMeters: 160000,
    googleMapUrl: "https://maps.google.com/?q=Jaipur+Rajasthan"
  },
  {
    id: "nagpur-cluster",
    name: "MAHARASHTRA STATE CLUSTER",
    type: "CLUSTER",
    typeLabel: "STATE CLUSTER (8 DISTRICTS)",
    city: "Nagpur & Pune",
    state: "Maharashtra",
    address: "Active operations across 8 districts: Pune, Nashik, Aurangabad, Amravati, Nagpur, Solapur, Kolhapur & Sangli.",
    focusArea: "Dairy & Livestock Development, Irrigation & FPO Support",
    districts: ["Pune", "Nashik", "Aurangabad", "Amravati", "Nagpur", "Solapur", "Kolhapur", "Sangli"],
    lat: 21.145,
    lng: 79.088,
    radiusMeters: 150000,
    googleMapUrl: "https://maps.google.com/?q=Nagpur+Maharashtra"
  },
  {
    id: "guwahati-cluster",
    name: "ASSAM & NORTH-EAST CLUSTER",
    type: "CLUSTER",
    typeLabel: "NORTH-EAST CLUSTER (8 DISTRICTS)",
    city: "Guwahati",
    state: "Assam",
    address: "Active operations across 8 districts: Guwahati, Dibrugarh, Jorhat, Nagaon, Silchar, Tezpur, Tinsukia & Karimganj.",
    focusArea: "Fisheries Development, Organic Farming & Youth Livelihood Programs",
    districts: ["Guwahati", "Dibrugarh", "Jorhat", "Nagaon", "Silchar", "Tezpur", "Tinsukia", "Karimganj"],
    lat: 26.144,
    lng: 91.736,
    radiusMeters: 140000,
    googleMapUrl: "https://maps.google.com/?q=Guwahati+Assam"
  }
];

// Helper to map office directory titles to exact GPS coords
const officeGpsCoordsMap: Record<string, { lat: number; lng: number; googleMapUrl: string }> = {
  "AQUATIC Nature Pvt. Ltd. Registered Office": { lat: 24.8, lng: 79.5, googleMapUrl: "https://maps.google.com/?q=Chhatarpur+Madhya+Pradesh" },
  "AQUATIC Nature Regional Office": { lat: 23.2145, lng: 77.4321, googleMapUrl: "https://maps.google.com/?q=Shahpura+Bhopal+Madhya+Pradesh+462016" },
  "AQUATIC Nature Corporate Office": { lat: 24.58, lng: 80.83, googleMapUrl: "https://maps.google.com/?q=Satna+Madhya+Pradesh" },
  "Aquatic Incubation & Research Center - Khajuraho": { lat: 24.831, lng: 79.919, googleMapUrl: "https://maps.google.com/?q=Khajuraho+Madhya+Pradesh" },
  "Aquatic Incubation Center - Kathi": { lat: 24.75, lng: 79.8, googleMapUrl: "https://maps.google.com/?q=Chhatarpur+Madhya+Pradesh" },
  "AgriXa Career Academy (Sponsored by LIVOXA Foundation)": { lat: 23.23, lng: 77.44, googleMapUrl: "https://maps.google.com/?q=MP+Nagar+Bhopal+Madhya+Pradesh" },
  "Lucknow Branch Office": { lat: 26.846, lng: 80.946, googleMapUrl: "https://maps.google.com/?q=Lucknow+Uttar+Pradesh" },
  "Sonbhadra Branch Office": { lat: 24.68, lng: 83.06, googleMapUrl: "https://maps.google.com/?q=Sonbhadra+Uttar+Pradesh" },
  "Patna Branch Office": { lat: 25.594, lng: 85.137, googleMapUrl: "https://maps.google.com/?q=Patna+Bihar" },
  "Raipur Branch Office": { lat: 21.25, lng: 81.63, googleMapUrl: "https://maps.google.com/?q=Raipur+Chhattisgarh" },
  "Ranchi Branch Office": { lat: 23.344, lng: 85.309, googleMapUrl: "https://maps.google.com/?q=Ranchi+Jharkhand" },
  "Delhi Branch Office": { lat: 28.6139, lng: 77.209, googleMapUrl: "https://maps.google.com/?q=New+Delhi" },
  "Satna Branch Office": { lat: 24.58, lng: 80.83, googleMapUrl: "https://maps.google.com/?q=Satna+Madhya+Pradesh" }
};

// REAL LEAFLET SATELLITE MINI-MAP PREVIEW COMPONENT FOR HORIZONTAL ROWS
function StateMiniMap({ lat, lng, stateName }: { lat: number; lng: number; stateName: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    try {
      const map = L.map(containerRef.current, {
        center: [lat, lng],
        zoom: 6,
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        touchZoom: false,
        scrollWheelZoom: false,
        doubleClickZoom: false
      });
      mapRef.current = map;

      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 18
      }).addTo(map);

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png", {
        subdomains: "abcd",
        maxZoom: 18
      }).addTo(map);

      L.circle([lat, lng], {
        radius: 120000,
        color: "#059669",
        fillColor: "#059669",
        fillOpacity: 0.35,
        weight: 2,
        dashArray: "6, 6"
      }).addTo(map);

      const customIcon = L.divIcon({
        className: "custom-leaflet-pin-clean",
        html: `
          <div class="relative flex items-center justify-center">
            <span class="w-6 h-6 rounded-full bg-[#101827] border-2 border-emerald-400 text-emerald-400 flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </span>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      L.marker([lat, lng], { icon: customIcon }).addTo(map);
    } catch (err) {
      console.error("MiniMap error:", err);
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [lat, lng]);

  return (
    <div className="w-full h-44 sm:h-52 rounded-[14px] overflow-hidden border border-emerald-600/40 relative shadow-inner bg-black">
      <div ref={containerRef} className="w-full h-full z-10" />
      <div className="absolute top-2 left-2 z-[400] bg-[#101827]/90 backdrop-blur-md px-2.5 py-1 rounded text-[9px] font-mono font-bold text-emerald-400 border border-emerald-500/30 uppercase flex items-center gap-1.5 shadow-md">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>REAL SATELLITE MAP • {stateName}</span>
      </div>
    </div>
  );
}

// LIGHT & DARK THEME ADAPTIVE FLOATING SATELLITE MAP OVERLAY
function FloatingConnectedMapOverlay({
  office,
  cardRect,
  onClose
}: {
  office: { name: string; type: string; city: string; state: string; address: string; phone?: string; email?: string; lat: number; lng: number; googleMapUrl: string };
  cardRect: DOMRect;
  onClose: () => void;
}) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  const [windowSize, setWindowSize] = useState<{ width: number; height: number }>({
    width: typeof window !== "undefined" ? window.innerWidth : 1200,
    height: typeof window !== "undefined" ? window.innerHeight : 800
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardCenterX = cardRect.left + cardRect.width / 2;
  const cardCenterY = cardRect.top + cardRect.height / 2;

  const isCardOnRight = cardCenterX > windowSize.width / 2;
  const isCardOnBottom = cardCenterY > windowSize.height / 2;

  const panelWidth = Math.min(390, windowSize.width - 40);
  const panelHeight = 370;

  // Compute optimal floating callout placement
  let panelLeft = isCardOnRight
    ? Math.max(16, cardRect.left - panelWidth - 24)
    : Math.min(windowSize.width - panelWidth - 16, cardRect.right + 24);

  if (windowSize.width < 768) {
    panelLeft = (windowSize.width - panelWidth) / 2;
  }

  let panelTop = isCardOnBottom
    ? Math.max(70, cardRect.top - 40)
    : Math.min(windowSize.height - panelHeight - 30, cardRect.top);

  // Dynamic Arrow start point on clicked card
  const arrowStartX = isCardOnRight ? cardRect.left : cardRect.right;
  const arrowStartY = Math.min(cardRect.bottom - 24, cardRect.top + 80);

  // Dynamic Arrow end point on floating satellite map callout
  const arrowEndX = isCardOnRight ? panelLeft + panelWidth : panelLeft;
  const arrowEndY = panelTop + 70;

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    try {
      const map = L.map(mapContainerRef.current, {
        center: [office.lat, office.lng],
        zoom: 12,
        zoomControl: true,
        scrollWheelZoom: true
      });
      mapRef.current = map;

      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18 }).addTo(map);
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png", { subdomains: "abcd", maxZoom: 18 }).addTo(map);

      L.circle([office.lat, office.lng], {
        radius: 7000,
        color: "#059669",
        fillColor: "#059669",
        fillOpacity: 0.35,
        weight: 3,
        dashArray: "6, 6"
      }).addTo(map);

      const customIcon = L.divIcon({
        className: "custom-leaflet-pin-clean",
        html: `
          <div class="relative flex items-center justify-center">
            <span class="absolute w-9 h-9 rounded-full animate-ping bg-emerald-400/80"></span>
            <div class="w-9 h-9 rounded-full bg-[#101827] border-2 border-emerald-400 text-emerald-400 flex items-center justify-center shadow-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      L.marker([office.lat, office.lng], { icon: customIcon }).addTo(map);
    } catch (err) {
      console.error("Floating Map Error:", err);
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [office]);

  return (
    <div className="fixed inset-0 z-[980] pointer-events-none font-mono">
      
      {/* ── HIGH VISIBILITY EMERALD CURVED DASHED SVG ARROW ── */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          d={`M ${arrowStartX},${arrowStartY} C ${
            isCardOnRight ? arrowStartX - 80 : arrowStartX + 80
          },${(arrowStartY + arrowEndY) / 2} ${
            isCardOnRight ? arrowEndX + 80 : arrowEndX - 80
          },${(arrowStartY + arrowEndY) / 2} ${arrowEndX},${arrowEndY}`}
          fill="none"
          stroke="#059669"
          strokeWidth="3.5"
          strokeDasharray="6 4"
        />
        <circle cx={arrowStartX} cy={arrowStartY} r="6.5" fill="#059669" stroke="#ffffff" strokeWidth="2" />
        <circle cx={arrowEndX} cy={arrowEndY} r="5" fill="#059669" />
      </svg>

      {/* ── LIGHT & DARK MODE ADAPTIVE HIGH-CONTRAST SATELLITE MAP CARD ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 10 }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        style={{
          position: "fixed",
          left: `${panelLeft}px`,
          top: `${panelTop}px`,
          width: `${panelWidth}px`
        }}
        className="rounded-[24px] border-2 border-emerald-600 bg-white dark:bg-[#101827] text-slate-900 dark:text-white shadow-2xl overflow-hidden pointer-events-auto shadow-emerald-600/25 ring-2 ring-emerald-500/20"
      >
        {/* Crisp Header Bar */}
        <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between border-b border-emerald-700">
          <div className="flex items-center gap-2.5 truncate">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Building2 className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-heading font-black text-xs uppercase tracking-wider text-white truncate">{office.name}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Real Satellite Map */}
        <div className="relative w-full h-64 bg-slate-100 dark:bg-black">
          <div ref={mapContainerRef} className="w-full h-full z-10" />
          <div className="absolute top-3 left-3 z-[400] bg-white/95 dark:bg-[#101827]/95 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-mono font-bold text-emerald-800 dark:text-[#A8D0A6] border border-emerald-500/40 uppercase shadow-md flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-[#A8D0A6] animate-pulse"></span>
            <span>CONNECTED SATELLITE GIS MAP</span>
          </div>
        </div>

        {/* Clean Light-Mode Crisp Footer */}
        <div className="p-4 space-y-2.5 bg-white dark:bg-[#101827] border-t border-slate-200 dark:border-emerald-500/20 font-mono">
          <div className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600 dark:text-[#87CEFA]" />
              <span className="text-emerald-900 dark:text-[#87CEFA] font-black uppercase text-xs">{office.city}, {office.state}</span>
            </div>
            
            <a
              href={office.googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-[#A8D0A6] dark:hover:bg-[#96c494] dark:text-[#101827] font-black text-[10px] tracking-wider uppercase inline-flex items-center gap-1 transition-transform hover:scale-105 shadow-md shadow-emerald-600/20 shrink-0"
            >
              <span>OPEN GOOGLE MAPS</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          
          <p className="text-[11px] text-slate-800 dark:text-white/90 uppercase leading-relaxed font-bold pt-1 border-t border-slate-100 dark:border-white/5">
            {office.address}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function NetworkPage() {
  const [activePinId, setActivePinId] = useState<string | null>("bhopal-regional-hq");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "hq" | "branch" | "cluster">("all");
  const [expandedClusterIdx, setExpandedClusterIdx] = useState<number | null>(0);
  const [selectedOfficeState, setSelectedOfficeState] = useState<string>("all");
  
  // Overlapping floating card map state & clicked card DOM rect
  const [activeCardMap, setActiveCardMap] = useState<{
    office: { name: string; type: string; city: string; state: string; address: string; phone?: string; email?: string; lat: number; lng: number; googleMapUrl: string };
    cardRect: DOMRect;
  } | null>(null);

  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [isLeafletReady, setIsLeafletReady] = useState<boolean>(false);
  const [pinPixelPos, setPinPixelPos] = useState<{ x: number; y: number } | null>(null);
  const [containerSize, setContainerSize] = useState<{ width: number; height: number }>({ width: 1200, height: 580 });

  const mapSectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const circleLayersRef = useRef<Record<string, any>>({});
  const markerObjectsRef = useRef<Record<string, any>>({});
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const filteredMarkers = allRealGpsMarkers.filter((m) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "hq") return m.type === "HQ" || m.type === "INCUBATION" || m.type === "ACADEMY";
    if (selectedCategory === "branch") return m.type === "BRANCH";
    if (selectedCategory === "cluster") return m.type === "CLUSTER";
    return true;
  });

  const activeMarker = activePinId
    ? allRealGpsMarkers.find((m) => m.id === activePinId) || null
    : null;

  const filteredOffices = selectedOfficeState === "all"
    ? OFFICES
    : OFFICES.filter((o) => o.state.toLowerCase().includes(selectedOfficeState.toLowerCase()));

  // Trigger Dynamic Overlapping Connected Satellite Map Callout
  const handleOpenCardMap = (office: any, idx: number) => {
    const cardEl = cardRefs.current[idx];
    if (!cardEl) return;
    const cardRect = cardEl.getBoundingClientRect();
    const coords = officeGpsCoordsMap[office.name] || { lat: 23.2145, lng: 77.4321, googleMapUrl: "https://maps.google.com" };

    setActiveCardMap({
      office: {
        name: office.name,
        type: office.type,
        city: office.city,
        state: office.state,
        address: office.address,
        phone: office.phone,
        email: office.email,
        lat: coords.lat,
        lng: coords.lng,
        googleMapUrl: coords.googleMapUrl
      },
      cardRect
    });
  };

  // Mount safety check for Next.js SSR
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Safely inject Leaflet CSS & JS dynamically
  useEffect(() => {
    if (!isMounted) return;

    if ((window as any).L) {
      setIsLeafletReady(true);
      return;
    }

    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    if (!document.getElementById("leaflet-js")) {
      const script = document.createElement("script");
      script.id = "leaflet-js";
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = () => {
        setIsLeafletReady(true);
      };
      document.body.appendChild(script);
    } else {
      setIsLeafletReady(true);
    }
  }, [isMounted]);

  // Initialize Leaflet map
  useEffect(() => {
    if (!isLeafletReady || !mapContainerRef.current || leafletMapRef.current) return;

    const L = (window as any).L;
    if (!L) return;

    try {
      const map = L.map(mapContainerRef.current, {
        center: [23.2, 80.5],
        zoom: 5,
        zoomControl: true,
        scrollWheelZoom: true
      });

      leafletMapRef.current = map;

      // Esri Satellite Layer
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Esri Satellite Map",
        maxZoom: 18
      }).addTo(map);

      // CartoDB Dark Labels
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png", {
        subdomains: "abcd",
        maxZoom: 18
      }).addTo(map);

      // Render Clean Pin Badges & Organic Radial Circles
      allRealGpsMarkers.forEach((loc) => {
        const isHq = loc.type === "HQ";
        
        // Organic Radial Circle Zone
        const circleLayer = L.circle([loc.lat, loc.lng], {
          radius: loc.radiusMeters,
          color: isHq ? "#059669" : "#A8D0A6",
          weight: isHq ? 3 : 1.5,
          opacity: 0.85,
          fillColor: isHq ? "#059669" : "#A8D0A6",
          fillOpacity: isHq ? 0.32 : 0.14,
          dashArray: "6, 6"
        }).addTo(map);

        circleLayer.on("click", () => {
          setActivePinId(loc.id);
          map.panTo([loc.lat, loc.lng], { animate: true, duration: 0.8 });
        });

        circleLayersRef.current[loc.id] = circleLayer;

        // Clean Minimal Marker Pin
        const customIcon = L.divIcon({
          className: "custom-leaflet-pin-clean",
          html: `
            <div class="relative flex items-center justify-center cursor-pointer group">
              <span class="absolute w-7 h-7 rounded-full animate-ping ${isHq ? "bg-emerald-400/80" : "bg-emerald-400/40"}"></span>
              <div class="w-7 h-7 rounded-full bg-[#101827] border-2 ${isHq ? "border-emerald-400 text-emerald-400" : "border-[#A8D0A6] text-[#A8D0A6]"} flex items-center justify-center shadow-2xl transform group-hover:scale-125 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <span class="absolute top-8 text-[9px] font-mono font-bold uppercase text-white bg-[#101827]/95 px-2 py-0.5 rounded border border-[#A8D0A6]/40 whitespace-nowrap shadow-lg group-hover:scale-110 transition-transform">
                ${loc.city}
              </span>
            </div>
          `,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const marker = L.marker([loc.lat, loc.lng], { icon: customIcon }).addTo(map);

        marker.on("click", () => {
          setActivePinId(loc.id);
          map.panTo([loc.lat, loc.lng], { animate: true, duration: 0.8 });
        });

        markerObjectsRef.current[loc.id] = marker;
      });
    } catch (err) {
      console.error("Leaflet init error:", err);
    }

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, [isLeafletReady]);

  // Update Category Visibility
  useEffect(() => {
    if (!markerObjectsRef.current || !circleLayersRef.current) return;
    allRealGpsMarkers.forEach((loc) => {
      const marker = markerObjectsRef.current[loc.id];
      const circle = circleLayersRef.current[loc.id];
      const isVisible = filteredMarkers.some((m) => m.id === loc.id);

      if (marker && leafletMapRef.current) {
        if (isVisible) {
          if (!leafletMapRef.current.hasLayer(marker)) leafletMapRef.current.addLayer(marker);
        } else {
          if (leafletMapRef.current.hasLayer(marker)) leafletMapRef.current.removeLayer(marker);
        }
      }

      if (circle && leafletMapRef.current) {
        if (isVisible) {
          if (!leafletMapRef.current.hasLayer(circle)) leafletMapRef.current.addLayer(circle);
        } else {
          if (leafletMapRef.current.hasLayer(circle)) leafletMapRef.current.removeLayer(circle);
        }
      }
    });
  }, [selectedCategory]);

  // Highlight Circle Zone when Active Pin changes
  useEffect(() => {
    if (!circleLayersRef.current) return;
    Object.entries(circleLayersRef.current).forEach(([id, circle]) => {
      const isSelected = id === activePinId;
      circle.setStyle({
        color: isSelected ? "#059669" : "#A8D0A6",
        weight: isSelected ? 4 : 2,
        fillColor: isSelected ? "#059669" : "#A8D0A6",
        fillOpacity: isSelected ? 0.45 : 0.14
      });
    });
  }, [activePinId]);

  // ── REAL-TIME GIS CONTAINER POINT & CONTAINER SIZE RE-CALCULATION ──
  useEffect(() => {
    if (!leafletMapRef.current || !activeMarker || !mapContainerRef.current) {
      setPinPixelPos(null);
      return;
    }

    const updatePinPixel = () => {
      const map = leafletMapRef.current;
      const container = mapContainerRef.current;
      if (!map || !container) return;

      const pt = map.latLngToContainerPoint([activeMarker.lat, activeMarker.lng]);
      setPinPixelPos({ x: pt.x, y: pt.y });
      setContainerSize({ width: container.clientWidth, height: container.clientHeight });
    };

    updatePinPixel();

    const map = leafletMapRef.current;
    map.on("move zoom viewreset drag resize", updatePinPixel);

    return () => {
      map.off("move zoom viewreset drag resize", updatePinPixel);
    };
  }, [activeMarker, isLeafletReady]);

  // ── SMART DYNAMIC CARD POSITIONING AROUND ACTIVE MAP PIN (100% MOBILE RESPONSIVE) ──
  const isMobile = containerSize.width < 640;
  const cardWidth = isMobile ? Math.min(320, containerSize.width - 24) : 360;
  const isPinOnRight = pinPixelPos ? pinPixelPos.x > containerSize.width / 2 : false;
  
  // Smart Card Left position
  let smartCardLeft = 12;
  if (pinPixelPos) {
    if (isMobile) {
      smartCardLeft = Math.max(12, (containerSize.width - cardWidth) / 2);
    } else {
      smartCardLeft = isPinOnRight
        ? Math.max(16, pinPixelPos.x - cardWidth - 60)
        : Math.min(containerSize.width - cardWidth - 16, pinPixelPos.x + 60);
    }
  }

  // Smart Card Top position
  let smartCardTop = 16;
  if (pinPixelPos) {
    if (isMobile) {
      const isPinInUpperHalf = pinPixelPos.y < containerSize.height / 2;
      smartCardTop = isPinInUpperHalf
        ? Math.min(containerSize.height - 310, pinPixelPos.y + 35)
        : Math.max(12, pinPixelPos.y - 290);
    } else {
      smartCardTop = Math.max(16, Math.min(containerSize.height - 320, pinPixelPos.y - 120));
    }
  }

  // Arrow End-Point on Callout Card
  const arrowTargetX = isMobile
    ? smartCardLeft + cardWidth / 2
    : isPinOnRight ? smartCardLeft + cardWidth : smartCardLeft;
  const arrowTargetY = isMobile
    ? (pinPixelPos && pinPixelPos.y < containerSize.height / 2 ? smartCardTop : smartCardTop + 280)
    : smartCardTop + 45;

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-x-hidden">
      
      {/* ── CSS FIX TO HIDE ANY DEFAULT LEAFLET RED MARKERS ── */}
      <style jsx global>{`
        .leaflet-default-icon-path, 
        .leaflet-marker-icon:not(.custom-leaflet-pin-clean) {
          display: none !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }
      `}</style>

      {/* ── LIGHT-MODE ADAPTIVE OVERLAPPING CONNECTED SATELLITE MAP CALLOUT OVERLAY ── */}
      <AnimatePresence>
        {activeCardMap && (
          <FloatingConnectedMapOverlay
            office={activeCardMap.office}
            cardRect={activeCardMap.cardRect}
            onClose={() => setActiveCardMap(null)}
          />
        )}
      </AnimatePresence>

      {/* ── 1. HERO SECTION (EXACT VISUAL DESIGN MATCH WITH ABOUT & TEAM PAGES) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN (7 COLS): CATEGORY SUB-LABEL, HEADLINES & NARRATIVE PARAGRAPH */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            
            {/* CATEGORY SUB-LABEL (EXACT SAME AS ABOUT PAGE) */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2">
              PAN-INDIA PRESENCE & REGIONAL NETWORK
            </div>

            {/* LINE 1: OUR PAN-INDIA PRESENCE. */}
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              OUR PAN-INDIA PRESENCE.
            </h1>

            {/* LINE 2: EMPOWERING COMMUNITIES. */}
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight uppercase sm:whitespace-nowrap">
              EMPOWERING COMMUNITIES.
            </h2>

            {/* METADATA SUB-TEXT */}
            <p className="text-[10px] sm:text-xs font-mono font-bold text-foreground/60 tracking-wider uppercase pt-1 leading-normal">
              13 REGISTERED OFFICES & CENTERS • 6 STATE OPERATIONAL CLUSTER HUBS • PAN-INDIA FOOTPRINT
            </p>

            {/* NARRATIVE TEXT: TEXT-JUSTIFY TO FILL FULL WIDTH */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium uppercase tracking-wide pt-2 text-justify max-w-2xl">
              Aquatic Nature operates across 6 active states, 25+ districts, and 4 regional hubs. Discover our corporate headquarters, incubation centers, career academies, and operational field clusters across India.
            </p>

          </div>

          {/* RIGHT COLUMN (5 COLS): CROPPED PNG IMAGE CONTAINER */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] max-h-[480px] sm:max-h-[620px] rounded-[15px] transform translate-y-3 sm:translate-y-6 lg:translate-y-8">
              <img
                src="/about_us.png"
                alt="Aquatic Nature National Presence"
                className="w-[200%] max-w-none h-auto object-cover object-left scale-105"
              />
            </div>
          </div>

        </div>

        {/* ── STATS SNAPSHOT BAR UNDER HERO SECTION (MATCHING ABOUT PAGE) ── */}
        <div className="py-2 sm:py-3 mt-8 sm:mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-[15px] border border-foreground/10 font-mono">
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">ACTIVE STATES</span>
              <span className="text-xs sm:text-sm font-black uppercase text-foreground">6 STATES</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">DISTRICTS REACHED</span>
              <span className="text-xs sm:text-sm font-black uppercase text-foreground">25+ DISTRICTS</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">REGISTERED OFFICES & HUBS</span>
              <span className="text-xs sm:text-sm font-black uppercase text-[#A8D0A6]">13 HUBS</span>
            </div>
            <div>
              <span className="block text-[9px] sm:text-[10px] font-black uppercase text-foreground/50 tracking-widest">FARMERS IMPACTED</span>
              <span className="text-xs sm:text-sm font-black uppercase text-[#A8D0A6]">50,000+ FARMERS</span>
            </div>
          </div>
        </div>

      </section>

      {/* ── 2. REAL GIS SATELLITE MAP ENGINE ── */}
      <section ref={mapSectionRef} className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-8 sm:py-14 border-t border-foreground/10 font-mono scroll-mt-24">
        
        {/* Controls & Filter Toolbar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-6 bg-background/90 backdrop-blur-md p-4 rounded-[16px] border-2 border-foreground/10 shadow-md">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] dark:text-[#A8D0A6]">
              <MapIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black uppercase font-heading text-foreground flex items-center gap-2">
                <span>Pan-India Interactive Network Map</span>
              </h2>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#A8D0A6] font-bold uppercase pt-0.5">
                <MousePointer className="w-3 h-3 text-[#A8D0A6] animate-pulse" />
                <span>SELECT A CATEGORY OR CLICK ANY LOCATION PIN TO VIEW DETAILS</span>
              </div>
            </div>
          </div>

          {/* Clean Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 font-mono">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                selectedCategory === "all"
                  ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                  : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
              }`}
            >
              ALL LOCATIONS (11)
            </button>
            <button
              onClick={() => setSelectedCategory("hq")}
              className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                selectedCategory === "hq"
                  ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                  : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
              }`}
            >
              HQ & INCUBATORS (3)
            </button>
            <button
              onClick={() => setSelectedCategory("branch")}
              className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                selectedCategory === "branch"
                  ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                  : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
              }`}
            >
              BRANCH OFFICES (5)
            </button>
            <button
              onClick={() => setSelectedCategory("cluster")}
              className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-black uppercase transition-all ${
                selectedCategory === "cluster"
                  ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                  : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10"
              }`}
            >
              STATE CLUSTERS (3)
            </button>
          </div>

        </div>

        {/* Location Selector Bar */}
        <div className="flex flex-wrap items-center gap-1.5 mb-4 font-mono">
          {filteredMarkers.map((loc) => (
            <button
              key={loc.id}
              onClick={() => {
                setActivePinId(loc.id);
                if (leafletMapRef.current) {
                  leafletMapRef.current.panTo([loc.lat, loc.lng], { animate: true, duration: 0.8 });
                }
              }}
              className={`px-3 py-1 rounded-full text-[9px] font-mono font-black uppercase transition-all ${
                activePinId === loc.id
                  ? "bg-[#101827] text-[#A8D0A6] border border-emerald-500 shadow-md scale-105"
                  : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
              }`}
            >
              {loc.city} ({loc.type})
            </button>
          ))}
        </div>

        {/* ── REAL SATELLITE MAP CONTAINER ── */}
        <div className="w-full relative min-h-[500px] sm:min-h-[600px] rounded-[24px] border-2 border-emerald-600/40 overflow-hidden shadow-2xl bg-black">
          
          {/* REAL LEAFLET MAP CONTAINER ELEMENT */}
          {isMounted ? (
            <div ref={mapContainerRef} className="w-full h-full min-h-[500px] sm:min-h-[600px] z-10" />
          ) : (
            <div className="w-full h-full min-h-[500px] sm:min-h-[600px] flex items-center justify-center text-emerald-400 font-mono text-xs uppercase">
              Loading Pan-India Operational Map...
            </div>
          )}

          {/* ── REAL-TIME SMART ADAPTIVE DASHED ARROW & CALLOUT CARD OVERLAY ── */}
          <AnimatePresence>
            {activeMarker && pinPixelPos && (
              <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                
                {/* DYNAMIC SVG DASHED ARROW CONNECTING PIN PIXEL DIRECTLY TO ADAPTIVE CARD */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    d={`M ${pinPixelPos.x},${pinPixelPos.y} C ${
                      isPinOnRight ? pinPixelPos.x - 40 : pinPixelPos.x + 40
                    },${(pinPixelPos.y + arrowTargetY) / 2} ${
                      isPinOnRight ? arrowTargetX + 40 : arrowTargetX - 40
                    },${(pinPixelPos.y + arrowTargetY) / 2} ${arrowTargetX},${arrowTargetY}`}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="3.5"
                    strokeDasharray="6 4"
                  />
                  {/* Circle on Map Pin Icon Center */}
                  <circle cx={pinPixelPos.x} cy={pinPixelPos.y} r="7" fill="#059669" stroke="#ffffff" strokeWidth="2.5" />
                  {/* Circle on Callout Card edge */}
                  <circle cx={arrowTargetX} cy={arrowTargetY} r="5" fill="#059669" />
                </svg>

                {/* CLIENT SCREENSHOT STYLE CALLOUT CARD (ADAPTIVELY POSITIONED NEAR ACTIVE PIN) */}
                <motion.div
                  key={activeMarker.id}
                  initial={{ opacity: 0, scale: 0.85, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  style={{
                    left: `${smartCardLeft}px`,
                    top: `${smartCardTop}px`,
                    width: `${cardWidth}px`
                  }}
                  className="absolute w-[320px] sm:w-[360px] rounded-[16px] border-2 border-emerald-600 bg-background text-foreground shadow-2xl overflow-hidden font-mono pointer-events-auto"
                >
                  {/* Green Header Banner with Close Button */}
                  <div className="bg-emerald-600 text-white px-4 py-2.5 flex items-center justify-between font-black text-xs uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-emerald-200" />
                      <span>{activeMarker.name}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        setActivePinId(null);
                      }}
                      className="p-1 rounded-full hover:bg-white/20 text-white transition-colors"
                      title="Close Profile"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-600/10 border border-emerald-600/30 flex items-center justify-center shrink-0 text-emerald-600">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black font-heading uppercase text-foreground">{activeMarker.typeLabel}</h4>
                        <p className="text-[10px] font-mono font-bold text-emerald-600 uppercase">{activeMarker.city}, {activeMarker.state}</p>
                      </div>
                    </div>

                    <p className="text-xs text-foreground/80 font-mono leading-relaxed uppercase border-t border-emerald-600/20 pt-2 text-justify">
                      {activeMarker.address}
                    </p>

                    {activeMarker.focusArea && (
                      <div className="space-y-1 pt-1">
                        <span className="text-[9px] font-mono font-black text-emerald-600 uppercase block">PRIMARY FOCUS AREA:</span>
                        <p className="text-[10px] font-mono text-foreground/70 uppercase leading-snug">{activeMarker.focusArea}</p>
                      </div>
                    )}

                    {activeMarker.districts && activeMarker.districts.length > 0 && (
                      <div className="space-y-1 pt-1 border-t border-emerald-600/20">
                        <span className="text-[9px] font-mono font-black text-emerald-600 uppercase block">
                          ACTIVE DISTRICTS ({activeMarker.districts.length} DISTRICTS):
                        </span>
                        <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto pr-1">
                          {activeMarker.districts.map((d) => (
                            <span key={d} className="text-[8px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-600/10 text-emerald-700 dark:text-emerald-300">
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeMarker.phone && (
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-foreground/80 pt-1">
                        <Phone className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{activeMarker.phone}</span>
                      </div>
                    )}

                    {activeMarker.email && (
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-foreground/80">
                        <Mail className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{activeMarker.email}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[10px] font-mono text-foreground/60 uppercase pt-2 border-t border-emerald-600/20">
                      <span className="flex items-center gap-1"><Compass className="w-3 h-3 text-emerald-600" /> ACTIVE REGIONAL HUB</span>
                      <a
                        href={activeMarker.googleMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 font-bold hover:underline flex items-center gap-1"
                      >
                        <span>OPEN IN GOOGLE MAPS</span> <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>

              </div>
            )}
          </AnimatePresence>

        </div>

      </section>

      {/* ── 3. 6 OPERATIONAL STATE CLUSTERS ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-12 sm:py-20 border-t border-foreground/15 font-heading">
        
        {/* SECTION HEADER BAR */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-foreground/15 mb-8">
          <div className="max-w-[600px] space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase font-mono">
                STATE CLUSTERS & REACH
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tighter leading-tight font-hero-heading uppercase">
              6 Operational <span className="text-[#87CEFA] italic font-light lowercase font-sans">State </span> Clusters
            </h2>
            <p className="text-xs lg:text-sm text-foreground/60 leading-relaxed font-mono font-medium uppercase">
              Active field intervention districts across MP, UP, CG, RJ, MH & Assam.
            </p>
          </div>

          <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0">
            <p className="text-xs sm:text-sm text-foreground/80 italic font-light leading-relaxed">
              “Aquatic Nature drives ground-level execution, capacity building, and livelihood programs across 49+ active districts in 6 key Indian states.”
            </p>
          </div>
        </div>

        {/* BESPOKE HORIZONTAL EDITORIAL ACCORDION ROWS WITH EMBEDDED REAL SATELLITE MAPS */}
        <div className="border-t border-foreground/15 font-mono">
          {OPERATIONAL_CLUSTERS.map((cluster, idx) => {
            const isExpanded = expandedClusterIdx === idx;
            const stateCoords: Record<string, { lat: number; lng: number }> = {
              MP: { lat: 23.4, lng: 78.5 },
              UP: { lat: 26.8, lng: 80.9 },
              CG: { lat: 21.2, lng: 81.6 },
              RJ: { lat: 26.9, lng: 75.7 },
              MH: { lat: 21.1, lng: 79.0 },
              AS: { lat: 26.1, lng: 91.7 }
            };

            const coords = stateCoords[cluster.code] || { lat: 23.4, lng: 78.5 };

            return (
              <div
                key={cluster.code}
                className={`group transition-all duration-300 px-2 py-6 sm:py-7 border-b border-foreground/15 ${
                  isExpanded ? "bg-foreground/[0.03]" : "bg-transparent hover:bg-foreground/[0.015]"
                }`}
              >
                {/* ALWAYS VISIBLE HORIZONTAL BAR */}
                <div
                  onClick={() => setExpandedClusterIdx(isExpanded ? null : idx)}
                  className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-4 sm:gap-8">
                    <span className="w-10 h-10 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] dark:text-[#A8D0A6] font-mono font-black text-xs flex items-center justify-center shadow-sm shrink-0">
                      {cluster.code}
                    </span>
                    <div>
                      <h3 className={`text-2xl sm:text-3xl font-black text-foreground tracking-tight font-hero-heading uppercase transition-all duration-300 ${
                        isExpanded ? "translate-x-2 text-[#87CEFA]" : ""
                      }`}>
                        {cluster.state}
                      </h3>
                      <p className="text-[10px] font-mono font-bold text-foreground/60 uppercase tracking-widest mt-0.5">
                        {cluster.districts.length} INTERVENTION DISTRICTS REACHED
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="hidden md:block max-w-md text-right">
                      <span className="text-[10px] font-mono font-black uppercase text-[#A8D0A6] block tracking-wider">PRIMARY FOCUS AREA:</span>
                      <span className="text-xs font-bold text-foreground/80 uppercase truncate block">{cluster.focusArea}</span>
                    </div>

                    <div className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isExpanded ? "rotate-180 bg-[#A8D0A6] text-[#101827] border-[#A8D0A6] shadow-md shadow-[#A8D0A6]/20" : "border-foreground/20 text-foreground group-hover:bg-foreground/5"
                    }`}>
                      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                {/* EXPANDABLE HORIZONTAL DETAIL PANEL WITH EMBEDDED REAL SATELLITE MAP */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-foreground/10 grid lg:grid-cols-12 gap-6 items-center">
                        
                        {/* LEFT: EMBEDDED REAL LEAFLET SATELLITE MINI-MAP */}
                        <div className="lg:col-span-5">
                          {isLeafletReady && (
                            <StateMiniMap
                              lat={coords.lat}
                              lng={coords.lng}
                              stateName={cluster.state}
                            />
                          )}
                        </div>

                        {/* RIGHT: DISTRICT BADGES & DETAILS */}
                        <div className="lg:col-span-7 space-y-4">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono font-black uppercase text-[#A8D0A6] block tracking-wider">PRIMARY FOCUS AREA:</span>
                            <p className="text-xs font-bold text-foreground/90 uppercase">{cluster.focusArea}</p>
                          </div>

                          <div className="space-y-2">
                            <span className="text-[10px] font-mono font-bold uppercase text-foreground/50 block">
                              ACTIVE DISTRICTS REACH ({cluster.districts.length} DISTRICTS):
                            </span>
                            <div className="flex flex-wrap gap-2 pt-1">
                              {cluster.districts.map((d) => (
                                <span
                                  key={d}
                                  className="text-xs font-mono font-bold uppercase px-3 py-1.5 rounded-lg bg-foreground/5 border border-foreground/10 text-foreground hover:bg-[#A8D0A6]/20 hover:border-[#A8D0A6]/40 transition-colors shadow-sm flex items-center gap-1.5"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8D0A6]"></span>
                                  <span>{d}</span>
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 flex items-center justify-between border-t border-foreground/10">
                            <span className="text-[10px] font-mono font-bold text-foreground/60 uppercase">ACTIVE FIELD INTERVENTION CLUSTER</span>
                            <Link
                              href="/contact"
                              className="px-6 py-2.5 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black text-xs tracking-widest uppercase inline-flex items-center gap-2 transition-all hover:scale-105 shadow-md shadow-[#A8D0A6]/20"
                            >
                              <span>CONNECT WITH CLUSTER HUB</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>
      </section>

      {/* ── 4. FULL CORPORATE DIRECTORY (WITH LIGHT & DARK MODE ADAPTIVE SATELLITE MAP OVERLAYS) ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-12 sm:py-20 border-t border-foreground/15 font-heading">
        
        {/* LANDING PAGE HEADER BAR */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-foreground/15 mb-10">
          <div className="max-w-[600px] space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Building2 className="w-4 h-4 text-[#A8D0A6]" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase font-mono">
                OFFICES DIRECTORY
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tighter leading-tight font-hero-heading uppercase">
              Registered Offices <span className="text-[#87CEFA] italic font-light lowercase font-sans">& </span> Centers
            </h2>
            <p className="text-xs lg:text-sm text-foreground/60 leading-relaxed font-mono font-medium uppercase">
              Complete list of corporate headquarters, incubation centers, academies, and state branch offices.
            </p>
          </div>

          <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0 font-mono">
            <p className="text-xs sm:text-sm text-foreground/80 italic font-light leading-relaxed">
              “Discover our 13 registered corporate offices, bio incubators, career academies, and regional branch networks across MP, UP, Bihar, Chhattisgarh, Jharkhand, and New Delhi.”
            </p>
          </div>
        </div>

        {/* State Filter Pills for Directory */}
        <div className="flex flex-wrap items-center gap-2 mb-10 font-mono">
          <button
            onClick={() => setSelectedOfficeState("all")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase transition-all ${
              selectedOfficeState === "all"
                ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 border border-foreground/10"
            }`}
          >
            ALL OFFICES (13)
          </button>
          <button
            onClick={() => setSelectedOfficeState("madhya pradesh")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase transition-all ${
              selectedOfficeState === "madhya pradesh"
                ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 border border-foreground/10"
            }`}
          >
            MADHYA PRADESH (6)
          </button>
          <button
            onClick={() => setSelectedOfficeState("uttar pradesh")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase transition-all ${
              selectedOfficeState === "uttar pradesh"
                ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 border border-foreground/10"
            }`}
          >
            UTTAR PRADESH (2)
          </button>
          <button
            onClick={() => setSelectedOfficeState("bihar")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase transition-all ${
              selectedOfficeState === "bihar"
                ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 border border-foreground/10"
            }`}
          >
            BIHAR (1)
          </button>
          <button
            onClick={() => setSelectedOfficeState("chhattisgarh")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase transition-all ${
              selectedOfficeState === "chhattisgarh"
                ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 border border-foreground/10"
            }`}
          >
            CHHATTISGARH (1)
          </button>
          <button
            onClick={() => setSelectedOfficeState("jharkhand")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase transition-all ${
              selectedOfficeState === "jharkhand"
                ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 border border-foreground/10"
            }`}
          >
            JHARKHAND (1)
          </button>
          <button
            onClick={() => setSelectedOfficeState("delhi")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-black uppercase transition-all ${
              selectedOfficeState === "delhi"
                ? "bg-[#A8D0A6] text-[#101827] shadow-md scale-105"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 border border-foreground/10"
            }`}
          >
            DELHI (1)
          </button>
        </div>

        {/* Directory Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
          {filteredOffices.map((office, idx) => {
            const isCardActive = activeCardMap?.office.name === office.name;

            return (
              <motion.div
                key={idx}
                ref={(el) => { cardRefs.current[idx] = el; }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`p-6 rounded-[18px] bg-background border-2 transition-all duration-300 shadow-md flex flex-col justify-between group ${
                  isCardActive ? "border-emerald-600 shadow-2xl shadow-emerald-600/20 scale-[1.02]" : "border-foreground/10 hover:border-[#A8D0A6] hover:shadow-xl"
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between pb-2 border-b border-foreground/10">
                    <span className="px-3 py-1 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 text-[#101827] dark:text-[#A8D0A6] font-mono font-black text-[10px] uppercase">
                      {office.type}
                    </span>
                    <span className="text-xs font-bold font-mono text-foreground/50 uppercase">{office.state}</span>
                  </div>

                  <h3 className="text-xl font-black font-heading text-foreground uppercase group-hover:text-[#87CEFA] transition-colors leading-tight">
                    {office.name}
                  </h3>
                  
                  <p className="text-xs text-foreground/80 leading-relaxed font-mono font-medium uppercase text-justify">
                    {office.address}
                  </p>

                  <div className="pt-2 border-t border-foreground/10 space-y-1.5 text-xs font-mono">
                    <p className="font-bold text-foreground uppercase">
                      {office.city}, {office.state} {office.pincode ? `- ${office.pincode}` : ""}
                    </p>
                    
                    {office.phone && (
                      <div className="flex items-center gap-2 text-foreground/80 font-semibold pt-1">
                        <Phone className="w-3.5 h-3.5 text-[#A8D0A6]" />
                        <span>{office.phone}</span>
                      </div>
                    )}

                    {office.email && (
                      <div className="flex items-center gap-2 text-foreground/80 font-semibold">
                        <Mail className="w-3.5 h-3.5 text-[#A8D0A6]" />
                        <span>{office.email}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* GET DIRECTIONS BUTTON */}
                <div className="pt-4 mt-4 border-t border-foreground/10 flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#A8D0A6] uppercase flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#A8D0A6]" /> ACTIVE HUB
                  </span>
                  <button
                    onClick={() => {
                      if (isCardActive) {
                        setActiveCardMap(null);
                      } else {
                        handleOpenCardMap(office, idx);
                      }
                    }}
                    className={`text-xs font-mono font-black uppercase flex items-center gap-1.5 transition-all px-4 py-2 rounded-full border shadow-sm ${
                      isCardActive
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20"
                        : "bg-foreground/5 text-foreground hover:bg-[#A8D0A6]/20 border-foreground/10"
                    }`}
                  >
                    <span>{isCardActive ? "CLOSE MAP" : "GET DIRECTIONS"}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isCardActive ? "rotate-90 text-white" : "text-[#A8D0A6]"}`} />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-4 sm:pt-6 font-mono">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-3xl font-black uppercase font-heading text-[#A8D0A6]">Expand Operations In Your Region</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold uppercase tracking-wider max-w-xl leading-relaxed">
              Partner with Aquatic Nature for state government schemes, CSR initiatives, or FMCG distribution.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-mono font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-lg shrink-0 flex items-center justify-center gap-2 text-center"
          >
            <span>CONNECT WITH US</span> <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </main>
  );
}
