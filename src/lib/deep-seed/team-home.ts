/**
 * Deep-seed content module: TEAM (home "MeetTeachers" leadership deck).
 * ---------------------------------------------------------------------
 * Sources (verbatim, zero-loss):
 *   - src/components/sections/MeetTeachers.tsx (teamMembers 4 + branded header copy)
 *
 * NOTE: These 4 leaders also exist in src/data/team.ts (id-1/2/3/5), but the
 * home section renders DIFFERENT display fields (uppercase roles, roleDetail,
 * bios, qualifications). They are modeled here as the home deck's own content
 * so the UI stays pixel-identical when sourced from the database.
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface HomeLeader {
  name: string;
  role: string;
  roleDetail: string;
  image: string;
  /** Only present on the first (chairman) card in the source. */
  objectPosition?: string;
  bio: string;
  qualification: string;
}

export const homeLeaders: HomeLeader[] = [
  {
    name: "DR. ANKIT R. UPADHYAY",
    role: "CHAIRMAN",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Dr._Ankit_R_Upadhyay_team.jpeg",
    objectPosition: "50% 5%",
    bio: "As the Chairman of AQUATIC Nature Private Limited, Dr. Ankit R. Upadhyay provides strategic leadership to advance the Company's mission of sustainable development, environmental conservation, and rural transformation. With over 5 years of professional experience in rural development and sustainability planning, he guides the organization in delivering innovative solutions across agriculture, aquaculture, environmental management, and community development. He is also a motivational speaker who inspires youth, entrepreneurs, and communities to build a more sustainable and prosperous future.",
    qualification: "Ph.D. in Environmental Science"
  },
  {
    name: "MR. SUDHEER KOL",
    role: "MANAGING DIRECTOR (MD)",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Mr._Sudheer_Kol.jpeg",
    bio: "As the Managing Director of AQUATIC Nature Private Limited, Mr. Sudheer Kol leads the Company's operations, business development, and technical initiatives in aquaculture and allied sectors. Holding a Master of Fisheries Science (Aquaculture), he brings strong technical expertise and practical experience in sustainable aquaculture, fisheries management, and value chain development. His leadership is focused on promoting innovation, enhancing productivity, and creating sustainable livelihood opportunities for farming communities.",
    qualification: "Master of Fisheries Science (Aquaculture)"
  },
  {
    name: "MISS RAMAN DEEP KAUR",
    role: "EXECUTIVE DIRECTOR (ED) & CEO",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Miss_Raman_Deep_Kaur.jpeg",
    bio: "Miss Raman Deep Kaur serves as the Executive Director (ED) and Chief Executive Officer (CEO) of AQUATIC Nature Private Limited. With over 8 years of experience in Rural Development, Women Entrepreneurship, and Community Empowerment, she leads the Company's strategic initiatives focused on sustainable livelihoods, skill development, women-led enterprises, and social impact. Her visionary leadership drives innovation, inclusive growth, and long-term development through collaborative partnerships and community-based solutions.",
    qualification: "Rural Development & Women Entrepreneurship"
  },
  {
    name: "SHRI YASHWARDAN SINGH",
    role: "PROJECT MANAGER",
    roleDetail: "AQUATIC Nature Private Limited",
    image: "/images/Shri_Yashwardan_Singh.jpeg",
    bio: "Shri Yashwardan Singh serves as Project Manager at AQUATIC Nature Private Limited, bringing over 8 years of professional experience in agriculture, rural development, and government project implementation. As an Agriculture Expert, he has successfully managed and executed various Central Government schemes across Uttar Pradesh, Madhya Pradesh, Jharkhand, and Chhattisgarh. His expertise includes project planning, field implementation, stakeholder coordination, capacity building, and sustainable agricultural development, contributing to impactful rural transformation initiatives.",
    qualification: "Agriculture Expert & Government Project Specialist"
  }
];

/** Branded section header copy (MeetTeachers.tsx lines 119-155). */
export const meetTeachersHeader = {
  eyebrow: "OUR TEAM",
  /** <h2> line 1 (uppercase, font-black). */
  headingLine1: "MEET OUR",
  /** Highlighted italic lowercase inline span inside the <h2>. */
  headingHighlight: "experienced ",
  /** <h2> tail (uppercase, font-black). */
  headingLine2: "EXPERTS",
  quote:
    "“Our team of experienced leaders and specialists guide every vertical to deliver real ground impact across all districts.”",
  viewLabel: "VIEW FULL TEAM DIRECTORY",
  viewHref: "/team"
} as const;
