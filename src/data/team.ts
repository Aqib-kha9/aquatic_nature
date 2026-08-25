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
    id: "id-1",
    name: "Dr. Ankit R. Upadhayay",
    role: "Chairman",
    category: "Leadership",
    image: "/images/Dr._Ankit_R_Upadhyay_team.jpeg"
  },
  {
    id: "id-2",
    name: "Mr. Sudheer Kol",
    role: "Managing Director",
    category: "Leadership",
    image: "/images/Mr._Sudheer_Kol.jpeg"
  },
  {
    id: "id-3",
    name: "Miss Raman Deep Kaur",
    role: "Chief Executive Officer",
    category: "Leadership",
    image: "/images/Miss_Raman_Deep_Kaur.jpeg"
  },
];

export const MANAGEMENT_OPERATIONS: TeamMember[] = [
  {
    id: "id-4",
    name: "Mr. Prateek Singh",
    role: "Chief Functional Officer",
    category: "Management & Operations",
    image: "/Team/Prateek%20Singh.jpg"
  },
  {
    id: "id-5",
    name: "Mr. Yashwardhan Singh",
    role: "Project Head",
    category: "Management & Operations",
    image: "/images/Shri_Yashwardan_Singh.jpeg"
  },
  {
    id: "id-8",
    name: "Mrs. Pushpa Kushawaha",
    role: "Food Processing Unit/Production Head",
    category: "Management & Operations",
    image: "/Team/Pushpa%20Kushawaha.jpg"
  },
  {
    id: "id-9",
    name: "Mr. Ravikant Dhurvey",
    role: "HR Head",
    category: "Management & Operations",
    image: "/Team/Ravikant%20Dhurvey.jpg"
  },
  {
    id: "id-10",
    name: "Mrs. Rakhi Sharanagat",
    role: "Project Operational Head",
    category: "Management & Operations",
    image: "/Team/Rakhi%20Sharanagat.jpg"
  },
  {
    id: "id-11",
    name: "Mr. Arun Sharma",
    role: "Accountant",
    category: "Management & Operations",
    image: "/Team/Arun%20Sharma.jpg"
  },
  {
    id: "id-13",
    name: "Miss Nupoor Khandelval",
    role: "Development & Business Analysis",
    category: "Management & Operations",
    image: "/Team/Nupoor%20Khandelval.jpg"
  },
  {
    id: "id-19",
    name: "Miss Pooja Singh",
    role: "Office Assistant(R.O.)",
    category: "Management & Operations",
    image: "/Team/Pooja%20Singh.jpg"
  },
  {
    id: "id-20",
    name: "Miss Renu Rajput",
    role: "Office Assistant",
    category: "Management & Operations",
    image: "/Team/Renu%20Rajput.jpg"
  },
  {
    id: "id-21",
    name: "Mr. Virendra Prasad Yadav",
    role: "Marketing Head",
    category: "Management & Operations",
    image: "/Team/Virendra%20Prasad%20Yadav.png"
  },
  {
    id: "id-23",
    name: "Mr. Surendra Dalvi",
    role: "Sales Executive",
    category: "Management & Operations",
    image: "/Team/Surendra%20Dalvi.jpg"
  },
];

export const REGIONAL_PROJECT_TEAM: TeamMember[] = [
  {
    id: "id-6",
    name: "Mr. Shrinarayan Shukla",
    role: "State Head",
    category: "Regional Project Team",
    image: "/Team/Shrinarayan%20Shukla.jpg"
  },
  {
    id: "id-7",
    name: "Mr. Kamlesh Kumar Garg",
    role: "Branch Head",
    category: "Regional Project Team",
    image: "/Team/Kamlesh%20Kumar%20Garg.jpg"
  },
  {
    id: "id-12",
    name: "Mr. Anand Singh",
    role: "Zonal Manager",
    category: "Regional Project Team",
    image: "/Team/Anand%20Singh.jpg"
  },
  {
    id: "id-14",
    name: "Mr. Azad Singh",
    role: "Satna Branch Manager",
    category: "Regional Project Team",
    image: "/Team/Azad%20Singh.jpg"
  },
  {
    id: "id-15",
    name: "Mr. Parthvi Singh Rajput",
    role: "District Project Manager",
    category: "Regional Project Team",
    image: "/Team/Parthvi%20Singh%20Rajput.jpg"
  },
  {
    id: "id-16",
    name: "Mr. Dev Varat Sharnagt",
    role: "Rural Development Manager",
    category: "Regional Project Team",
    image: "/Team/Dev%20Varat%20Sharnagt.jpg"
  },
  {
    id: "id-17",
    name: "Mr. Mohit Agnihotri",
    role: "District Head",
    category: "Regional Project Team",
    image: "/Team/Mohit%20Agnihotri.png"
  },
  {
    id: "id-18",
    name: "Miss Rama Pandey",
    role: "Chhatarpur Agri Coordinator",
    category: "Regional Project Team",
    image: "/Team/Rama%20Pandey.jpg"
  },
  {
    id: "id-22",
    name: "Miss Roshni Gautam",
    role: "Satna Office Assistance",
    category: "Regional Project Team",
    image: "/Team/Roshni%20Gautam.jpg"
  },
  {
    id: "id-24",
    name: "Mr. Ankit Choudhary",
    role: "Project Manager",
    category: "Regional Project Team",
    image: "/Team/Ankit%20Choudhary.jpg"
  },
  {
    id: "id-25",
    name: "Mr. Jigyanshu Singh",
    role: "Project Co-ordinator",
    category: "Regional Project Team",
    image: "/Team/Jigyanshu%20Singh.jpg"
  },
];
