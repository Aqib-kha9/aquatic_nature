export interface ImpactMetric {
  id: string;
  count: string;
  label: string;
  category: string;
  description?: string;
  iconName?: string;
}

export const FY_IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "ngos-supported",
    count: "31+",
    label: "NGOs Supported",
    category: "Consultancy & Capacity Building",
    description: "Supported through project consultancy, DPRs, SOPs & impact assessment services."
  },
  {
    id: "fpos-engaged",
    count: "29+",
    label: "FPOs Engaged",
    category: "Farmer Support",
    description: "Engaged for capacity building, market linkages, and input distribution."
  },
  {
    id: "projects-completed",
    count: "23+",
    label: "Projects Completed",
    category: "Impact Assessment & Research",
    description: "Impact assessment, baseline survey, and monitoring & evaluation projects completed."
  },
  {
    id: "farmers-registered",
    count: "2,896+",
    label: "Farmers",
    category: "Grassroots Reach",
    description: "Registered under sustainable farming, bio-input, and livelihood programs."
  },
  {
    id: "students-trained",
    count: "813+",
    label: "Students Trained",
    category: "Skill Development",
    description: "Agri & Fisheries students trained in vocational and practical exposure modules."
  },
  {
    id: "aquariums-delivered",
    count: "1,985+",
    label: "Aquariums Delivered",
    category: "Aquaculture Solutions",
    description: "Custom aquarium designing, setup, installation, and maintenance delivered."
  },
  {
    id: "food-products",
    count: "23+",
    label: "Food Products Developed",
    category: "FMCG Manufacturing",
    description: "Developed and manufactured across Nariva Namkeen & Mahima ALF product lines."
  },
  {
    id: "agri-inputs",
    count: "12+",
    label: "Agriculture Inputs Developed",
    category: "Organic Farming",
    description: "Bio-fertilizers, growth promoters, and plant health products developed."
  },
  {
    id: "waste-management",
    count: "14+",
    label: "Waste Mgmt Products",
    category: "Circular Economy",
    description: "Manufactured from fish and poultry market waste-to-wealth conversion."
  },
  {
    id: "incubation-centres",
    count: "2+",
    label: "Incubation Centres",
    category: "R&D & Innovation",
    description: "Active incubation centres in Khajuraho and Kathi (Chhatarpur)."
  },
  {
    id: "verticals",
    count: "11",
    label: "Verticals",
    category: "Business Portfolio",
    description: "Active business verticals & subsidiary brands under AQUATIC Nature."
  }
];
