export interface ColorPillar {
  name: string;
  hex: string;
  tagline: string;
  represents: string[];
  symbolizes: string[];
}

export interface LogoComponent {
  number: string;
  title: string;
  symbolizes: string[];
  description: string;
}

export const COLOR_PHILOSOPHY: ColorPillar[] = [
  {
    name: "Dark Blue",
    hex: "#0F2B5B",
    tagline: "Trust & Excellence",
    represents: ["Trust", "Professionalism", "Leadership", "Stability", "Business Excellence"],
    symbolizes: ["Commitment to delivering reliable and sustainable business solutions."]
  },
  {
    name: "Light Blue",
    hex: "#2596BE",
    tagline: "Water & Innovation",
    represents: ["Water", "Life", "Innovation", "Knowledge", "Scientific Progress"],
    symbolizes: ["Expertise in Aquaculture", "Environmental Sustainability"]
  },
  {
    name: "White",
    hex: "#FFFFFF",
    tagline: "Integrity & Transparency",
    represents: ["Purity", "Honesty", "Transparency", "Ethical Business Practices"],
    symbolizes: ["Responsible Governance", "Long-term Partnerships"]
  },
  {
    name: "Grey",
    hex: "#6B7280",
    tagline: "Balance & Resilience",
    represents: ["Balance", "Resilience", "Technology", "Practical Solutions"],
    symbolizes: ["Harmony between Nature and Modern Innovation"]
  }
];

export const LOGO_COMPONENTS: LogoComponent[] = [
  {
    number: "01",
    title: "DOLPHIN",
    symbolizes: [
      "Intelligence & Agility",
      "Healthy Aquatic Ecosystems",
      "Sustainable Aquaculture Commitment",
      "Protection of Aquatic Biodiversity"
    ],
    description: "Represents nature's intelligence and our dedication to thriving water ecosystems."
  },
  {
    number: "02",
    title: "CIRCLE",
    symbolizes: [
      "Unity & Wholeness",
      "Continuity & Sustainability",
      "Interconnected relationship between Nature, Communities, and Growth"
    ],
    description: "Signifies our holistic approach where environment, people, and economy move together."
  },
  {
    number: "03",
    title: "GROWTH GRAPH",
    symbolizes: [
      "Continuous Economic Progress",
      "Innovation & Entrepreneurship",
      "Economic Empowerment of Farmers, Youth & Rural Communities"
    ],
    description: "Reflects rising trajectory and sustained empowerment across rural India."
  },
  {
    number: "04",
    title: "BLUE COLOUR",
    symbolizes: [
      "Water Resources",
      "Trust & Reliability",
      "Professionalism & Integrity",
      "Environmental Responsibility"
    ],
    description: "Emphasizes our deep connection to water management and ethical business standards."
  },
  {
    number: "05",
    title: "WHITE SPACE",
    symbolizes: [
      "Transparency in Operations",
      "Integrity & Ethical Practices",
      "Purity of Mission"
    ],
    description: "Highlights open governance and clean business practices with all stakeholders."
  },
  {
    number: "06",
    title: "OUR PROMISE",
    symbolizes: [
      "Building a future where nature thrives",
      "Empowering communities to prosper",
      "Creating lasting positive impact for generations"
    ],
    description: "Together, we build a future where nature thrives, communities prosper and sustainable development creates lasting impact."
  }
];

export const BRAND_VISION_STATEMENT = "To create innovative, sustainable and inclusive solutions for a better tomorrow.";
