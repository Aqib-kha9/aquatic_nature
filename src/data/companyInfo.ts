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
  category?: string;
}

export const COMPANY_DETAILS = {
  name: "AQUATIC NATURE PRIVATE LIMITED",
  tagline: "Sustaining Nature, Empowering Tomorrow",
  legalStatus: "Private Limited Company (Companies Act, 2013)",
  incorporationDate: "28 March 2023",
  cin: "U32909MP2023PTC065024",
  registeredOffice: "Om Nagar Colony Near MPEB, Bada Malehra, District Chhatarpur, Madhya Pradesh — 471311",
  regionalOffice: "C/286 Upadhyay Villa Shahpura, Near Bansal Hospital, Bhopal, Madhya Pradesh — 462016",
  corporateOffice: "Gali No. 14, Rajendra Nagar, Satna, Madhya Pradesh",
  authorisedCapital: "₹15 Lakh",
  paidUpCapital: "₹50,000",
  email: "info@aquaticnature.in",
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
  { id: "nabcons", name: "NABCONS", fullTitle: "NABARD Consultancy Services", logoBadge: "NAB", category: "Govt / Consultancy" },
  { id: "ncdc", name: "NCDC", fullTitle: "National Cooperative Development Corporation", logoBadge: "NCDC", category: "Cooperative" },
  { id: "ddugky", name: "DDU-GKY", fullTitle: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana", logoBadge: "DDU", category: "Skill Development" },
  { id: "manage", name: "MANAGE", fullTitle: "National Institute of Agricultural Extension Management", logoBadge: "MNG", category: "Agri Extension" },
  { id: "srlm", name: "SRLM", fullTitle: "State Rural Livelihood Mission", logoBadge: "SRLM", category: "Rural Livelihood" },
  { id: "drda", name: "DRDA", fullTitle: "District Rural Development Agency", logoBadge: "DRDA", category: "District Agency" },
  { id: "naac", name: "NAAC", fullTitle: "National Assessment and Accreditation Council", logoBadge: "NAAC", category: "Accreditation" },
  { id: "sfac", name: "SFAC", fullTitle: "Small Farmers' Agribusiness Consortium", logoBadge: "SFAC", category: "Agribusiness" },
  { id: "unido", name: "UNIDO", fullTitle: "United Nations Industrial Development Organization", logoBadge: "UN", category: "Global Body" },
  { id: "ifad", name: "IFAD", fullTitle: "International Fund for Agricultural Development", logoBadge: "IFAD", category: "International Fund" },
  { id: "arf", name: "ARF", fullTitle: "Agriculture Research Foundation", logoBadge: "ARF", category: "Research Body" },
  { id: "livoxa-foundation", name: "LIVOXA Foundation", fullTitle: "Livoxa Foundation for Rural Upliftment", logoBadge: "LFX", category: "NGO / Foundation" },
  { id: "ksss", name: "KSSS", fullTitle: "Kasturba Seva Sansthan Society", logoBadge: "KSSS", category: "Seva Sansthan" }
];
