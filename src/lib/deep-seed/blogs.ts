/**
 * Deep-seed content module: BLOGS & PUBLICATIONS.
 * ----------------------------------------------
 * Provides the default blog category directory and initial editorial articles
 * managed dynamically from `/admin/collections/blogs`.
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export const blogCategories: string[] = [
  "News and Event",
  "What's New",
  "Internal Publications",
  "Research Papers",
];

export interface BlogPostSeed {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  attachmentUrl?: string;
  author: string;
  publishedDate: string;
  readTime: string;
  featured: boolean;
}

export const blogPosts: BlogPostSeed[] = [
  {
    id: "blog-aqua-connect-vol-10",
    slug: "aqua-connect-volume-10-2026-call-for-research-papers",
    title: "AQUA CONNect – Volume 10 (2026): Call for Research Papers",
    category: "News and Event",
    excerpt:
      "Inviting original research papers, field case studies, and technical articles on sustainable aquaculture, bio-inputs, water conservation, and rural development for AQUA CONNect Volume 10 (2026).",
    content:
      "AQUATIC Nature Private Limited invites researchers, academicians, field practitioners, NGOs, and agricultural/fisheries students to contribute original manuscripts and applied field insights to AQUA CONNect – Volume 10 (2026).\n\nFocus Themes:\n• Sustainable Aquaculture & Pond Ecosystem Management\n• Organic Bio-Inputs, Soil Diagnostics & Circular Waste-to-Wealth\n• Watershed Conservation, Community Livelihoods & Women-Led Enterprises\n• Evidence-Based DPR Planning & Rural Impact Assessments\n\nFor submission guidelines and editorial queries, contact our editorial team via projects@aquaticnature.in or support@aquaticnature.in.",
    coverImage: "/images/project_placeholder.svg",
    author: "AQUATIC Nature Editorial Board",
    publishedDate: "2026-12-01",
    readTime: "Call for Papers",
    featured: false,
  },
  {
    id: "blog-eoi-water-bodies-mp",
    slug: "eoi-water-bodies-survey-livelihood-assessment-mp",
    title: "EOI – Water Bodies Survey & Livelihood Assessment (MP)",
    category: "News and Event",
    excerpt:
      "Evaluation and Selection Criteria • December 5, 2026 — Survey, GPS mapping, technical assessment & livelihood potential study across 5 MP districts (Dindori, Mandla, Chhindwara, Sheopur, Shivpuri). Last date: 14.12.2026.",
    content:
      "Published By: AQUATIC Nature Pvt. Ltd. Admin | Evaluation and Selection Criteria | December 5, 2026\n\nAQUATIC Nature Pvt. Ltd. Madhya Pradesh ke 5 districts (Dindori, Mandla, Chhindwara, Sheopur, Shivpuri) mein unused/underutilized water bodies ka survey, GPS mapping, technical assessment aur livelihood potential study karwana chahta hai. Focus Baiga, Bharia aur Sahariya PVTG communities par hai.\n\nEligible Organizations: NGOs, Societies, Trusts, Section 8, Pvt Ltd, FPOs, Cooperatives etc.\n\nScope of Work (Kaam): Water bodies identify karna, condition check karna, fisheries/aquaculture potential dekhna, community assessment, reports banana.\n\nSubmission Details:\n• Fee: ₹1,500 (Non-refundable)\n• Last Date: 14.12.2026\n• Email: projects@aquaticnature.in",
    coverImage: "/images/eoi-water-bodies-mp-2026.jpg",
    author: "AQUATIC Nature Pvt. Ltd. Admin",
    publishedDate: "2026-12-05",
    readTime: "EOI Notice",
    featured: true,
  },
  {
    id: "blog-1",
    slug: "farmer-natural-farming-training-bundelkhand",
    title: "Natural Farming & Bio-Input Training Across Bundelkhand Clusters",
    category: "News and Event",
    excerpt:
      "AQUATIC Nature field specialists conducted hands-on soil health and organic bio-input workshops with FPO leaders and smallholder farmers across central India.",
    content:
      "Across 49+ operational districts, AQUATIC Nature Private Limited continues to bridge scientific advisory and grassroots agricultural practice.\n\nDuring this multi-day field outreach in the Bundelkhand cluster, agronomists and trainers from AQUATIC AgriX and Bio Input teams demonstrated soil microbial testing, organic liquid bio-enhancer application, and low-cost nutrient budgeting for seasonal crops.\n\nParticipating Farmer Producer Organisations (FPOs) received technical manuals, demonstration kits, and ongoing pond-and-crop advisory linkages to reduce chemical input dependency while safeguarding farm profitability.",
    coverImage: "/images/project_placeholder.svg",
    author: "AQUATIC Nature Field Desk",
    publishedDate: "2026-11-18",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: "blog-2",
    slug: "aquaxtract-circular-waste-to-wealth-launch",
    title: "Scaling Circular Aquaculture with AquaXtract Organic Hydrolysates",
    category: "What's New",
    excerpt:
      "How our circular waste-to-wealth bio-processing workflow converts fish market and poultry by-products into nutrient-rich organic fertilizers.",
    content:
      "Circular resource recovery is central to sustainable agribusiness. Through the AquaXtract vertical, AQUATIC Nature converts fish and poultry processing residues into high-efficiency organic liquid bio-fertilizers, fish protein hydrolysates, and balanced feed inputs.\n\nBy closing the nutrient loop between urban processing centres and rural farms, the initiative reduces environmental waste loads while supplying affordable bio-stimulants to registered farmers and SHG collectives.",
    coverImage: "/images/project_placeholder.svg",
    author: "AquaXtract Technical Team",
    publishedDate: "2026-11-04",
    readTime: "5 min read",
    featured: false,
  },
  {
    id: "blog-3",
    slug: "aquacons-annual-impact-monitoring-compendium",
    title: "AQUACONS Annual Compendium: DPR Methodology & Field M&E Standards",
    category: "Internal Publications",
    excerpt:
      "Standardized baseline survey frameworks, socio-economic impact indicators, and Detailed Project Report guidelines for government and CSR partners.",
    content:
      "This internal publication documents AQUACONS' evidence-based project design architecture used across 31+ NGO engagements and state-level development programs.\n\nThe compendium outlines structured beneficiary sampling, participatory rural appraisal (PRA) checklists, Jal Jeevan Mission & SRLM monitoring protocols, and financial sustainability matrices used by our Bhopal headquarters and regional field teams.",
    coverImage: "/images/project_placeholder.svg",
    author: "AQUACONS Advisory Division",
    publishedDate: "2026-10-22",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: "blog-4",
    slug: "water-quality-and-women-led-aquaculture-study",
    title: "Assessment of Water Quality Management & Women-Led Rural Aquaculture",
    category: "Research Papers",
    excerpt:
      "Empirical findings on dissolved oxygen stability, bio-filter adoption, and household income diversification in SHG-managed aquaculture ponds.",
    content:
      "In collaboration with state fisheries extension specialists and SHG federations, our research team evaluated water parameter stabilization and feed conversion efficiency across community-managed ponds.\n\nKey findings indicate that pairing periodic water quality testing with women-led enterprise training and micro-finance linkages increases harvest predictability and strengthens long-term pond stewardship.",
    coverImage: "/images/project_placeholder.svg",
    author: "Dr. Ankit R. Upadhyay & Research Wing",
    publishedDate: "2026-09-30",
    readTime: "8 min read",
    featured: false,
  },
];
