export interface JobPosition {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements?: string[];
  responsibilities?: string[];
}

export const openPositions: JobPosition[] = [
  {
    id: 1,
    title: "Aquaculture Specialist",
    department: "Operations",
    location: "Ranchi, Jharkhand",
    type: "Full-Time",
    description: "Looking for an experienced specialist to oversee sustainable fish farming practices and water quality management.",
    requirements: [
      "Degree in Fisheries Science, Aquaculture, or related field.",
      "3+ years of experience in commercial fish farming.",
      "Strong understanding of water quality parameters and bio-security protocols.",
      "Ability to train and manage field staff."
    ],
    responsibilities: [
      "Design and implement efficient aquaculture systems.",
      "Monitor fish health and disease management.",
      "Optimize feed formulations for maximum yield.",
      "Ensure compliance with environmental regulations."
    ]
  },
  {
    id: 2,
    title: "Rural Outreach Coordinator",
    department: "Community",
    location: "Gumla, Jharkhand",
    type: "Full-Time",
    description: "Engage with local communities, organize training programs, and facilitate our rural empowerment initiatives.",
    requirements: [
      "Bachelor's degree in Social Work, Rural Development, or related field.",
      "Excellent communication and interpersonal skills in local languages.",
      "Experience in community mobilization and grassroots project execution.",
      "Willingness to travel extensively within rural districts."
    ],
    responsibilities: [
      "Organize and conduct skill-development workshops for farmers.",
      "Act as a liaison between the company and rural communities.",
      "Monitor the impact of social initiatives and collect baseline data.",
      "Promote sustainable livelihood programs."
    ]
  },
  {
    id: 3,
    title: "Sales Exec - Seafood",
    department: "Sales",
    location: "Kolkata, West Bengal",
    type: "Full-Time",
    description: "Drive sales and expand our network of retailers and distributors for premium frozen seafood products.",
    requirements: [
      "Proven track record in B2B/FMCG sales, preferably in the food/seafood industry.",
      "Strong negotiation and networking abilities.",
      "Target-oriented mindset with excellent presentation skills.",
      "Familiarity with the Kolkata and broader West Bengal market."
    ],
    responsibilities: [
      "Identify and onboard new retail and wholesale partners.",
      "Manage client relationships and ensure high customer satisfaction.",
      "Achieve monthly sales targets and expand market share.",
      "Gather market intelligence and report on competitor activities."
    ]
  },
  {
    id: 4,
    title: "Supply Chain Manager",
    department: "Logistics",
    location: "Ranchi, Jharkhand",
    type: "Full-Time",
    description: "Optimize our cold chain logistics and ensure timely delivery of products from farms to markets.",
    requirements: [
      "Master's degree in Supply Chain Management or equivalent experience.",
      "Expertise in cold chain logistics and temperature-sensitive transport.",
      "Strong analytical and problem-solving skills.",
      "Proficiency with supply chain management software."
    ],
    responsibilities: [
      "Plan and oversee end-to-end logistics operations.",
      "Manage vendor contracts and transportation fleets.",
      "Optimize routes for cost-efficiency and timely delivery.",
      "Maintain strict quality control during transit and warehousing."
    ]
  },
];
