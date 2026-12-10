export interface VerticalServiceItem {
  title: string;
  desc: string;
}

export interface VerticalServiceSection {
  title: string;
  items: VerticalServiceItem[];
}

export interface VerticalSubPage {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  aboutHeading: string;
  aboutBody: string;
  subBrandTitle: string;
  subBrandAbout: string;
  vision: string;
  whyChoose: string[];
  sections: VerticalServiceSection[];
}

export interface VerticalDetail {
  slug: string;
  name: string;
  subtitle: string;
  group: string;
  logo: string;
  eyebrow: string;
  tagline: string;
  aboutHeading: string;
  aboutBody: string;
  vision: string;
  whyChoose: string[];
  highlights: string[];
  sections: VerticalServiceSection[];
  subPages?: VerticalSubPage[];
}

export interface VerticalNavChild {
  name: string;
  subtitle: string;
  href: string;
  slug: string;
  subLinks?: { label: string; href: string }[];
}

export interface VerticalNavGroup {
  id: string;
  label: string;
  description: string;
  items: VerticalNavChild[];
}

export const VERTICAL_NAV_GROUPS: VerticalNavGroup[] = [
  {
    id: "consultancy-and-project",
    label: "Consultancy and Project",
    description: "Strategic, financial, institutional, DPR & CSR advisory",
    items: [
      {
        name: "AQUACONS",
        subtitle: "AQUATIC Nature Consultancy Services",
        href: "/verticals/aquacons",
        slug: "aquacons",
        subLinks: [
          {
            label: "Financial & Institutional Consultancy",
            href: "/verticals/aquacons/financial-and-institutional-consultancy",
          },
          {
            label: "Developmental & Project Consultancy",
            href: "/verticals/aquacons/developmental-and-project-consultancy",
          },
          {
            label: "Agriculture & Rural Development",
            href: "/verticals/aquacons/agriculture-and-rural-development",
          },
          {
            label: "Infrastructure & Livelihood Projects",
            href: "/verticals/aquacons/infrastructure-and-livelihood",
          },
          {
            label: "Government Schemes & CSR Projects",
            href: "/verticals/aquacons/government-schemes-and-csr",
          },
          {
            label: "FPO & CBBO Consultancy",
            href: "/verticals/aquacons/fpo-and-cbbo-consultancy",
          },
        ],
      },
    ],
  },
  {
    id: "fmcg-and-marketing",
    label: "FMCG and Marketing",
    description: "Value-added food products, whole grains & natural nutrition",
    items: [
      {
        name: "Mahima ALF Enterprises",
        subtitle: "Whole Grains & Women-Led Food Processing",
        href: "/verticals/mahima",
        slug: "mahima",
      },
      {
        name: "NARIVA Foods",
        subtitle: "Desi Swad Traditional Namkeen",
        href: "/verticals/nariva",
        slug: "nariva",
      },
      {
        name: "AquaVital",
        subtitle: "Plant-Based Protein & Wellness Nutrition",
        href: "/verticals/aquavital",
        slug: "aquavital",
      },
    ],
  },
  {
    id: "fisheries-and-agri-services",
    label: "Fisheries and Agri Services",
    description: "Waste-to-wealth bio-inputs, aquaculture feed, training & aquatic care",
    items: [
      {
        name: "AquaXtract",
        subtitle: "Waste-to-Wealth Organic Bio-Inputs",
        href: "/verticals/aquaxtract",
        slug: "aquaxtract",
      },
      {
        name: "AquaVex",
        subtitle: "Sustainable Aquaculture & Feed Solutions",
        href: "/verticals/aquavex",
        slug: "aquavex",
      },
      {
        name: "AgriX",
        subtitle: "Skill Training & Farmer Exposure",
        href: "/verticals/agrix",
        slug: "agrix",
      },
      {
        name: "AQUATIC AquaCare",
        subtitle: "Aquarium & Aquatic Ecosystem Services",
        href: "/verticals/aquacare",
        slug: "aquacare",
      },
    ],
  },
  {
    id: "social-services",
    label: "Social Services",
    description: "Youth education, grassroots NGO impact & SHG financial inclusion",
    items: [
      {
        name: "AgriXa Career Academy",
        subtitle: "Academic Support & Competitive Exam Coaching",
        href: "/verticals/agrixa",
        slug: "agrixa",
      },
      {
        name: "LIVOXA Foundation",
        subtitle: "Sustainable Development & Social Impact",
        href: "/verticals/livoxa",
        slug: "livoxa",
      },
      {
        name: "AQUATIC Finance & Development",
        subtitle: "Financial Inclusion & SHG Enterprise Support",
        href: "/verticals/aquatic-finance",
        slug: "aquatic-finance",
      },
    ],
  },
  {
    id: "aquarium-service",
    label: "Aquarium Service",
    description: "Custom tank design, installation, bio-filters & fish healthcare",
    items: [
      {
        name: "AQUATIC AquaCare",
        subtitle: "Complete Aquarium & Aquatic Solutions",
        href: "/verticals/aquacare",
        slug: "aquacare",
      },
    ],
  },
];

const DEFAULT_WHY_CHOOSE = [
  "Multi-disciplinary expertise",
  "Field-tested solutions",
  "Strong Community Presence",
  "Commitment to sustainability and inclusion",
];

