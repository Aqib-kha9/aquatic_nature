"use client";

import { motion } from "framer-motion";
import { BookOpen, Building2, Leaf, Utensils, Waves, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CurriculumPage() {
  return (
    <div className="pt-24 pb-20 overflow-hidden bg-background font-heading">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-b border-foreground/5">
        <div className="container mx-auto px-4 max-w-[1400px] relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center space-y-6"
          >
            <div className="flex items-center gap-2 px-5 py-2 bg-[#87CEFA]/15 rounded-full border border-[#87CEFA]/30">
              <Building2 className="w-4 h-4 text-[#87CEFA]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#87CEFA]">ECOSYSTEM ARCHITECTURE</span>
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tight text-foreground uppercase">
              Integrated Verticals <br />
              <span className="text-[#87CEFA] italic font-light">& Strategic Branches</span>
            </h1>
            <p className="text-foreground/70 font-medium max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Central Entity: AQUATIC Nature Private Limited. Delivering end-to-end impact in agriculture, fisheries, bio-inputs, finance, and food processing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vertical Branches */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-[1400px] space-y-16">
          
          <VerticalCard 
            title="AQUACONS"
            subtitle="Policy, Project & Business Consultancy"
            desc="Government & NGO project consultancy, Detailed Project Reports (DPRs), Concept Notes, SOPs, CSR Advisory & Impact Assessment. Consulted for 15 NGOs, 10 FPOs & 20+ SHGs."
            icon={<Building2 className="w-8 h-8 text-[#101827]" />}
            bullets={["DPR & SOP Preparation", "Government Project Advisory", "CSR Advisory & M&E", "Agricultural & Fisheries DPRs"]}
          />

          <VerticalCard 
            title="AQUATIC AgriX"
            subtitle="Student Internship & Training Unit"
            desc="Learn • Skill • Grow. Providing structured student internship programs, farmer capacity building workshops, and field exposure."
            icon={<BookOpen className="w-8 h-8 text-[#101827]" />}
            bullets={["Student Internship Certification", "Farmer Training Workshops", "Field Skill Exposure", "570+ Students & 2,000+ Farmers Reached"]}
            reverse
          />

          <VerticalCard 
            title="Aquatic Nature Bio Input"
            subtitle="Agriculture Input Supply Unit"
            desc="Sustainable farming solutions featuring eco-friendly bio-fertilizers, organic soil conditioners, and crop nutrition products across Bundelkhand."
            icon={<Leaf className="w-8 h-8 text-[#101827]" />}
            bullets={["Organic Soil Conditioners", "Bio-Fertilizers & Stimulants", "Soil Testing & Crop Health", "Bundelkhand Region Footprint"]}
          />

          <VerticalCard 
            title="Mahima ALF Enterprises"
            subtitle="Women-Led Food Processing Unit"
            desc="Nutrition • Value Addition • Women Led. Hygienic processing and packaging of 7+ nutrient-rich food products."
            icon={<Utensils className="w-8 h-8 text-[#101827]" />}
            bullets={["7+ Food Products Launched", "Hygienic Processing & Packaging", "Women Employment & Leadership", "Local Raw Material Sourcing"]}
            reverse
          />

          <VerticalCard 
            title="AQUATIC AquaCare"
            subtitle="Aquarium & Aquatic Solutions"
            desc="Tagline: Complete Aquarium & Aquatic Solutions. Aquarium designing, manufacturing, maintenance, and fish health care."
            icon={<Waves className="w-8 h-8 text-[#101827]" />}
            bullets={["Commercial & Home Aquarium Designing", "Aquarium Manufacturing", "Maintenance & Water Care", "Fish Medicine & Hatchery Support"]}
          />

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4 max-w-3xl space-y-8">
          <h3 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Partner With AQUATIC Nature Private Limited
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
             <Link href="/#contact">
                <Button className="h-14 px-10 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full font-black uppercase tracking-widest text-xs shadow-xl transition-all">
                  Partner With Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function VerticalCard({ title, subtitle, desc, icon, bullets, reverse = false }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center p-8 lg:p-12 rounded-[2.5rem] bg-card border border-foreground/10 shadow-xl`}
    >
      <div className="w-full lg:w-1/2 space-y-6">
        <div className="space-y-1">
           <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#87CEFA]">{subtitle}</span>
           <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">{title}</h3>
        </div>
        <p className="text-foreground/75 text-sm md:text-base font-medium leading-relaxed">
          {desc}
        </p>
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
           {bullets.map((b: string) => (
             <div key={b} className="flex items-center gap-2 p-3 rounded-xl bg-background border border-foreground/10">
                <div className="w-1.5 h-1.5 rounded-full bg-[#A8D0A6]" />
                <span className="text-xs font-medium text-foreground">{b}</span>
             </div>
           ))}
        </div>
      </div>

      <div className="w-full lg:w-1/2 aspect-video rounded-[2rem] bg-slate-950 text-white border border-slate-800 flex items-center justify-center p-8 relative overflow-hidden">
         <div className="space-y-3 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-[#A8D0A6] flex items-center justify-center">
              {icon}
            </div>
            <h4 className="text-xl font-extrabold">{title}</h4>
            <p className="text-xs text-slate-300 font-mono uppercase tracking-wider">{subtitle}</p>
         </div>
      </div>
    </motion.div>
  );
}
