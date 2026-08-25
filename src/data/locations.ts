export interface OfficeLocation {
  type: "Registered Office" | "Regional Office" | "Corporate Office" | "Incubation Center" | "Branch Office" | "Academy";
  name: string;
  address: string;
  city: string;
  state: string;
  pincode?: string;
  phone?: string;
  email?: string;
}

export interface StateCluster {
  state: string;
  code: string;
  focusArea: string;
  districts: string[];
}

export const OFFICES: OfficeLocation[] = [
  {
    type: "Registered Office",
    name: "AQUATIC Nature Pvt. Ltd. Registered Office",
    address: "Om Nagar Colony Near MPEB, Bada Malehra",
    city: "Chhatarpur",
    state: "Madhya Pradesh",
    pincode: "471311"
  },
  {
    type: "Regional Office",
    name: "AQUATIC Nature Regional Office",
    address: "Shahpura Near Bansal Hospital , Bhopal 462016",
    city: "Bhopal",
    state: "Madhya Pradesh",
    pincode: "462016",
    phone: "+91 755-4322241",
    email: "info@aquaticnature.in / New Mail Id"
  },
  {
    type: "Corporate Office",
    name: "AQUATIC Nature Corporate Office",
    address: "Gali No. 14, Rajendra Nagar",
    city: "Satna",
    state: "Madhya Pradesh"
  },
  {
    type: "Incubation Center",
    name: "Aquatic Incubation & Research Center - Khajuraho",
    address: "Tourism & Bio Incubator Zone",
    city: "Khajuraho, Chhatarpur",
    state: "Madhya Pradesh"
  },
  {
    type: "Incubation Center",
    name: "Aquatic Incubation Center - Kathi",
    address: "Kathi Rural Incubator Facility",
    city: "Chhatarpur",
    state: "Madhya Pradesh"
  },
  {
    type: "Academy",
    name: "AgriXa Career Academy (Sponsored by LIVOXA Foundation)",
    address: "Maharana Pratap Nagar, Zone – 1",
    city: "Bhopal",
    state: "Madhya Pradesh"
  },
  {
    type: "Branch Office",
    name: "Lucknow Branch Office",
    address: "State Capital Regional Hub",
    city: "Lucknow",
    state: "Uttar Pradesh"
  },
  {
    type: "Branch Office",
    name: "Sonbhadra Branch Office",
    address: "Bundelkhand / Purvanchal Hub",
    city: "Sonbhadra",
    state: "Uttar Pradesh"
  },
  {
    type: "Branch Office",
    name: "Patna Branch Office",
    address: "Bihar State Operations Hub",
    city: "Patna",
    state: "Bihar"
  },
  {
    type: "Branch Office",
    name: "Raipur Branch Office",
    address: "Chhattisgarh Regional Hub",
    city: "Raipur",
    state: "Chhattisgarh"
  },
  {
    type: "Branch Office",
    name: "Ranchi Branch Office",
    address: "Jharkhand Regional Hub",
    city: "Ranchi",
    state: "Jharkhand"
  },
  {
    type: "Branch Office",
    name: "Delhi Branch Office",
    address: "National Capital Region Hub",
    city: "New Delhi",
    state: "Delhi"
  },
  {
    type: "Branch Office",
    name: "Satna Branch Office",
    address: "Vindhya Region Hub",
    city: "Satna",
    state: "Madhya Pradesh"
  }
];

export const OPERATIONAL_CLUSTERS: StateCluster[] = [
  {
    state: "Madhya Pradesh",
    code: "MP",
    focusArea: "Agriculture, Fisheries, Nutrition, R&D Training, Student Internship Programs",
    districts: [
      "Chhatarpur", "Satna", "Bhopal", "Raisen", "Narmadapuram",
      "Katni", "Rewa", "Umariya", "Dindori", "Panna",
      "Alirajpur", "Dewas", "Jabalpur", "Khandwa", "Chitrakoot", "Indore"
    ]
  },
  {
    state: "Uttar Pradesh",
    code: "UP",
    focusArea: "Agri Infrastructure, Dairy & Livestock, Farmers Capacity Building, Water Conservation Work in Bundelkhand Areas",
    districts: [
      "Chitrakoot", "Banda", "Mahoba", "Jhansi", "Lalitpur"
    ]
  },
  {
    state: "Chhattisgarh",
    code: "CG",
    focusArea: "Fish Farm Development, Organic Farming, Tribal Family Training & Livelihood Activity Support",
    districts: [
      "Raipur", "Durg", "Bastar", "Bilaspur"
    ]
  },
  {
    state: "Rajasthan",
    code: "RJ",
    focusArea: "Dryland Agriculture, Horticulture, Watershed Development, Farmer Training & Extension Services",
    districts: [
      "Jaipur", "Udaipur", "Kota", "Bhilwara", "Ajmer", "Jodhpur", "Alwar", "Sikar"
    ]
  },
  {
    state: "Maharashtra",
    code: "MH",
    focusArea: "Dairy & Livestock Development, Agri Business, Irrigation & Water Management, Farmer Producer Organization (FPO) Support",
    districts: [
      "Pune", "Nashik", "Aurangabad", "Amravati", "Nagpur", "Solapur", "Kolhapur", "Sangli"
    ]
  },
  {
    state: "Assam",
    code: "AS",
    focusArea: "Fisheries Development, Agri & Horticulture, Organic Farming, Skill Training & Youth Livelihood Programs",
    districts: [
      "Guwahati", "Dibrugarh", "Jorhat", "Nagaon", "Silchar", "Tezpur", "Tinsukia", "Karimganj"
    ]
  }
];
