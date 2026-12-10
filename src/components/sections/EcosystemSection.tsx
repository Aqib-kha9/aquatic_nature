"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Sprout, Building2, Users, FileText, Beaker } from "lucide-react";
import { useCollection } from "@/lib/useContent";

export interface CorePillar {
  id: string;
  name: string;
  tagline: string;
  icon: React.ElementType;
  href: string;
  color: string;
  borderColor: string;
  iconColor: string;
}

/** Seeded payload shape — icon is a lucide string key (deep-seed) or a component ref (inline fallback). */
interface EcosystemPillarData {
  id: string;
  name: string;
  tagline: string;
  icon: string | React.ElementType;
  href: string;
  color: string;
  borderColor: string;
  iconColor: string;
}

interface EcosystemContent {
  pillars: EcosystemPillarData[];
}

/** Resolves the deep-seed icon string keys to the actual lucide components. */
const pillarIcons: Record<string, React.ElementType> = {
  Sprout,
  Leaf,
  Building2,
  Users,
  FileText,
  Beaker,
};

const corePillars: CorePillar[] = [
  {
    id: "01",
    name: "Agriculture & Agri-Enterprise",
    tagline: "Sustainable Farming & Capacity Building",
    icon: Sprout,
    href: "/verticals",
    color: "bg-background",
    borderColor: "border-foreground/10 hover:border-brand-primary/50",
    iconColor: "text-brand-primary",
  },
  {
    id: "02",
    name: "Aquaculture & Fisheries",
    tagline: "Fish Farming & Pond Management",
    icon: Leaf,
    href: "/verticals",
    color: "bg-background",
    borderColor: "border-foreground/10 hover:border-brand-primary/50",
    iconColor: "text-brand-primary",
  },
  {
    id: "03",
    name: "Food Processing",
    tagline: "Value-Added Food Manufacturing",
    icon: Building2,
    href: "/verticals",
    color: "bg-background",
    borderColor: "border-foreground/10 hover:border-brand-primary/50",
    iconColor: "text-brand-primary",
  },
  {
    id: "04",
    name: "Rural Enterprise",
    tagline: "SHG Incubation & Micro-Enterprise",
    icon: Users,
    href: "/verticals",
    color: "bg-background",
    borderColor: "border-foreground/10 hover:border-brand-primary/50",
    iconColor: "text-brand-primary",
  },
  {
    id: "05",
    name: "Consultancy & Advisory",
    tagline: "Professional DPR & Impact Studies",
    icon: FileText,
    href: "/verticals",
    color: "bg-background",
    borderColor: "border-foreground/10 hover:border-brand-primary/50",
    iconColor: "text-brand-primary",
  },
  {
    id: "06",
    name: "Products & Technology",
    tagline: "Waste-to-Wealth & Bio-Inputs",
    icon: Beaker,
    href: "/verticals",
    color: "bg-background",
    borderColor: "border-foreground/10 hover:border-brand-primary/50",
    iconColor: "text-brand-primary",
  },
];

/** Inline fallback — pixel-identical to the seeded `sections.ecosystem` payload. */
const ecosystemFallback: EcosystemContent = { pillars: corePillars };

interface SiteConfigDoc {
  logo?: { src?: string; alt?: string };
}

/** Fallback = the bundled default logo (kept for pixel-identical SSR/first paint). */
const siteConfigFallback: SiteConfigDoc = {
  logo: { src: "/websitelogo/aquaticnature_logo.png", alt: "Aquatic Nature Logo" },
};

export default function EcosystemSection() {
  const [sectionDocs] = useCollection<{ payload?: EcosystemContent }>("sections", { page: "home", section: "ecosystem" }, []);
  const [siteConfigDocs] = useCollection<SiteConfigDoc>("siteConfig", {}, [siteConfigFallback]);
  const siteConfig = siteConfigDocs[0] ?? siteConfigFallback;
  const logoSrc = siteConfig.logo?.src ?? "/websitelogo/aquaticnature_logo.png";
  const logoAlt = siteConfig.logo?.alt ?? "Aquatic Nature Logo";
  const content = sectionDocs[0]?.payload ?? ecosystemFallback;

  const pillars: CorePillar[] = content.pillars.map((p) => ({
    ...p,
    icon: typeof p.icon === "string" ? (pillarIcons[p.icon] ?? Leaf) : p.icon,
  }));

  return (
    <section id="ecosystem" className="w-full py-20 lg:py-32 px-4 bg-background overflow-hidden relative border-t border-foreground/5">

      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-full bg-gradient-to-b from-foreground/[0.02] via-transparent to-transparent pointer-events-none rounded-full blur-3xl opacity-50" />

      <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col items-center">

        {/* --- TOP NODE (Root of Flowchart) --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border-t-[6px] border-t-brand-primary border-x border-b border-foreground/15 shadow-xl shadow-foreground/5 rounded-2xl p-8 sm:p-10 max-w-3xl text-center relative z-20 flex flex-col items-center w-full"
        >
          <div className="w-24 sm:w-32 h-auto mb-6">
            <img
              src={logoSrc}
              alt={logoAlt}
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-xs font-mono font-bold tracking-[0.3em] uppercase text-foreground/50 mb-2">
            Our Ecosystem
          </h4>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-brand-dark dark:text-white tracking-tighter leading-tight capitalize">
            Six Core Pillars & <br /> Company Work Performance
          </h2>
        </motion.div>

        {/* --- VERTICAL TRUNK LINE (Connecting Top to Branches) --- */}
        <div className="w-[3px] h-12 lg:h-16 bg-gradient-to-b from-brand-primary to-foreground/20 relative z-10" />

        {/* --- BRANCHING FLOWCHART LEVEL --- */}
        <div className="w-full relative mt-[-2px]">

          {/* Horizontal Branching Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-0 left-[8.33%] right-[8.33%] h-[3px] bg-gradient-to-r from-transparent via-foreground/20 to-transparent z-10" />

          {/* 6 Columns Grid for Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4 relative z-20 w-full">

            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center pt-0 lg:pt-8 relative group"
              >

                {/* Vertical Drop Line to Each Node (Desktop Only) */}
                <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-[3px] h-8 bg-foreground/20 opacity-50 group-hover:bg-brand-primary group-hover:opacity-100 transition-colors" />

                {/* Vertical Drop Line (Mobile/Tablet Only) - connects each node in stack */}
                <div className="block lg:hidden w-[3px] h-8 bg-foreground/20 opacity-50 mb-2" />

                {/* Node Card */}
                <div className={`w-full flex flex-col items-center text-center p-6 sm:p-8 rounded-[20px] border-2 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full ${pillar.color} ${pillar.borderColor}`}>

                  {/* Icon Circular Badge */}
                  <div className={`w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-5 border border-black/5 ${pillar.iconColor}`}>
                    <pillar.icon className="w-7 h-7" />
                  </div>

                  {/* Content */}
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-60 mb-2">PILLAR {pillar.id}</span>
                  <h3 className="text-lg font-black text-foreground leading-tight mb-3 px-2 min-h-[50px] flex items-center justify-center">
                    {pillar.name}
                  </h3>
                  <p className="text-xs font-semibold text-foreground/70 leading-relaxed mb-6 px-1 flex-grow">
                    {pillar.tagline}
                  </p>

                  {/* Explore Button */}
                  <Link
                    href={pillar.href}
                    className={`w-full py-3 rounded-xl border border-black/10 bg-white/50 hover:bg-white text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2 transition-all ${pillar.iconColor}`}
                  >
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                </div>

              </motion.div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
