/**
 * Deep-seed content module — homepage VOICES & TESTIMONIALS carousel.
 *
 * Verbatim capture (zero content loss) of the inline `testimonials` array
 * that previously lived inside
 * src/components/sections/Testimonials.tsx (4 items — NOT 5).
 *
 * No framework imports and no `@/` aliases — safe under
 * `node --experimental-strip-types`.
 */

export interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  quote: string;
  img: string;
}

export const testimonials: TestimonialItem[] = [
  {
    name: "Vikramaditya Sharma",
    role: "NGO Development Director",
    location: "Madhya Pradesh",
    quote:
      "AQUACONS prepared our Detailed Project Reports (DPRs) and SOPs with utmost technical precision. Their impact assessment studies are thoroughly evidence-based.",
    img: "/images/avatar_placeholder.svg",
  },
  {
    name: "Rameshwar Patel",
    role: "Progressive Farmer & Bio-Input User",
    location: "Bundelkhand, MP",
    quote:
      "Aquatic Nature Bio Inputs improved our soil health and crop resilience significantly. The soil testing guidance helped us transition towards sustainable farming with higher yields.",
    img: "/images/avatar_placeholder.svg",
  },
  {
    name: "Sunita Verma",
    role: "SHG Enterprise Lead, Mahima ALF",
    location: "Bhopal, MP",
    quote:
      "Through Mahima ALF Enterprises, rural women in our block have gained direct employment, financial independence, and pride in producing quality nutritious food products.",
    img: "/images/avatar_placeholder.svg",
  },
  {
    name: "Dr. Ananya Roy",
    role: "Aquaculture Project Consultant",
    location: "Indore, MP",
    quote:
      "AQUATIC AquaCare delivered turnkey biofloc setup & aquarium maintenance for our commercial units. Their technical support & aquatic medicine advisory are top-notch.",
    img: "/images/avatar_placeholder.svg",
  },
];

/** Carousel header copy (VOICES & TESTIMONIALS block). */
export const testimonialsHeader = {
  eyebrow: "VOICES & TESTIMONIALS",
} as const;
