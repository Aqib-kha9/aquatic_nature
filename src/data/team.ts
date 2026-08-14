export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: "Leadership" | "Management & Operations" | "Regional Project Team";
  image: string;
  location?: string;
  qualification?: string;
}

export const TOP_LEADERSHIP: TeamMember[] = [
  {
    id: "ankit-upadhyay",
    name: "Dr. Ankit R. Upadhyay",
    role: "Chairman",
    category: "Leadership",
    image: "/images/Dr._Ankit_R_Upadhyay_team.jpeg"
  },
  {
    id: "sudheer-kol",
    name: "Mr. Sudheer Kol",
    role: "Managing Director (MD)",
    category: "Leadership",
    image: "/images/Mr._Sudheer_Kol.jpeg"
  },
  {
    id: "ramandeep-kaur",
    name: "Miss Raman Deep Kaur",
    role: "Founder & Chief Executive Officer (CEO)",
    category: "Leadership",
    image: "/images/Miss_Raman_Deep_Kaur.jpeg"
  }
];

export const MANAGEMENT_OPERATIONS: TeamMember[] = [
  {
    id: "prateek-singh",
    name: "Mr. Prateek Singh",
    role: "Chief Financial Officer (CFO)",
    category: "Management & Operations",
    image: "/images/alumni_1.png"
  },
  {
    id: "yashwardan-singh",
    name: "Mr. Yashwardan Singh",
    role: "Company Project Manager",
    category: "Management & Operations",
    image: "/images/Shri_Yashwardan_Singh.jpeg"
  },
  {
    id: "rakhi-sharnagat-ops",
    name: "Mrs. Rakhi Sharnagat",
    role: "Project Operations Head",
    location: "Regional Office, Bhopal",
    category: "Management & Operations",
    image: "/images/alumni_2.png"
  },
  {
    id: "virendra-yadav",
    name: "Mr. Virendra Prasad Yadav",
    role: "Marketing Manager",
    category: "Management & Operations",
    image: "/images/alumni_3.png"
  },
  {
    id: "ravikant-dhurway",
    name: "Mr. Ravikant Dhurway",
    role: "HR Manager",
    category: "Management & Operations",
    image: "/images/parent_1.png"
  },
  {
    id: "pushpa-kushwaha",
    name: "Mrs. Pushpa Kushwaha",
    role: "Head — Food Processing Unit",
    category: "Management & Operations",
    image: "/images/parent_2.png"
  },
  {
    id: "kamlesh-garg",
    name: "Mr. Kamlesh Kumar Garg",
    role: "Branch Head",
    category: "Management & Operations",
    image: "/images/alumni_1.png"
  },
  {
    id: "arun-sharma",
    name: "Mr. Arun Sharma",
    role: "Company Accountant",
    category: "Management & Operations",
    image: "/images/alumni_2.png"
  },
  {
    id: "rakhi-sanagat",
    name: "Mrs. Rakhi Sanagat",
    role: "Office Assistant",
    category: "Management & Operations",
    image: "/images/alumni_3.png"
  },
  {
    id: "renu-karn",
    name: "Miss. Renu Karn",
    role: "Office Assistant",
    category: "Management & Operations",
    image: "/images/parent_1.png"
  }
];

export const REGIONAL_PROJECT_TEAM: TeamMember[] = [
  {
    id: "devvrat-sharnagat",
    name: "Mr. Devvrat Sharnagat",
    role: "Rural Development Project Manager",
    category: "Regional Project Team",
    image: "/images/alumni_1.png"
  },
  {
    id: "shrinraya-shukla",
    name: "Mr. Shrinraya Shukla",
    role: "Uttar Pradesh State Head",
    category: "Regional Project Team",
    location: "Uttar Pradesh",
    image: "/images/alumni_2.png"
  },
  {
    id: "manish-chhatarpur",
    name: "Mr. Manish",
    role: "Project Head — Chhatarpur",
    category: "Regional Project Team",
    location: "Chhatarpur, MP",
    image: "/images/alumni_3.png"
  },
  {
    id: "azad-singh",
    name: "Shri Azad Singh",
    role: "Project Manager — Satna (BRACI)",
    category: "Regional Project Team",
    location: "Satna, MP",
    image: "/images/parent_1.png"
  }
];
