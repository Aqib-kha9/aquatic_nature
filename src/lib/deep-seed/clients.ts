/**
 * Deep-seed content module: CLIENTS.
 * ----------------------------------
 * Source (verbatim, zero-loss):
 *   - src/components/sections/ClientsMarquee.tsx
 *       row1  (15 clients — "/Our Client/…" Picture157-171)
 *       row2  (15 clients — "/Our Client/…" Picture172-180 +
 *                           "/Gov. Associations/…" Picture181-186)
 *       row3  (15 clients — "/Gov. Associations/…" Picture187-201)
 *     plus the branded header copy rendered above the marquee.
 *
 * Every entry is stored exactly as authored: name "Client", type
 * "Partner" and the public/ image path.
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface ClientLogo {
  name: string;
  type: string;
  src: string;
}

export const clientsRow1: ClientLogo[] = [
  { name: "Client", type: "Partner", src: "/Our Client/Picture157.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture158.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture159.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture160.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture161.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture162.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture163.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture164.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture165.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture166.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture167.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture168.png" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture169.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture170.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture171.jpg" }
];

export const clientsRow2: ClientLogo[] = [
  { name: "Client", type: "Partner", src: "/Our Client/Picture172.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture173.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture174.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture175.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture176.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture177.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture178.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture179.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture180.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture181.png" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture182.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture183.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture184.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture185.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture186.jpg" }
];

export const clientsRow3: ClientLogo[] = [
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture187.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture188.png" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture189.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture190.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture191.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture192.png" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture193.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture194.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture195.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture196.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture197.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture198.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture199.jpg" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture200.png" },
  { name: "Client", type: "Partner", src: "/Gov. Associations/Picture201.jpg" }
];

/** Branded header rendered above the marquee (verbatim copy). */
export const clientsHeader = {
  eyebrow: "OUR TRUSTED NETWORK",
  headingPrefix: "Empowering projects with ",
  headingHighlight: "our",
  headingSuffix: " partners.",
  quote: "We collaborate with state governments, agricultural institutions, corporate CSRs, and grassroots organizations to deliver ground-level impact."
} as const;