export const AQUACONS_SUBPAGES: VerticalSubPage[] = [
  {
    slug: "financial-and-institutional-consultancy",
    title: "Financial and Institutional Consultancy",
    eyebrow: "Strategic Vision | Impact-Driven Execution | Inclusive Development",
    tagline: "We Need to Cooperate with each other",
    aboutHeading: "Financial and Institutional Consultancy",
    aboutBody:
      "At Aquatic Nature Private Limited, we deliver strategic financial and institutional consultancy services that enable organizations, governments, and development partners to thrive in complex economic environments. From public finance reform to investment advisory and financial inclusion strategies, our expertise ensures strong governance, optimized capital flows, and resilient institutions.",
    subBrandTitle: "AQUACONS CONSULTANCY SERVICES",
    subBrandAbout:
      "AQUACONS, a subsidiary of AQUATIC Nature Pvt. Ltd., is a leading consultancy and advisory firm in India, offering specialized services in agriculture, food processing, animal husbandry, climate change, socio-economic research, and infrastructure development. With a strong track record of delivering over 20 successful projects, AQUACONS is backed by a multidisciplinary team of experts. Its consistent financial growth and expert-driven approach reflect its credibility and commitment to sustainable, forward-thinking solutions.",
    vision:
      "To empower organizations with expert guidance and forward-thinking strategies that unlock their full potential and ensure sustainable success.",
    whyChoose: DEFAULT_WHY_CHOOSE,
    sections: [
      {
        title: "Financial Advisory Services",
        items: [
          {
            title: "Investment Planning & Analysis",
            desc: "Evaluating opportunities and risks to guide smart investment decisions.",
          },
          {
            title: "Business Valuation",
            desc: "Accurate enterprise valuation for fundraising, mergers, or ownership transitions.",
          },
          {
            title: "Mergers & Acquisitions (M&A)",
            desc: "Strategy, due diligence, and execution support for seamless deals.",
          },
          {
            title: "Risk Management & Financial Modelling",
            desc: "Designing frameworks and models to mitigate financial uncertainties.",
          },
        ],
      },
      {
        title: "Public Financial Management (PFM)",
        items: [
          {
            title: "Budget Planning & Execution",
            desc: "Supporting evidence-based, inclusive budgeting and fiscal discipline.",
          },
          {
            title: "Revenue Mobilization Strategies",
            desc: "Enhancing tax, non-tax, and innovative revenue generation mechanisms.",
          },
          {
            title: "Financial Auditing & Controls",
            desc: "Building robust control systems and internal audit mechanisms.",
          },
          {
            title: "Fiscal Policy Advisory",
            desc: "Tailored advice for pro-growth, inclusive, and sustainable fiscal policies.",
          },
        ],
      },
      {
        title: "Institutional Development & Reform",
        items: [
          {
            title: "Institutional Capacity Assessment",
            desc: "Diagnosing gaps and strengths across governance, systems, and people.",
          },
          {
            title: "Organizational Restructuring",
            desc: "Streamlining functions, processes, and staffing for performance.",
          },
          {
            title: "Governance Frameworks",
            desc: "Establishing sound structures and accountability mechanisms.",
          },
          {
            title: "Legal & Regulatory Reform Support",
            desc: "Technical support in aligning frameworks with evolving needs and standards.",
          },
        ],
      },
      {
        title: "Banking & Microfinance Consultancy",
        items: [
          {
            title: "Microfinance Strategy & Expansion",
            desc: "Designing scalable, impactful microfinance models.",
          },
          {
            title: "Product Development (Savings, Credit)",
            desc: "Creating tailored financial products for diverse client segments.",
          },
          {
            title: "Digital Finance & Fintech Advisory",
            desc: "Enabling digital transformation and mobile-based service delivery.",
          },
          {
            title: "Credit Risk Assessment",
            desc: "Developing methodologies and systems for smarter lending and portfolio health.",
          },
        ],
      },
      {
        title: "Financial Inclusion & Literacy",
        items: [
          {
            title: "Access to Finance Strategies",
            desc: "Expanding outreach to low-income, rural, and marginalized populations.",
          },
          {
            title: "Financial Education Programs",
            desc: "Designing curricula and campaigns to boost financial capability.",
          },
          {
            title: "Gender-Inclusive Finance Solutions",
            desc: "Promoting financial products and services tailored for women and vulnerable groups.",
          },
        ],
      },
      {
        title: "Corporate Finance & Strategy",
        items: [
          {
            title: "Strategic Business Planning",
            desc: "Crafting data-driven, forward-looking plans for sustainable success.",
          },
          {
            title: "Capital Raising (Debt & Equity)",
            desc: "Facilitating access to capital through optimal funding strategies.",
          },
          {
            title: "Corporate Governance Advisory",
            desc: "Strengthening board processes, transparency, and fiduciary responsibility.",
          },
        ],
      },
      {
        title: "Monitoring, Evaluation & Audit",
        items: [
          {
            title: "Financial Monitoring Systems",
            desc: "Designing and deploying real-time monitoring tools and dashboards.",
          },
          {
            title: "Internal & External Audit",
            desc: "Providing independent assurance on financial integrity and compliance.",
          },
          {
            title: "Compliance Reviews",
            desc: "Ensuring alignment with regulatory, donor, and corporate standards.",
          },
        ],
      },
      {
        title: "Donor & Development Partner Support",
        items: [
          {
            title: "Financial Management for Projects",
            desc: "Systems, staffing, and tools for effective fund utilization.",
          },
          {
            title: "Fund Management & Disbursement",
            desc: "Transparent mechanisms for grant and loan flows.",
          },
          {
            title: "Grant Compliance & Reporting",
            desc: "Ensuring full adherence to donor guidelines and reporting frameworks.",
          },
        ],
      },
    ],
  },
  {
    slug: "developmental-and-project-consultancy",
    title: "Developmental and Project Consultancy",
    eyebrow: "Evidence-Based Planning | DPR Preparation | Turnkey Execution",
    tagline: "From Concept Note to Ground Impact Across 49+ Districts",
    aboutHeading: "Developmental and Project Consultancy",
    aboutBody:
      "AQUACONS supports NGOs, FPOs, SHGs, state departments, and private enterprises through complete project lifecycle consulting—covering baseline research, Detailed Project Reports (DPRs), Standard Operating Procedures (SOPs), and impact evaluations.",
    subBrandTitle: "AQUACONS CONSULTANCY SERVICES",
    subBrandAbout:
      "Having delivered consultancy for 15+ NGOs, 10+ FPOs, and 20+ SHGs, AQUACONS brings deep grassroots understanding combined with rigorous technical documentation.",
    vision:
      "To bridge policy design and field execution with practical, measurable, and community-owned development blueprints.",
    whyChoose: DEFAULT_WHY_CHOOSE,
    sections: [
      {
        title: "Project Design & Documentation",
        items: [
          {
            title: "Detailed Project Reports (DPR)",
            desc: "Bankable and department-ready DPRs across agriculture, fisheries, food processing, and livelihoods.",
          },
          {
            title: "Concept Notes & Proposals",
            desc: "Structured technical and financial proposals aligned with government and CSR funding norms.",
          },
          {
            title: "Standard Operating Procedures (SOPs)",
            desc: "Clear operational manuals for field teams, processing units, and community institutions.",
          },
        ],
      },
      {
        title: "Research, Baseline & Impact Studies",
        items: [
          {
            title: "Baseline & Need Assessment Surveys",
            desc: "Household and cluster-level socio-economic surveys using validated field instruments.",
          },
          {
            title: "Monitoring & Evaluation (M&E)",
            desc: "Mid-term reviews, KPI tracking, and independent third-party impact assessments.",
          },
          {
            title: "Documentation & Policy Briefs",
            desc: "Case studies, outcome reports, and evidence-backed policy recommendations.",
          },
        ],
      },
    ],
  },
  {
    slug: "agriculture-and-rural-development",
    title: "Agriculture and Rural Development Consultancy",
    eyebrow: "Climate-Resilient Farming | Soil Health | Value Chains",
    tagline: "Empowering Farming Communities Through Science & Field Execution",
    aboutHeading: "Agriculture and Rural Development Consultancy",
    aboutBody:
      "We partner with institutions, producer organizations, and rural programmes to design sustainable farming interventions, organic input ecosystems, natural resource management plans, and climate-smart agricultural models.",
    subBrandTitle: "AQUACONS CONSULTANCY SERVICES",
    subBrandAbout:
      "With active ground experience across Bundelkhand and central India, our agronomy and rural development specialists turn field insights into scalable farmer prosperity models.",
    vision:
      "To build resilient rural economies rooted in regenerative agriculture, soil health, and diversified farm incomes.",
    whyChoose: DEFAULT_WHY_CHOOSE,
    sections: [
      {
        title: "Sustainable Agriculture Advisory",
        items: [
          {
            title: "Natural & Organic Farming Transition",
            desc: "Cluster planning, bio-input integration, and farmer handholding for chemical-free yields.",
          },
          {
            title: "Soil Testing & Nutrient Planning",
            desc: "Evidence-based soil health diagnostics and customized crop nutrition schedules.",
          },
          {
            title: "Horticulture & Crop Diversification",
            desc: "High-value cropping models tailored to local agro-climatic zones.",
          },
        ],
      },
      {
        title: "Rural Livelihoods & NRM",
        items: [
          {
            title: "Natural Resource Management (NRM)",
            desc: "Water conservation, watershed planning, and community-managed ecological assets.",
          },
          {
            title: "Farmer Capacity Building",
            desc: "Field demonstrations, exposure visits, and training modules in local languages.",
          },
          {
            title: "Agri Value-Chain Integration",
            desc: "Connecting smallholder produce with aggregation, grading, and processing hubs.",
          },
        ],
      },
    ],
  },
  {
    slug: "infrastructure-and-livelihood",
    title: "Infrastructure and Livelihood Projects",
    eyebrow: "Rural Assets | Processing Hubs | Women-Led Enterprises",
    tagline: "Building Community Infrastructure That Sustains Rural Incomes",
    aboutHeading: "Infrastructure and Livelihood Projects",
    aboutBody:
      "Our infrastructure and livelihood team designs and operationalizes community training centers, women-led food processing units, aquaculture clusters, and rural enterprise hubs from feasibility to commissioning.",
    subBrandTitle: "AQUACONS CONSULTANCY SERVICES",
    subBrandAbout:
      "From establishing women training centers in Airajpur to food processing incubation clusters, AQUACONS delivers practical livelihood infrastructure built for long-term self-reliance.",
    vision:
      "To anchor rural livelihoods in durable community-owned infrastructure and market-ready enterprises.",
    whyChoose: DEFAULT_WHY_CHOOSE,
    sections: [
      {
        title: "Livelihood Infrastructure Planning",
        items: [
          {
            title: "Food Processing & Packaging Units",
            desc: "Plant layout, machinery DPRs, FSSAI compliance, and women SHG enterprise setup.",
          },
          {
            title: "Aquaculture & Hatchery Infrastructure",
            desc: "Pond design, biofloc installations, cold storage, and feed unit planning.",
          },
          {
            title: "Skill & Incubation Centers",
            desc: "Setting up vocational training facilities and micro-enterprise incubation hubs.",
          },
        ],
      },
      {
        title: "Enterprise & Market Linkages",
        items: [
          {
            title: "SHG Micro-Enterprise Incubation",
            desc: "End-to-end business mentoring, branding, and working capital readiness.",
          },
          {
            title: "Forward & Backward Market Linkages",
            desc: "Connecting rural producers directly to institutional and retail buyers.",
          },
        ],
      },
    ],
  },
  {
    slug: "government-schemes-and-csr",
    title: "Government Schemes and CSR Projects",
    eyebrow: "Public-Private Partnerships | CSR Execution | Scheme Alignment",
    tagline: "Measurable Social Impact Aligned With National Missions",
    aboutHeading: "Government Schemes and CSR Projects",
    aboutBody:
      "We assist central/state government missions and corporate CSR foundations with turnkey project implementation, Jal Jeevan Mission & Fisheries impact assessments, skill programmes, and compliance reporting.",
    subBrandTitle: "AQUACONS CONSULTANCY SERVICES",
    subBrandAbout:
      "Trusted across Jal Jeevan Mission, Fisheries Department livelihood evaluations, and multi-district CSR engagements, AQUACONS ensures transparent execution and auditable outcomes.",
    vision:
      "To maximize the community reach and accountability of every public and CSR development rupee.",
    whyChoose: DEFAULT_WHY_CHOOSE,
    sections: [
      {
        title: "Government Scheme Advisory & M&E",
        items: [
          {
            title: "Jal Jeevan Mission Impact Studies",
            desc: "Evaluating rural water service delivery, sustainability, and community governance.",
          },
          {
            title: "Fisheries & Livelihood Assessments",
            desc: "Outcome evaluation of state fisheries initiatives and women livelihood programmes.",
          },
          {
            title: "Scheme Convergence Planning",
            desc: "Aligning district projects with PMMSY, SRLM, DDU-GKY, and NABARD frameworks.",
          },
        ],
      },
      {
        title: "CSR Implementation & Reporting",
        items: [
          {
            title: "CSR Project Design & Execution",
            desc: "End-to-end field delivery across agriculture, water, nutrition, and women empowerment.",
          },
          {
            title: "Social Audit & Impact Reporting",
            desc: "Transparent KPI dashboards, beneficiary documentation, and statutory CSR reports.",
          },
        ],
      },
    ],
  },
  {
    slug: "fpo-and-cbbo-consultancy",
    title: "FPO & CBBO Consultancy",
    eyebrow: "Collective Agribusiness | Governance | Institutional Sustainability",
    tagline: "Building Financially Viable Farmer Producer Organizations",
    aboutHeading: "FPO & CBBO Consultancy",
    aboutBody:
      "AQUACONS works closely with Cluster-Based Business Organizations (CBBOs) and Farmer Producer Organizations (FPOs) to strengthen board governance, statutory compliance, business plans, input distribution, and market access.",
    subBrandTitle: "AQUACONS CONSULTANCY SERVICES",
    subBrandAbout:
      "Having engaged 29+ FPOs across central India, we understand the real operational hurdles faced by farmer collectives and deliver hands-on institutional strengthening.",
    vision:
      "To transform farmer collectives into profitable, self-governing, and creditworthy rural agribusinesses.",
    whyChoose: DEFAULT_WHY_CHOOSE,
    sections: [
      {
        title: "FPO Institutional Strengthening",
        items: [
          {
            title: "Registration & Statutory Compliance",
            desc: "Incorporation, ROC filings, licensing, and Board of Directors capacity building.",
          },
          {
            title: "5-Year Business & Equity Planning",
            desc: "Viability roadmaps, equity grant proposals, and credit guarantee linkages.",
          },
          {
            title: "Input & Output Aggregation Models",
            desc: "Bulk bio-input procurement and collective commodity marketing systems.",
          },
        ],
      },
      {
        title: "CBBO Support Services",
        items: [
          {
            title: "Baseline & Diagnostic Studies",
            desc: "District potential mapping and farmer mobilization strategy.",
          },
          {
            title: "MIS & Performance Handholding",
            desc: "Bookkeeping systems, CEO/accountant mentoring, and monthly progress tracking.",
          },
        ],
      },
    ],
  },
];

