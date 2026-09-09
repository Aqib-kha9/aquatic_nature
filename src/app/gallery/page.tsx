"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Sparkles, Filter, PlayCircle } from "lucide-react";
import Link from "next/link";
import { useCollection } from "@/lib/useContent";

interface GalleryItemDoc {
  id: string | number;
  galleryId?: number;
  type: "image" | "video";
  title: string;
  category: string;
  src: string;
  description: string;
}

interface GalleryCategoryDoc {
  kind?: string;
  categories?: string[];
}

// Categories for the filter (fallback — live copy served from galleryItems kind:galleryDirectory)
const CATEGORIESFallback = ["All", "AQUACONS", "AquaXtract", "AquaVex", "AQUATIC Fin. & Development", "AgriX", "AQUATIC Aqua Care", "AquaVital", "Mahima ALF Enterprises", "LIVOXA Foundation", "NARIVA Foods", "AgriXA"];

// Gallery media items (fallback — live copy served from galleryItems, featuredHome: false)
const GALLERY_ITEMSFallback: GalleryItemDoc[] = [
  {
    "id": 100,
    "type": "image",
    "title": "Incubation Center...",
    "category": "LIVOXA Foundation",
    "src": "/Incubation Center/Picture147.jpg",
    "description": "Captured moment from Incubation Center"
  },
  {
    "id": 101,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture41.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 102,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture13.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 103,
    "type": "image",
    "title": "Aquacare All Type Aquaria...",
    "category": "AQUATIC Aqua Care",
    "src": "/Aquacare All Type Aquariam Reletated Work/Picture60.jpg",
    "description": "Captured moment from Aquacare All Type Aquariam Reletated Work"
  },
  {
    "id": 104,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture108.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 105,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture19.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 106,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture20.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 107,
    "type": "image",
    "title": "AQUATIC Finance & Develop...",
    "category": "AQUATIC Fin. & Development",
    "src": "/AQUATIC Finance & Development Pvt. Ltd/Picture55.jpg",
    "description": "Captured moment from AQUATIC Finance & Development Pvt. Ltd"
  },
  {
    "id": 108,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture18.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 109,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture38.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 110,
    "type": "image",
    "title": "AQUATIC Finance & Develop...",
    "category": "AQUATIC Fin. & Development",
    "src": "/AQUATIC Finance & Development Pvt. Ltd/Picture56.jpg",
    "description": "Captured moment from AQUATIC Finance & Development Pvt. Ltd"
  },
  {
    "id": 111,
    "type": "image",
    "title": "Agri ex (Farmer Natural F...",
    "category": "AgriX",
    "src": "/Agri ex (Farmer Natural Farming traning)/Picture28.jpg",
    "description": "Captured moment from Agri ex (Farmer Natural Farming traning)"
  },
  {
    "id": 112,
    "type": "image",
    "title": "Farmer Traning & Visit...",
    "category": "AgriX",
    "src": "/Farmer Traning & Visit/Picture152.jpg",
    "description": "Captured moment from Farmer Traning & Visit"
  },
  {
    "id": 113,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture48.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 114,
    "type": "image",
    "title": "Farmer Traning & Visit...",
    "category": "AgriX",
    "src": "/Farmer Traning & Visit/Picture149.jpg",
    "description": "Captured moment from Farmer Traning & Visit"
  },
  {
    "id": 115,
    "type": "image",
    "title": "Agri ex (Farmer Natural F...",
    "category": "AgriX",
    "src": "/Agri ex (Farmer Natural Farming traning)/Picture29.jpg",
    "description": "Captured moment from Agri ex (Farmer Natural Farming traning)"
  },
  {
    "id": 116,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture6.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 117,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture124.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 118,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture35.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 119,
    "type": "image",
    "title": "Agri ex (Farmer Natural F...",
    "category": "AgriX",
    "src": "/Agri ex (Farmer Natural Farming traning)/Picture30.jpg",
    "description": "Captured moment from Agri ex (Farmer Natural Farming traning)"
  },
  {
    "id": 120,
    "type": "image",
    "title": "Agri ex (Farmer Natural F...",
    "category": "AgriX",
    "src": "/Agri ex (Farmer Natural Farming traning)/Picture27.jpg",
    "description": "Captured moment from Agri ex (Farmer Natural Farming traning)"
  },
  {
    "id": 121,
    "type": "image",
    "title": "Kisan Seminar...",
    "category": "AgriX",
    "src": "/Kisan Seminar/Picture121.jpg",
    "description": "Captured moment from Kisan Seminar"
  },
  {
    "id": 122,
    "type": "image",
    "title": "MSME & Startup Particepat...",
    "category": "LIVOXA Foundation",
    "src": "/MSME & Startup Particepation/Picture95.jpg",
    "description": "Captured moment from MSME & Startup Particepation"
  },
  {
    "id": 123,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture123.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 124,
    "type": "image",
    "title": "Mango Festival Participat...",
    "category": "AgriX",
    "src": "/Mango Festival Participate/Picture89.jpg",
    "description": "Captured moment from Mango Festival Participate"
  },
  {
    "id": 125,
    "type": "image",
    "title": "Agri ex (Farmer Natural F...",
    "category": "AgriX",
    "src": "/Agri ex (Farmer Natural Farming traning)/Picture31.jpg",
    "description": "Captured moment from Agri ex (Farmer Natural Farming traning)"
  },
  {
    "id": 126,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture42.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 127,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture15.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 128,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture139.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 129,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture132.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 131,
    "type": "image",
    "title": "Mahima ALF (Food Product ...",
    "category": "AgriX",
    "src": "/Mahima ALF (Food Product & Marketing)/Picture77.jpg",
    "description": "Captured moment from Mahima ALF (Food Product & Marketing)"
  },
  {
    "id": 132,
    "type": "image",
    "title": "Mango Festival Participat...",
    "category": "AgriX",
    "src": "/Mango Festival Participate/Picture84.jpg",
    "description": "Captured moment from Mango Festival Participate"
  },
  {
    "id": 133,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture129.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 134,
    "type": "image",
    "title": "Mahima ALF (Food Product ...",
    "category": "AgriX",
    "src": "/Mahima ALF (Food Product & Marketing)/Picture73.jpg",
    "description": "Captured moment from Mahima ALF (Food Product & Marketing)"
  },
  {
    "id": 135,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture137.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 136,
    "type": "image",
    "title": "AQUATIC Finance & Develop...",
    "category": "AQUATIC Fin. & Development",
    "src": "/AQUATIC Finance & Development Pvt. Ltd/Picture53.jpg",
    "description": "Captured moment from AQUATIC Finance & Development Pvt. Ltd"
  },
  {
    "id": 137,
    "type": "image",
    "title": "Mango Festival Participat...",
    "category": "AgriX",
    "src": "/Mango Festival Participate/Picture83.jpg",
    "description": "Captured moment from Mango Festival Participate"
  },
  {
    "id": 139,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture97.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 140,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture34.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 141,
    "type": "image",
    "title": "AQUATIC Finance & Develop...",
    "category": "AQUATIC Fin. & Development",
    "src": "/AQUATIC Finance & Development Pvt. Ltd/Picture51.jpg",
    "description": "Captured moment from AQUATIC Finance & Development Pvt. Ltd"
  },
  {
    "id": 142,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture110.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 143,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture9.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 144,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture107.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 145,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture99.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 146,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture134.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 148,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture133.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 149,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture98.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 150,
    "type": "image",
    "title": "Farmer Traning & Visit...",
    "category": "AgriX",
    "src": "/Farmer Traning & Visit/Picture150.jpg",
    "description": "Captured moment from Farmer Traning & Visit"
  },
  {
    "id": 151,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture14.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 152,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture125.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 154,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture114.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 156,
    "type": "image",
    "title": "Aquacare All Type Aquaria...",
    "category": "AQUATIC Aqua Care",
    "src": "/Aquacare All Type Aquariam Reletated Work/Picture63.jpg",
    "description": "Captured moment from Aquacare All Type Aquariam Reletated Work"
  },
  {
    "id": 157,
    "type": "image",
    "title": "Aquacare All Type Aquaria...",
    "category": "AQUATIC Aqua Care",
    "src": "/Aquacare All Type Aquariam Reletated Work/Picture61.jpg",
    "description": "Captured moment from Aquacare All Type Aquariam Reletated Work"
  },
  {
    "id": 159,
    "type": "image",
    "title": "Farmer Traning & Visit...",
    "category": "AgriX",
    "src": "/Farmer Traning & Visit/Picture154.jpg",
    "description": "Captured moment from Farmer Traning & Visit"
  },
  {
    "id": 160,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture47.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 161,
    "type": "image",
    "title": "Mahima ALF (Food Product ...",
    "category": "AgriX",
    "src": "/Mahima ALF (Food Product & Marketing)/Picture75.jpg",
    "description": "Captured moment from Mahima ALF (Food Product & Marketing)"
  },
  {
    "id": 162,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture45.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 163,
    "type": "image",
    "title": "Mango Festival Participat...",
    "category": "AgriX",
    "src": "/Mango Festival Participate/Picture85.jpg",
    "description": "Captured moment from Mango Festival Participate"
  },
  {
    "id": 164,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture112.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 165,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture21.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 166,
    "type": "image",
    "title": "Mahima ALF (Food Product ...",
    "category": "AgriX",
    "src": "/Mahima ALF (Food Product & Marketing)/Picture76.jpg",
    "description": "Captured moment from Mahima ALF (Food Product & Marketing)"
  },
  {
    "id": 167,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture105.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 168,
    "type": "image",
    "title": "AQUATIC Finance & Develop...",
    "category": "AQUATIC Fin. & Development",
    "src": "/AQUATIC Finance & Development Pvt. Ltd/Picture54.jpg",
    "description": "Captured moment from AQUATIC Finance & Development Pvt. Ltd"
  },
  {
    "id": 169,
    "type": "image",
    "title": "Mahima ALF (Food Product ...",
    "category": "AgriX",
    "src": "/Mahima ALF (Food Product & Marketing)/Picture79.jpg",
    "description": "Captured moment from Mahima ALF (Food Product & Marketing)"
  },
  {
    "id": 170,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture3.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 171,
    "type": "image",
    "title": "MSME & Startup Particepat...",
    "category": "LIVOXA Foundation",
    "src": "/MSME & Startup Particepation/Picture94.jpg",
    "description": "Captured moment from MSME & Startup Particepation"
  },
  {
    "id": 172,
    "type": "image",
    "title": "Farmer Traning & Visit...",
    "category": "AgriX",
    "src": "/Farmer Traning & Visit/Picture155.jpg",
    "description": "Captured moment from Farmer Traning & Visit"
  },
  {
    "id": 173,
    "type": "image",
    "title": "Aquacare All Type Aquaria...",
    "category": "AQUATIC Aqua Care",
    "src": "/Aquacare All Type Aquariam Reletated Work/Picture59.jpg",
    "description": "Captured moment from Aquacare All Type Aquariam Reletated Work"
  },
  {
    "id": 174,
    "type": "image",
    "title": "Kisan Seminar...",
    "category": "AgriX",
    "src": "/Kisan Seminar/Picture117.jpg",
    "description": "Captured moment from Kisan Seminar"
  },
  {
    "id": 175,
    "type": "image",
    "title": "Mahima ALF (Food Product ...",
    "category": "AgriX",
    "src": "/Mahima ALF (Food Product & Marketing)/Picture72.jpg",
    "description": "Captured moment from Mahima ALF (Food Product & Marketing)"
  },
  {
    "id": 176,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture5.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 177,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture40.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 178,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture46.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 179,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture36.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 180,
    "type": "image",
    "title": "Farmer Traning & Visit...",
    "category": "AgriX",
    "src": "/Farmer Traning & Visit/Picture153.jpg",
    "description": "Captured moment from Farmer Traning & Visit"
  },
  {
    "id": 181,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture103.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 182,
    "type": "image",
    "title": "Agri ex (Farmer Natural F...",
    "category": "AgriX",
    "src": "/Agri ex (Farmer Natural Farming traning)/Picture26.jpg",
    "description": "Captured moment from Agri ex (Farmer Natural Farming traning)"
  },
  {
    "id": 183,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture128.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 184,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture144.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 185,
    "type": "image",
    "title": "Kisan Seminar...",
    "category": "AgriX",
    "src": "/Kisan Seminar/Picture120.jpg",
    "description": "Captured moment from Kisan Seminar"
  },
  {
    "id": 186,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture142.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 187,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture17.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 188,
    "type": "image",
    "title": "AQUATIC Nature Bio Input...",
    "category": "AquaXtract",
    "src": "/AQUATIC Nature Bio Input/Picture44.jpg",
    "description": "Captured moment from AQUATIC Nature Bio Input"
  },
  {
    "id": 190,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture113.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 191,
    "type": "image",
    "title": "Mango Festival Participat...",
    "category": "AgriX",
    "src": "/Mango Festival Participate/Picture87.jpg",
    "description": "Captured moment from Mango Festival Participate"
  },
  {
    "id": 192,
    "type": "image",
    "title": "Mahima ALF (Food Product ...",
    "category": "AgriX",
    "src": "/Mahima ALF (Food Product & Marketing)/Picture68.jpg",
    "description": "Captured moment from Mahima ALF (Food Product & Marketing)"
  },
  {
    "id": 193,
    "type": "image",
    "title": "Nariva Foods...",
    "category": "AgriX",
    "src": "/Nariva Foods/Picture82.jpg",
    "description": "Captured moment from Nariva Foods"
  },
  {
    "id": 194,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture126.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 195,
    "type": "image",
    "title": "Fisheries Tranning...",
    "category": "AgriX",
    "src": "/Fisheries Tranning/Picture100.jpg",
    "description": "Captured moment from Fisheries Tranning"
  },
  {
    "id": 196,
    "type": "image",
    "title": "MSME & Startup Particepat...",
    "category": "LIVOXA Foundation",
    "src": "/MSME & Startup Particepation/Picture93.jpg",
    "description": "Captured moment from MSME & Startup Particepation"
  },
  {
    "id": 197,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture7.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 198,
    "type": "image",
    "title": "Agri ex (Farmer Natural F...",
    "category": "AgriX",
    "src": "/Agri ex (Farmer Natural Farming traning)/Picture25.jpg",
    "description": "Captured moment from Agri ex (Farmer Natural Farming traning)"
  },
  {
    "id": 199,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture127.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 200,
    "type": "image",
    "title": "Aquacare All Type Aquaria...",
    "category": "AQUATIC Aqua Care",
    "src": "/Aquacare All Type Aquariam Reletated Work/Picture62.jpg",
    "description": "Captured moment from Aquacare All Type Aquariam Reletated Work"
  },
  {
    "id": 201,
    "type": "image",
    "title": "AQUACONS Baseline Survey ...",
    "category": "AQUACONS",
    "src": "/AQUACONS Baseline Survey & Monitoring/Picture22.jpg",
    "description": "Captured moment from AQUACONS Baseline Survey & Monitoring"
  },
  {
    "id": 202,
    "type": "image",
    "title": "Incubation Center...",
    "category": "LIVOXA Foundation",
    "src": "/Incubation Center/Picture148.jpg",
    "description": "Captured moment from Incubation Center"
  },
  {
    "id": 204,
    "type": "image",
    "title": "Kisan Seminar...",
    "category": "AgriX",
    "src": "/Kisan Seminar/Picture119.jpg",
    "description": "Captured moment from Kisan Seminar"
  },
  {
    "id": 206,
    "type": "image",
    "title": "AQUATIC Finance & Develop...",
    "category": "AQUATIC Fin. & Development",
    "src": "/AQUATIC Finance & Development Pvt. Ltd/Picture52.jpg",
    "description": "Captured moment from AQUATIC Finance & Development Pvt. Ltd"
  },
  {
    "id": 207,
    "type": "image",
    "title": "Natural Farming Demo – Si...",
    "category": "AgriX",
    "src": "/Natural Farming Demo – Site/Picture131.jpg",
    "description": "Captured moment from Natural Farming Demo – Site"
  },
  {
    "id": 208,
    "type": "image",
    "title": "Incubation Center...",
    "category": "LIVOXA Foundation",
    "src": "/Incubation Center/Picture146.jpg",
    "description": "Captured moment from Incubation Center"
  },
];

