/**
 * Deep-seed content module: GPS / NETWORK LOCATIONS.
 * --------------------------------------------------
 * Sources (verbatim, zero-loss):
 *   - src/app/network/page.tsx (allRealGpsMarkers 15, lines 34-275;
 *     officeGpsCoordsMap 13, lines 277-292)
 *
 * In buildSeedData these coords are merged onto the seeded `locations`
 * collection (13 offices) — 15 markers total drive the network page map.
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface LocationMarker {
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

export const allRealGpsMarkers: LocationMarker[] = [
  {
    id: "bhopal-regional-hq",
    name: "AQUATIC NATURE REGIONAL OFFICE & HQ",
    type: "HQ",
    typeLabel: "HEADQUARTERS & REGIONAL HUB",
    city: "Bhopal",
    state: "Madhya Pradesh",
    address: "Shahpura Near Bansal Hospital , Bhopal 462016",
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

/** Office-directory titles → exact GPS coords (network/page.tsx lines 277-292). */
export const officeGpsCoordsMap: Record<string, { lat: number; lng: number; googleMapUrl: string }> = {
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
