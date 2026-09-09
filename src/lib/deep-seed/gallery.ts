/**
 * Deep-seed content module: GALLERY.
 * -----------------------------------
 * GENERATED FILE — do not edit by hand.
 * Regenerate with:  node scripts/gen-gallery-module.mjs
 *
 * Sources (verbatim, zero-loss):
 *   - src/app/gallery/page.tsx           (CATEGORIES + GALLERY_ITEMS)
 *   - src/components/sections/Gallery.tsx (home galleryItems, ids 2-7)
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface GalleryCategory {
  /** Raw string values copied verbatim from gallery/page.tsx CATEGORIES. */
}

export const galleryCategories: string[] = [
  "All",
  "AQUACONS",
  "AquaXtract",
  "AquaVex",
  "AQUATIC Fin. & Development",
  "AgriX",
  "AQUATIC Aqua Care",
  "AquaVital",
  "Mahima ALF Enterprises",
  "LIVOXA Foundation",
  "NARIVA Foods",
  "AgriXA"
];

export interface GalleryPageItem {
  id: number;
  type: "image" | "video";
  title: string;
  category: string;
  src: string;
  description: string;
}

export const galleryPageItems: GalleryPageItem[] = [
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
  }
];

export interface HomeGalleryItem {
  id: number;
  title: string;
  category: string;
  img: string;
  span: string;
}

/** Home-page feature grid items (rendered by src/components/sections/Gallery.tsx). */
export const homeGalleryItems: HomeGalleryItem[] = [
  {
    "id": 2,
    "title": "Hatchery Systems",
    "category": "Aquaculture",
    "img": "/Fisheries Tranning/Picture104.jpg",
    "span": "lg:col-span-1 lg:row-span-1"
  },
  {
    "id": 3,
    "title": "Women Enterprise",
    "category": "Livelihood",
    "img": "/Incubation Center/Picture148.jpg",
    "span": "lg:col-span-2 lg:row-span-1"
  },
  {
    "id": 4,
    "title": "Bio Input Testing",
    "category": "Soil Health",
    "img": "/AQUATIC Nature Bio Input/Picture36.jpg",
    "span": "lg:col-span-1 lg:row-span-1"
  },
  {
    "id": 5,
    "title": "Student Internship",
    "category": "AgriX Workshop",
    "img": "/Agri ex (Farmer Natural Farming traning)/Picture27.jpg",
    "span": "lg:col-span-1 lg:row-span-1"
  },
  {
    "id": 6,
    "title": "Food Processing",
    "category": "Mahima ALF",
    "img": "/Mahima ALF (Food Product & Marketing)/Picture67.jpg",
    "span": "lg:col-span-2 lg:row-span-1"
  },
  {
    "id": 7,
    "title": "Aquarium Design",
    "category": "AquaCare",
    "img": "/Aquacare All Type Aquariam Reletated Work/Picture60.jpg",
    "span": "lg:col-span-1 lg:row-span-1"
  }
];
