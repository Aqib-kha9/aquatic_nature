export interface Certification {
  id: string;
  name: string;
  badge: string;
  description: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  fullTitle?: string;
  logoBadge?: string;
  img?: string;
  category?: string;
}

export const COMPANY_DETAILS = {
  name: "AQUATIC NATURE PRIVATE LIMITED",
  tagline: "Sustaining Nature, Empowering Tomorrow",
  legalStatus: "Private Limited Company (Companies Act, 2013)",
  incorporationDate: "28 March 2023",
  cin: "U32909MP2023PTC065024",
  registeredOffice: "Om Nagar Colony Near MPEB, Bada Malehra, District Chhatarpur, Madhya Pradesh — 471311",
  regionalOffice: "Shahpura Near Bansal Hospital , Bhopal 462016",
  corporateOffice: "Gali No. 14, Rajendra Nagar, Satna, Madhya Pradesh",
  authorisedCapital: "₹15 Lakh",
  paidUpCapital: "₹50,000",
  email: "info@aquaticnature.in / New Mail Id",
  phone: "+91 755-4322241",
  website: "https://aquaticnature.in",
  approachFormula: "Products + Professional Services + Technology + Partnerships = Sustainable Business Growth",
  industryFocus: [
    "Agriculture",
    "Aquaculture",
    "Fisheries",
    "Rural Development",
    "Food Manufacturing & Marketing"
  ]
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: "startup-india",
    name: "Registered Startup India",
    badge: "Startup India",
    description: "Recognized by Department for Promotion of Industry and Internal Trade (DPIIT)."
  },
  {
    id: "iso-9005",
    name: "ISO 9005:2015 Certified",
    badge: "ISO Certified",
    description: "Certified Quality Management System for high excellence in operations & manufacturing."
  },
  {
    id: "nfdb",
    name: "NFDB Certified",
    badge: "NFDB",
    description: "Certified by National Fisheries Development Board."
  },
  {
    id: "skill-india",
    name: "Skill India Certified Trainer",
    badge: "Skill India",
    description: "Accredited training partner for vocational skill development."
  },
  {
    id: "fssai",
    name: "FSSAI Certified",
    badge: "FSSAI Approved",
    description: "Licensed for food safety and manufacturing standards."
  },
  {
    id: "undp",
    name: "UNDP Certified",
    badge: "Climate Resilience",
    description: "Special Recognition for Climate Resilience & Sustainable Livelihoods."
  }
];

export const PARTNER_ORGANISATIONS: PartnerLogo[] = [
  { id: "nabard", name: "NABARD", fullTitle: "National Bank for Agriculture and Rural Development", logoBadge: "NAB", img: "/Gov. Associations/Picture181.png", category: "Govt / Finance" },
  { id: "jjm", name: "Jal Jeevan Mission", fullTitle: "Har Ghar Jal - Jal Jeevan Mission", logoBadge: "JJM", img: "/Gov. Associations/Picture182.jpg", category: "Govt Mission" },
  { id: "mp-shasan", name: "MP Shasan", fullTitle: "Government of Madhya Pradesh", logoBadge: "MP", img: "/Gov. Associations/Picture183.jpg", category: "State Govt" },
  { id: "srlm", name: "Aajeevika", fullTitle: "State Rural Livelihood Mission (SRLM)", logoBadge: "SRLM", img: "/Gov. Associations/Picture184.jpg", category: "Rural Livelihood" },
  { id: "wateraid", name: "WaterAid", fullTitle: "WaterAid", logoBadge: "WA", img: "/Gov. Associations/Picture185.jpg", category: "NGO" },
  { id: "wrd-raj", name: "WRD Rajasthan", fullTitle: "Water Resources Department Rajasthan", logoBadge: "WRD", img: "/Gov. Associations/Picture186.jpg", category: "State Govt" },
  { id: "nabcons", name: "NABCONS", fullTitle: "NABARD Consultancy Services", logoBadge: "NAB", img: "/Gov. Associations/Picture187.jpg", category: "Govt / Consultancy" },
  { id: "nfdb", name: "NFDB", fullTitle: "National Fisheries Development Board", logoBadge: "NFDB", img: "/Gov. Associations/Picture190.jpg", category: "Fisheries" },
  { id: "fist", name: "FIST", fullTitle: "Fund for Improvement of S&T Infrastructure", logoBadge: "FIST", img: "/Gov. Associations/Picture193.jpg", category: "Infrastructure" },
  { id: "namami-gange", name: "Namami Gange", fullTitle: "National Mission for Clean Ganga", logoBadge: "NMCG", img: "/Gov. Associations/Picture194.jpg", category: "Govt Mission" },
  { id: "wrd-equity", name: "WRD", fullTitle: "Equity Efficiency Sustainability WRD", logoBadge: "WRD", img: "/Gov. Associations/Picture196.jpg", category: "Water Resources" },
  { id: "rgca", name: "RGCA", fullTitle: "Rajiv Gandhi Centre for Aquaculture", logoBadge: "RGCA", img: "/Gov. Associations/Picture197.jpg", category: "Aquaculture" },
  { id: "wrd-raj-2", name: "WRD Rajasthan", fullTitle: "Water Resources Department Rajasthan", logoBadge: "WRD", img: "/Gov. Associations/Picture198.jpg", category: "State Govt" },
  { id: "trlm", name: "TRLM", fullTitle: "Tripura Rural Livelihood Mission", logoBadge: "TRLM", img: "/Gov. Associations/Picture199.jpg", category: "Rural Livelihood" },
  { id: "rlbcau", name: "RLB CAU", fullTitle: "Rani Lakshmi Bai Central Agricultural University", logoBadge: "CAU", img: "/Gov. Associations/Picture200.png", category: "Agriculture Univ" },
  { id: "karnataka-fip", name: "Karnataka FIP", fullTitle: "Karnataka State FIP Small Pelagic Purse Seine Fisheries", logoBadge: "FIP", img: "/Gov. Associations/Picture201.jpg", category: "Fisheries" },
  { id: "ncdc", name: "NCDC", fullTitle: "National Cooperative Development Corporation", logoBadge: "NCDC", img: "/Gov. Associations/Picture202.jpg", category: "Cooperative" },
  { id: "ddugky", name: "DDU-GKY", fullTitle: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana", logoBadge: "DDU", img: "/Gov. Associations/Picture203.jpg", category: "Skill Development" },
  { id: "tribes-india", name: "Tribes India", fullTitle: "Tribes India", logoBadge: "TRI", img: "/Gov. Associations/Picture204.jpg", category: "Tribal Dev" },
  { id: "apaari", name: "APAARI", fullTitle: "APAARI", logoBadge: "APR", img: "/Gov. Associations/Picture205.jpg", category: "Agriculture" },
  { id: "sfac", name: "SFAC", fullTitle: "Small Farmers' Agribusiness Consortium", logoBadge: "SFAC", img: "/Gov. Associations/Picture206.jpg", category: "Agribusiness" },
  { id: "manage", name: "MANAGE", fullTitle: "National Institute of Agricultural Extension Management", logoBadge: "MNG", img: "/Gov. Associations/Picture207.jpg", category: "Agri Extension" }
];
