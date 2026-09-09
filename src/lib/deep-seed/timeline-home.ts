/**
 * Deep-seed content module: HOME growth timeline events.
 * -------------------------------------------------------
 * Source (verbatim, zero-loss):
 *   - src/components/sections/Events.tsx  (growthStory const, 8 items)
 *
 * These 8 events are seeded into the "timelineEvents" collection with
 * placement "home" (the 12 about-page milestones from
 * src/data/growthTimeline.ts are seeded with placement "about"), making
 * a combined 20 timelineEvents documents.
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface HomeGrowthEvent {
  year: string;
  title: string;
  desc: string;
  /** Always "home" — merged with the about milestones by seed.ts. */
  placement: "home";
}

export const homeGrowthEvents: HomeGrowthEvent[] = [
  {
    year: "2023",
    title: "Company Incorporated",
    desc: "AQUATIC Nature Private Limited was formally incorporated with a vision to work in agriculture, aquaculture and rural development.",
    placement: "home"
  },
  {
    year: "September 2023",
    title: "AQUACONS Launched",
    desc: "First subsidiary unit AQUACONS established to provide consultancy services for NGOs, FPOs, SHGs and development projects.",
    placement: "home"
  },
  {
    year: "January 2024",
    title: "AQUATIC AquaCare Established",
    desc: "Started AQUATIC AquaCare to deliver complete aquarium services including design, manufacturing, maintenance and aquatic health solutions.",
    placement: "home"
  },
  {
    year: "September 2024",
    title: "AQUATIC Nature Bio Input Established",
    desc: "Launched agriculture bio-input supply unit to support sustainable farming practices, especially in the Bundelkhand region.",
    placement: "home"
  },
  {
    year: "2024",
    title: "Brand Identity Updated",
    desc: "Company logo and brand identity were redesigned to reflect growth, innovation and ecosystem-based development approach.",
    placement: "home"
  },
  {
    year: "April 2025",
    title: "AQUATIC AgriX Launched",
    desc: "Student internship and training vertical AQUATIC AgriX established to promote skill development and practical exposure for youth and farmers.",
    placement: "home"
  },
  {
    year: "September 2025",
    title: "Mahima ALF Enterprises Started",
    desc: "Women-led food processing unit launched, focusing on nutritious, value-added food products and rural livelihoods.",
    placement: "home"
  },
  {
    year: "December 2025",
    title: "AQUATIC Finance Development Initiated",
    desc: "Started financial and livelihood support services for SHGs, women entrepreneurs and rural enterprises.",
    placement: "home"
  }
];