export default function GalleryPage() {
  const [galleryCategoryDocs] = useCollection<GalleryCategoryDoc>("galleryItems", { kind: "galleryDirectory" }, []);
  const CATEGORIES: string[] = galleryCategoryDocs[0]?.categories ?? CATEGORIESFallback;
  const [GALLERY_ITEMS] = useCollection<GalleryItemDoc>("galleryItems", { featuredHome: false }, GALLERY_ITEMSFallback);

  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedMedia, setSelectedMedia] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Photos") return item.type === "image";
    if (activeFilter === "Videos") return item.type === "video";
    return item.category === activeFilter;
  });

  return (
    <main className="min-h-screen bg-background text-foreground font-heading pt-24 sm:pt-20 pb-16 sm:pb-20 overflow-hidden">

      {/* ── 1. HERO SECTION ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-1 pb-6 sm:pb-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN: TAGLINE, HEADLINES */}
          <div className="lg:col-span-8 space-y-3 sm:space-y-4">
            {/* CATEGORY SUB-LABEL */}
            <div className="text-[10px] sm:text-xs md:text-sm font-hero-heading font-extrabold tracking-[0.2em] sm:tracking-[0.3em] text-[#A8D0A6] uppercase pt-4 sm:pt-2 flex items-center gap-2">
              <Camera className="w-4 h-4" />
              MEDIA GALLERY
            </div>

            {/* HEADLINES */}
            <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground tracking-tight leading-tight sm:whitespace-nowrap">
              Glimpses of
            </h1>
            <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#A8D0A6] tracking-tight leading-tight sm:whitespace-nowrap">
              Impact.
            </h2>

            {/* NARRATIVE TEXT */}
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-mono font-medium tracking-wide pt-2 text-justify max-w-2xl">
              Explore our journey through the lens. From empowering rural farmers to delivering sustainable aquaculture products, witness the change we bring to the community.
            </p>
          </div>

          {/* RIGHT COLUMN: IMAGE */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="overflow-hidden w-full max-w-[320px] sm:max-w-[480px] h-[300px] sm:h-[400px] rounded-[15px] border border-[#A8D0A6]/20 relative group">
              <img
                src="/Mango Festival Participate/Picture86.jpg"
                alt="Community Impact"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. FILTER TABS ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 py-6 border-t border-foreground/10">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono pb-2">
          <div className="hidden sm:flex items-center gap-2 mr-2 text-foreground/50">
            <Filter className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Filter:</span>
          </div>

          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all shrink-0 ${activeFilter === category
                  ? "bg-[#A8D0A6] text-[#101827] shadow-md border-transparent"
                  : "bg-background border border-foreground/10 text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* ── 3. MASONRY/GRID GALLERY ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 min-h-[50vh] py-6 font-mono">
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-2 sm:gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                onClick={() => setSelectedMedia(item)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group relative rounded-[15px] overflow-hidden bg-background border border-foreground/10 aspect-[4/3] shadow-sm cursor-pointer"
              >
                {/* Media Renderer */}
                {item.type === "video" ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  >
                    <source src={item.src} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                {/* Top-Right Media Type Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20">
                    {item.type === "video" ? (
                      <PlayCircle className="w-4 h-4 text-white" />
                    ) : (
                      <Camera className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-[#101827]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">

                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-3 py-1 mb-3 rounded-full bg-[#A8D0A6]/20 text-[#A8D0A6] font-mono font-black text-[9px] uppercase tracking-widest backdrop-blur-sm border border-[#A8D0A6]/30">
                      {item.category}
                    </span>

                    <h3 className="font-heading font-black text-xl text-white mb-2 leading-tight uppercase">
                      {item.title}
                    </h3>

                    <p className="text-xs font-mono text-white/80 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-foreground/50">
            <Camera className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-sm font-medium">No media found for this category.</p>
          </div>
        )}
      </section>

      {/* ── 4. GENERAL CTA ── */}
      <section className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-2 pt-10 sm:pt-16">
        <div className="p-6 sm:p-12 rounded-[15px] bg-[#101827] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-foreground/10">
          <div className="space-y-2 font-mono">
            <h3 className="text-xl sm:text-3xl font-black font-heading text-[#A8D0A6]">WANT TO SEE OUR FACILITIES?</h3>
            <p className="text-xs sm:text-sm text-[#F0FDF4]/70 font-bold tracking-wider max-w-xl leading-relaxed">
              We welcome partners, NGOs, and farmers to visit our processing plants and training centers.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#A8D0A6]/40 hover:bg-[#A8D0A6]/10 text-white font-mono font-black text-[10px] tracking-widest uppercase transition-colors shrink-0 flex items-center justify-center gap-2 text-center"
          >
            <Sparkles className="w-4 h-4" />
            <span>SCHEDULE A VISIT</span>
          </Link>
        </div>
      </section>

      {/* ── 5. FULL VIEW MODAL (LIGHTBOX) ── */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMedia(null);
              }}
              className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Media Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[85vh] rounded-[20px] overflow-hidden bg-black flex items-center justify-center shadow-2xl border border-white/10"
            >
              {selectedMedia.type === "video" ? (
                <video
                  autoPlay
                  controls
                  className="w-full h-full max-h-[85vh] object-contain"
                >
                  <source src={selectedMedia.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.title}
                  className="w-full h-full max-h-[85vh] object-contain"
                />
              )}

              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 sm:p-8 pt-20 pointer-events-none">
                <span className="inline-block px-3 py-1 mb-2 rounded-full bg-[#A8D0A6]/20 text-[#A8D0A6] font-mono font-black text-[10px] uppercase tracking-widest backdrop-blur-sm border border-[#A8D0A6]/30">
                  {selectedMedia.category}
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-1 uppercase">
                  {selectedMedia.title}
                </h3>
                <p className="text-sm font-mono text-white/80 max-w-2xl">
                  {selectedMedia.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
