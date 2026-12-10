"use client";

import { motion } from "framer-motion";
import { useCollection } from "@/lib/useContent";

interface StatItem {
  value: string;
  label: string;
  desc: string;
}

/** Fallback = exact original inline data (kept verbatim for pixel-identical SSR/first paint). */
const statsFallback: StatItem[] = [
  {
    value: "31+",
    label: "NGOs Supported",
    desc: "Supported with project consultancy, DPRs, SOPs & impact assessments."
  },
  {
    value: "29+",
    label: "FPOs Engaged",
    desc: "Engaged for capacity building, market linkages & input distribution."
  },
  {
    value: "2,896+",
    label: "Farmers Registered",
    desc: "Empowered through sustainable agriculture, bio-inputs & livelihood support."
  },
  {
    value: "1,985+",
    label: "Aquariums Delivered",
    desc: "Delivered complete aquatic solutions, maintenance & hatchery support."
  }
];

export default function StatsBar() {
  const [stats] = useCollection<StatItem>("stats", "home", statsFallback);

  return (
    <section className="w-full py-16 lg:py-16 px-2 lg:px-2 bg-background border-t border-foreground/5 overflow-hidden font-heading lowercase">
      <div className="max-w-[1400px] mx-auto">
        {/* ── Branded 4-Column Linear Stats Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 px-2">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col"
            >
              <h3 className="text-4xl lg:text-6xl font-extrabold tracking-tighter leading-none mb-4 text-foreground">
                {stat.value}
              </h3>
              <div className="space-y-2">
                <p className="text-sm lg:text-base font-bold text-foreground normal-case">
                  {stat.label}
                </p>
                <p className="text-xs lg:text-sm text-foreground/40 normal-case leading-relaxed font-medium max-w-[240px]">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
