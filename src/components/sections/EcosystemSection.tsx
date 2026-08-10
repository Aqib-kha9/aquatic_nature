"use client";

import Link from "next/link";
import { ArrowUpRight, Building2, BookOpen, Leaf, CreditCard, Utensils, Waves } from "lucide-react";

const ecosystemBranches = [
  {
    id: "01",
    name: "AQUACONS",
    role: "Consultancy Services",
    tag: "DPRs, SOPs & CSR Advisory",
    icon: <Building2 className="w-6 h-6 text-[#101827]" />,
    shortItems: ["Govt & NGO Consultancy", "CSR & Development Advisory"]
  },
  {
    id: "02",
    name: "AQUATIC AgriX",
    role: "Internship & Skill Unit",
    tag: "Learn • Skill • Grow",
    icon: <BookOpen className="w-6 h-6 text-[#101827]" />,
    shortItems: ["Student Certifications", "570+ Students Skilled"]
  },
  {
    id: "03",
    name: "Aquatic Nature Bio Input",
    role: "Agri Input Supply Unit",
    tag: "Eco-Friendly Soil Health",
    icon: <Leaf className="w-6 h-6 text-[#101827]" />,
    shortItems: ["Bio Fertilizers & Stimulants", "Bundelkhand Region Focus"]
  },
  {
    id: "04",
    name: "Aquatic Finance Development",
    role: "Rural Financial Services",
    tag: "SHG & Microfinance Support",
    icon: <CreditCard className="w-6 h-6 text-[#101827]" />,
    shortItems: ["Women Enterprise Credit", "Financial Inclusion"]
  },
  {
    id: "05",
    name: "Mahima ALF Enterprises",
    role: "Food Processing Unit",
    tag: "Nutrition • Value Addition",
    icon: <Utensils className="w-6 h-6 text-[#101827]" />,
    shortItems: ["7+ Nutritious Products", "Women-Led Operations"]
  },
  {
    id: "06",
    name: "AQUATIC AquaCare",
    role: "Aquarium & Aquatic Care",
    tag: "Ecosystem Design & Care",
    icon: <Waves className="w-6 h-6 text-[#101827]" />,
    shortItems: ["Aquarium Manufacturing", "950+ Projects Delivered"]
  }
];

export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="w-full py-16 px-4 bg-background border-t border-foreground/10 font-heading">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-foreground/10">
          <div>
            <span className="text-xs font-mono font-bold text-[#87CEFA] uppercase tracking-wider block mb-1">
              OUR ECOSYSTEM
            </span>
            <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tight">
              One Mission — <span className="text-[#87CEFA] italic font-light">Multiple Verticals</span>
            </h2>
          </div>
          <div>
            <span className="text-xs font-mono font-extrabold text-foreground/60 bg-foreground/5 px-4 py-2 rounded-full border border-foreground/10 block sm:inline-block">
              Central Entity: AQUATIC Nature Pvt. Ltd.
            </span>
          </div>
        </div>

        {/* 6 Minimal Visual Cards (Low Text) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ecosystemBranches.map((b) => (
            <div key={b.id} className="p-6 rounded-2xl bg-card border border-foreground/10 hover:border-[#A8D0A6] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#A8D0A6] flex items-center justify-center shadow-sm">
                    {b.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-foreground/40">{b.id}</span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-foreground tracking-tight">{b.name}</h3>
                  <p className="text-xs font-mono font-bold text-[#87CEFA] uppercase tracking-wider mt-0.5">{b.role}</p>
                </div>

                <div className="pt-2 border-t border-foreground/10 space-y-1">
                  {b.shortItems.map((item, idx) => (
                    <div key={idx} className="text-xs text-foreground/75 font-medium flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A8D0A6]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-foreground/10">
                <Link href="#contact" className="text-xs font-bold text-foreground hover:text-[#87CEFA] inline-flex items-center gap-1">
                  Explore <ArrowUpRight className="w-3.5 h-3.5 text-[#A8D0A6]" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