export const VERTICAL_DETAILS: Record<string, VerticalDetail> = {
  aquacons: {
    slug: "aquacons",
    name: "AQUACONS",
    subtitle: "AQUATIC Nature Consultancy Services",
    group: "Consultancy and Project",
    logo: "/Our Domains  (Sub – Branches)/Picture208-removebg-preview.png",
    eyebrow: "Strategic Vision | Impact-Driven Execution | Inclusive Development",
    tagline: "Policy, Project, Financial & Institutional Consultancy Across 49+ Districts",
    aboutHeading: "About AQUACONS Consultancy Services",
    aboutBody:
      "AQUACONS, a subsidiary of AQUATIC Nature Pvt. Ltd., is a leading consultancy and advisory firm in India offering specialized services in financial & institutional advisory, agriculture, aquaculture, food processing, climate change, socio-economic research, and rural infrastructure development. With 20+ successful projects delivered for NGOs, FPOs, SHGs, and government departments, AQUACONS combines multidisciplinary expertise with field-tested execution.",
    vision:
      "To empower organizations with expert guidance and forward-thinking strategies that unlock their full potential and ensure sustainable success.",
    whyChoose: DEFAULT_WHY_CHOOSE,
    highlights: ["15+ NGOs & 10+ FPOs", "20+ SHGs Supported", "DPRs & SOPs", "23+ M&E Studies"],
    sections: AQUACONS_SUBPAGES[0].sections,
    subPages: AQUACONS_SUBPAGES,
  },
  mahima: {
    slug: "mahima",
    name: "Mahima ALF Enterprises",
    subtitle: "Whole Grains, Spices & Women-Led Food Processing",
    group: "FMCG and Marketing",
    logo: "/Our Domains  (Sub – Branches)/Picture215-removebg-preview.png",
    eyebrow: "Nutrition • Value Addition • Women-Led Manufacturing",
    tagline: "“स्वाद भी, स्वास्थ्य भी” — Crafting Pure Whole-Grain & Value-Added Foods",
    aboutHeading: "About Mahima ALF Enterprises",
    aboutBody:
      "Mahima ALF Enterprises is AQUATIC Nature's women-led food processing and FMCG enterprise. We convert locally sourced farm grains, millets, and spices into hygienic, nutrient-dense everyday food products—including Multigrain Atta, Daliya, Sattu, Sugar-Shield Atta, Methi Laddu, and traditional spices—while creating sustainable rural women employment.",
    vision:
      "To deliver pure, nutritious, farm-fresh foods to households while building dignified income and ownership for rural women entrepreneurs.",
    whyChoose: [
      "100% Natural & Hygienically Processed",
      "Women-Led Manufacturing Units",
      "Direct Sourcing From Smallholder Farmers",
      "FSSAI Compliant Quality Standards",
    ],
    highlights: ["7+ Nutritional Products", "Women-Led SHG Units", "Whole Grain & Millets", "Zero Preservatives"],
    sections: [
      {
        title: "Product Verticals & Value Addition",
        items: [
          {
            title: "Multigrain & Specialty Flours",
            desc: "Stone-milled Multigrain Atta, Sugar-Shield Atta, and protein-rich Daliya crafted from clean local grains.",
          },
          {
            title: "Traditional Wellness Foods",
            desc: "Roasted Sattu, Methi Laddu, and digestive whole-food formulations rooted in Indian nutrition.",
          },
          {
            title: "Pure Spices & Condiments",
            desc: "Cleaned, hygienically ground traditional spices with natural aroma and zero artificial colours.",
          },
          {
            title: "Institutional & FPO Bulk Supply",
            desc: "Consistent quality wholesale grain and food supply for institutions, retail stores, and partners.",
          },
        ],
      },
    ],
  },
  nariva: {
    slug: "nariva",
    name: "NARIVA Foods",
    subtitle: "Desi Swad Traditional Namkeen",
    group: "FMCG and Marketing",
    logo: "/Our Domains  (Sub – Branches)/Picture218-removebg-preview.png",
    eyebrow: "12 Swad, 1 Vishwas • Pure • Handcrafted by Rural Women",
    tagline: "“Har Bite, Swad Anokha!” — Authentic Traditional Namkeen With Zero Preservatives",
    aboutHeading: "About NARIVA Foods",
    aboutBody:
      "NARIVA Foods is AQUATIC Nature's traditional FMCG namkeen division celebrating authentic Indian flavours handcrafted by trained rural women collectives. Prepared using 100% natural ingredients with zero artificial colours or preservatives, our 12-variety portfolio brings hygienic, homemade crunch to retail shelves.",
    vision:
      "To make rural women-crafted traditional Indian snacks a trusted household choice across regional and national markets.",
    whyChoose: [
      "100% Natural Ingredients & Cold-Pressed Quality",
      "No Artificial Colours or Preservatives",
      "Handcrafted by Empowered Rural Women",
      "Hygienic Packaging & FSSAI Certified",
    ],
    highlights: ["12 Namkeen Varieties", "Ratlami & Bhopali Sev", "Falari & Methi Sev", "Women Enterprise"],
    sections: [
      {
        title: "Signature Snack Range & Distribution",
        items: [
          {
            title: "Regional Sev & Mixtures",
            desc: "Ratlami Sev, Long Sev, Bhopali Special, and Khatta Meetha prepared with balanced traditional spices.",
          },
          {
            title: "Fasting & Specialty Snacks",
            desc: "Crispy Falari Chivda, Methi Sev, and Hing-Jeera blends made for everyday and festive snacking.",
          },
          {
            title: "Retail & Distributorship Network",
            desc: "Flexible pack sizes and partner margins for regional distributors, kirana networks, and event catering.",
          },
        ],
      },
    ],
  },
  aquavital: {
    slug: "aquavital",
    name: "AquaVital",
    subtitle: "Plant-Based Protein & Natural Wellness Nutrition",
    group: "FMCG and Marketing",
    logo: "/Our Domains  (Sub – Branches)/Picture216.png",
    eyebrow: "Clean Nutrition • Plant Protein • Daily Wellness",
    tagline: "Natural, High-Protein Plant-Based Nutrition for Everyday Health",
    aboutHeading: "About AquaVital",
    aboutBody:
      "AquaVital is AQUATIC Nature's health and functional nutrition vertical focused on clean, plant-based protein blends and natural wellness supplements. Designed to address daily nutritional gaps using sustainably sourced botanical ingredients, AquaVital bridges rural agricultural produce with modern health-conscious consumers.",
    vision:
      "To make clean, bioavailable plant-based nutrition accessible and trusted for families across India.",
    whyChoose: [
      "Clean Plant-Based Protein Formulations",
      "Sustainably Sourced Agri Ingredients",
      "No Synthetic Fillers or Harsh Additives",
      "Research-Backed Nutritional Profiles",
    ],
    highlights: ["Plant-Based Protein", "Natural Supplements", "Nutritional Wellness", "Clean Label"],
    sections: [
      {
        title: "Nutrition & Wellness Focus Areas",
        items: [
          {
            title: "Plant-Based Protein Blends",
            desc: "Balanced amino-acid protein formulations derived from legumes, grains, and natural superfoods.",
          },
          {
            title: "Daily Functional Supplements",
            desc: "Micronutrient and vitality mixes supporting immunity, energy, and active lifestyles.",
          },
          {
            title: "Farm-to-Nutrition Traceability",
            desc: "Direct raw-material sourcing from partner FPOs and natural farming clusters.",
          },
        ],
      },
    ],
  },
  aquaxtract: {
    slug: "aquaxtract",
    name: "AquaXtract",
    subtitle: "Integrated Waste-to-Wealth & Bio-Input Ecosystem",
    group: "Fisheries and Agri Services",
    logo: "/Our Domains  (Sub – Branches)/Picture209-removebg-preview.png",
    eyebrow: "Circular Economy • Waste-to-Wealth • Organic Bio-Inputs",
    tagline: "Transforming Fish & Organic Waste Into High-Potency Bio-Fertilizers & Feed",
    aboutHeading: "About AquaXtract",
    aboutBody:
      "AquaXtract pioneers circular economy bio-refinery solutions by converting fish market and poultry processing waste into nutrient-rich organic liquid fertilizers, fish protein hydrolysates, bone meal, and bio-stimulants. Combined with our AQUATIC Nature Bio Input division, we help farmers restore soil microbial health and reduce chemical dependency.",
    vision:
      "To close the nutrient loop between fisheries, poultry, and agriculture through zero-waste biological innovation.",
    whyChoose: [
      "14+ Waste-to-Wealth Bio-Products Developed",
      "100% Organic Amino Acid & Nitrogen Hydrolysates",
      "Restores Soil Microbial Diversity & Crop Resilience",
      "Zero Toxic Residue & Eco-Certified Processing",
    ],
    highlights: ["Organic Liquid Fertilizer", "Fish Hydrolysate", "Fish & Bone Meal", "Soil Bio-Stimulants"],
    sections: [
      {
        title: "Circular Bio-Refinery & Agri-Input Solutions",
        items: [
          {
            title: "Fish Protein Hydrolysate & Liquid Fertilizers",
            desc: "Bio-available amino acids and organic nitrogen boosters for rapid vegetative and root growth.",
          },
          {
            title: "Fish Meal & Bone Meal Nutrition",
            desc: "High-protein feed ingredients and slow-release phosphorus/calcium soil amendments.",
          },
          {
            title: "Bio-Input Soil Care (Bundelkhand Focus)",
            desc: "Sea Power, Amino Grow, and microbial soil conditioners paired with farmer soil-testing advisory.",
          },
        ],
      },
    ],
  },
  aquavex: {
    slug: "aquavex",
    name: "AquaVex",
    subtitle: "Sustainable Aquaculture & Feed Solutions",
    group: "Fisheries and Agri Services",
    logo: "/Our Domains  (Sub – Branches)/Picture219-removebg-preview.png",
    eyebrow: "Aquaculture Innovation • Quality Seed • High-Yield Ponds",
    tagline: "Scientifically Backed Fish Feed, Seed Quality & Pond Management Advisory",
    aboutHeading: "About AquaVex",
    aboutBody:
      "AquaVex empowers fish farmers and commercial aquaculture units with balanced nutrition fish feed, verified fingerling/seed quality, water-parameter monitoring, and technical pond advisory—helping rural aquapreneurs maximize survival rates, FCR efficiency, and sustainable yields.",
    vision:
      "To elevate Indian freshwater aquaculture through reliable feed, quality seed, and science-led pond management.",
    whyChoose: [
      "Balanced Protein-Rich Aquaculture Feed",
      "Verified Healthy Fish Seed Sourcing",
      "On-Site Pond Water Quality & Disease Advisory",
      "Higher Survival & Profitable FCR Ratios",
    ],
    highlights: ["Fish Feed Production", "Quality Seed Distribution", "Pond Advisory", "Yield Optimization"],
    sections: [
      {
        title: "Aquaculture Production & Advisory Services",
        items: [
          {
            title: "Nutritionally Balanced Fish Feed",
            desc: "Floating and sinking feed formulations tailored for carp, pangasius, tilapia, and high-density culture.",
          },
          {
            title: "Hatchery & Seed Quality Assurance",
            desc: "Connecting fish farmers with disease-screened, genetically vigorous fingerlings.",
          },
          {
            title: "Technical Pond & Biofloc Advisory",
            desc: "Dissolved oxygen, ammonia/nitrite testing, stocking density planning, and harvest scheduling.",
          },
        ],
      },
    ],
  },
  agrix: {
    slug: "agrix",
    name: "AgriX",
    subtitle: "Skill Training, Student Internships & Farmer Exposure",
    group: "Fisheries and Agri Services",
    logo: "/Our Domains  (Sub – Branches)/Picture212-removebg-preview.png",
    eyebrow: "Learn • Skill • Grow • Practical Field Exposure",
    tagline: "Bridging Classroom Knowledge & Ground Reality for Students & Farmers",
    aboutHeading: "About AQUATIC AgriX",
    aboutBody:
      "AQUATIC AgriX is our dedicated capacity-building, student internship, and farmer training unit. Having trained 570+ students through certified internship modules and reached 2,000+ farmers via natural farming demonstrations and kisan seminars, AgriX builds skilled human capital for modern agriculture and fisheries.",
    vision:
      "To cultivate industry-ready agri-fisheries professionals and confident, climate-smart farmers across rural India.",
    whyChoose: [
      "570+ Students Trained With Certified Internships",
      "2,000+ Farmers Reached Through Field Workshops",
      "Hands-On Exposure Across Live Verticals",
      "Standardized Skill Validation & Mentorship",
    ],
    highlights: ["Student Internships", "Farmer Workshops", "Natural Farming Demos", "Skill Certification"],
    sections: [
      {
        title: "Training, Internship & Extension Programs",
        items: [
          {
            title: "Certified Student Internship Program",
            desc: "Structured 4-to-12 week practical exposure for B.Sc. Agri, B.F.Sc., and rural management students.",
          },
          {
            title: "Farmer Capacity-Building Workshops",
            desc: "On-field demonstrations covering bio-inputs, soil testing, natural farming, and pond fisheries.",
          },
          {
            title: "Kisan Seminars & Exposure Visits",
            desc: "Peer-learning field visits to demonstration plots, bio-input units, and women processing hubs.",
          },
        ],
      },
    ],
  },
  aquacare: {
    slug: "aquacare",
    name: "AQUATIC AquaCare",
    subtitle: "Complete Aquarium & Aquatic Ecosystem Solutions",
    group: "Aquarium Service",
    logo: "/Our Domains  (Sub – Branches)/Picture210-removebg-preview (1).png",
    eyebrow: "950+ Installations • Design • Maintenance • Aquatic Health",
    tagline: "Complete Aquarium Design, Manufacturing, Maintenance & Fish Care",
    aboutHeading: "About AQUATIC AquaCare",
    aboutBody:
      "AQUATIC AquaCare delivers end-to-end ornamental and commercial aquatic solutions. With 1,985+ aquariums delivered and 950+ service engagements across homes, corporate offices, hotels, and institutions, we specialize in custom glass/acrylic tank engineering, biological filtration, aquatic medicines, and annual maintenance contracts.",
    vision:
      "To bring thriving, stress-free, crystal-clear aquatic ecosystems into homes, institutions, and commercial spaces.",
    whyChoose: [
      "1,985+ Aquariums & Systems Delivered",
      "Custom Glass & Acrylic Tank Engineering",
      "Specialized Fish Medicines & Water Conditioners",
      "Reliable Annual Maintenance Contracts (AMC)",
    ],
    highlights: ["Custom Tank Design", "Bio-Filter Systems", "Fish Health Care", "Maintenance Contracts"],
    sections: [
      {
        title: "Aquarium & Aquatic Care Offerings",
        items: [
          {
            title: "Custom Aquarium Design & Installation",
            desc: "Bespoke planted, marine, and ornamental aquariums engineered for homes, offices, and institutions.",
          },
          {
            title: "Filtration, Pumps & Bio-Media Hardware",
            desc: "High-efficiency biological and mechanical filtration systems for crystal-clear water quality.",
          },
          {
            title: "Fish Medicines & Stress Healers",
            desc: "Targeted aquatic health remedies, water conditioners, and ornamental fish nutrition.",
          },
          {
            title: "Commercial & Residential Maintenance (AMC)",
            desc: "Scheduled cleaning, water testing, aquascaping upkeep, and emergency aquatic care.",
          },
        ],
      },
    ],
  },
  agrixa: {
    slug: "agrixa",
    name: "AgriXa Career Academy",
    subtitle: "Academic Support & Competitive Exam Coaching",
    group: "Social Services",
    logo: "/Our Domains  (Sub – Branches)/Picture213-removebg-preview.png",
    eyebrow: "Education • Career Mentorship • Competitive Excellence",
    tagline: "Empowering Agriculture & Fisheries Students for Competitive & Academic Success",
    aboutHeading: "About AgriXa Career Academy",
    aboutBody:
      "AgriXa Career Academy provides structured academic coaching, subject-matter mentorship, and competitive exam preparation specifically tailored for Agriculture, Horticulture, and Fisheries students. Our mission is to guide youth from semi-urban and rural backgrounds toward government agri-officer roles, higher research, and entrepreneurship.",
    vision:
      "To unlock top academic and career opportunities for aspiring agriculture and fisheries youth across India.",
    whyChoose: [
      "Specialized Agri & Fisheries Subject Faculty",
      "Structured Test Series & Concept Clarity",
      "One-on-One Career & Interview Mentorship",
      "Accessible Coaching for Rural & Semi-Urban Youth",
    ],
    highlights: ["Competitive Exam Prep", "Academic Guidance", "Career Mentorship", "Student Batches"],
    sections: [
      {
        title: "Academic & Career Coaching Tracks",
        items: [
          {
            title: "Agri & Fisheries Competitive Exam Coaching",
            desc: "Targeted preparation for IBPS AFO, state agriculture/fisheries officer exams, and ICAR entrance tests.",
          },
          {
            title: "Undergraduate Academic Support",
            desc: "Core subject classes, practical assignment support, and semester foundation modules.",
          },
          {
            title: "Career & Entrepreneurship Mentorship",
            desc: "Guidance on higher studies, agri-startup schemes, and placement readiness.",
          },
        ],
      },
    ],
  },
  livoxa: {
    slug: "livoxa",
    name: "LIVOXA Foundation",
    subtitle: "Sustainable Development & Social Impact",
    group: "Social Services",
    logo: "/Our Domains  (Sub – Branches)/Picture217-removebg-preview.png",
    eyebrow: "Community Upliftment • Climate Resilience • Inclusive Growth",
    tagline: "Grassroots Social Impact, Environmental Conservation & Rural Empowerment",
    aboutHeading: "About LIVOXA Foundation",
    aboutBody:
      "LIVOXA Foundation is the social impact and non-profit arm associated with the AQUATIC Nature ecosystem, dedicated to grassroots community upliftment, environmental conservation, climate resilience, and women and youth empowerment across underserved rural blocks.",
    vision:
      "To build self-reliant, climate-resilient rural communities where ecological stewardship and social equity thrive together.",
    whyChoose: [
      "Deep Grassroots Community Trust",
      "Women & Youth Centric Livelihood Interventions",
      "Water, Soil & Biodiversity Conservation Focus",
      "Transparent Impact Measurement & Reporting",
    ],
    highlights: ["Community Upliftment", "Climate Resilience", "Resource Conservation", "Inclusive Growth"],
    sections: [
      {
        title: "Social Impact & Conservation Programs",
        items: [
          {
            title: "Rural Livelihood & Women Empowerment",
            desc: "Vocational training, SHG mobilization, and community enterprise support for rural women.",
          },
          {
            title: "Environmental & Water Conservation",
            desc: "Tree plantation drives, pond rejuvenation, and climate-adaptation awareness campaigns.",
          },
          {
            title: "Education & Youth Outreach",
            desc: "Rural literacy, financial awareness, and sustainable agriculture education for young farmers.",
          },
        ],
      },
    ],
  },
  "aquatic-finance": {
    slug: "aquatic-finance",
    name: "AQUATIC Finance & Development",
    subtitle: "Financial Inclusion & SHG Enterprise Empowerment",
    group: "Social Services",
    logo: "/Our Domains  (Sub – Branches)/Picture214.jpg",
    eyebrow: "Financial Inclusion • SHG Empowerment • Rural Enterprise Credit",
    tagline: "Enabling Credit Access, Micro-Enterprise Growth & Financial Independence",
    aboutHeading: "About AQUATIC Finance & Development",
    aboutBody:
      "AQUATIC Finance & Development Pvt. Ltd. bridges the rural credit and enterprise gap by facilitating micro-finance linkages, institutional credit readiness, and livelihood capital support for Self Help Groups (SHGs), women entrepreneurs, FPOs, and rural micro-enterprises.",
    vision:
      "To ensure every capable rural entrepreneur and women collective has fair, transparent access to growth capital.",
    whyChoose: [
      "Tailored Support for Women SHGs & Rural Entrepreneurs",
      "Transparent Credit Linkage & Financial Literacy",
      "Integrated With Livelihood & Market Value Chains",
      "Strong Field-Level Follow-Up & Mentoring",
    ],
    highlights: ["Micro-Finance Linkages", "SHG Group Support", "Women Entrepreneurship", "Rural Enterprise Growth"],
    sections: [
      {
        title: "Financial Inclusion & Livelihood Support",
        items: [
          {
            title: "SHG Credit Linkage & Readiness",
            desc: "Supporting women SHGs with bookkeeping, bank grading, and working capital mobilization.",
          },
          {
            title: "Micro-Enterprise Financing Advisory",
            desc: "Structuring viable unit-economics and scheme-linked funding for food, agri, and fish enterprises.",
          },
          {
            title: "Rural Financial Literacy Drives",
            desc: "Community workshops on savings, responsible borrowing, digital payments, and insurance.",
          },
        ],
      },
    ],
  },
};

export function getVerticalDetail(slug: string): VerticalDetail | undefined {
  return VERTICAL_DETAILS[slug];
}

export function getAquaconsSubPage(subslug: string): VerticalSubPage | undefined {
  return AQUACONS_SUBPAGES.find((p) => p.slug === subslug);
}
