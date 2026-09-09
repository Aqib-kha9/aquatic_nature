/**
 * Deep-seed content module — main navigation + footer data.
 *
 * Verbatim capture (zero content loss) of the inline arrays that previously
 * lived inside:
 *   - src/components/Navbar.tsx        → navLinks
 *   - src/components/Footer.tsx        → footer link groups, social links,
 *                                        contact block, bio, developer credit
 *
 * No framework imports and no `@/` aliases — this module is safe to run under
 * `node --experimental-strip-types` from the seed runner.
 */

export interface NavLink {
  id: string;
  title: string;
  href: string;
}

/** Navbar main navigation (8 links). */
export const navLinks: NavLink[] = [
  { id: "01", title: "Home", href: "/" },
  { id: "02", title: "About Us", href: "/about" },
  { id: "03", title: "Our Verticals", href: "/verticals" },
  { id: "04", title: "Products", href: "/products" },
  { id: "05", title: "Leadership & Team", href: "/team" },
  { id: "06", title: "Presence & Network", href: "/network" },
  { id: "07", title: "Gallery", href: "/gallery" },
  { id: "08", title: "Careers", href: "/careers" },
];

export interface FooterLink {
  label: string;
  href: string;
}

/** Footer Col 3 "COMPANY" (7 links). */
export const footerCompanyLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Verticals", href: "/verticals" },
  { label: "Products", href: "/products" },
  { label: "Leadership & Team", href: "/team" },
  { label: "Presence & Network", href: "/network" },
  { label: "Contact Us", href: "/contact" },
];

/** Footer Col 2 "ECOSYSTEM VERTICALS" (6 links). */
export const footerVerticalLinks: FooterLink[] = [
  { label: "Aquacons Consultancy", href: "/verticals" },
  { label: "Nariva Foods", href: "/products/nariva" },
  { label: "Mahima ALF Enterprises", href: "/products/mahima" },
  { label: "AquaXtract Waste-to-Wealth", href: "/products/aquaxtract" },
  { label: "Aquatic Bio Inputs", href: "/products/bio-inputs" },
  { label: "Aquatic AquaCare", href: "/products/aquacare" },
];

export type SocialType =
  | "instagram"
  | "facebook"
  | "linkedin"
  | "twitter"
  | "youtube";

export interface SocialLink {
  type: SocialType;
  href: string;
}

/** Footer circular social badges (5). */
export const socialLinks: SocialLink[] = [
  {
    type: "instagram",
    href: "https://www.instagram.com/aquaticnature2023?utm_source=qr&igsi=MWVvaXBzMG84aHZlbA==",
  },
  {
    type: "facebook",
    href: "https://www.facebook.com/share/19R1qxJZ4K/",
  },
  {
    type: "linkedin",
    href: "https://www.linkedin.com/in/aquatic-nature-private-limited-5931722b6?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    type: "twitter",
    href: "https://x.com/NatureAquatic28",
  },
  {
    type: "youtube",
    href: "https://youtube.com/@aquaticnature_official?si=e0bMMJAdIzKu8pcc",
  },
];

/** Footer static text/contact block (Col 1 + Col 4 + bottom bar). */
export const footerContent = {
  logo: {
    src: "/websitelogo/aquaticnature_logo.png",
    alt: "Aquatic Nature Logo",
  },
  headquartersLabel: "BHOPAL HEADQUARTERS",
  brandBio:
    "Integrated rural & sustainable development platform across Bundelkhand & 49+ districts in Central India.",
  whatsappCta: {
    label: "Plan / Advisory Chat",
    href: "https://wa.me/9107554481984",
  },
  contactHeading: "CONTACT",
  phone: "+91 755-4322241",
  email: "info@aquaticnature.in",
  address: "Regional Office: Shahpura Near Bansal Hospital , Bhopal 462016",
  viewAllOfficesLabel: "View All Offices & Locations →",
  viewAllOfficesHref: "/contact",
  watermarkText: "AQUATIC NATURE",
  copyright: "© {year} Aquatic Nature Private Limited. All rights reserved.",
  developer: {
    label: "Developed by Softuition IT Solutions",
    href: "https://www.softuitionitsolutions.com/",
  },
  cityTag: "Bhopal, MP",
} as const;
