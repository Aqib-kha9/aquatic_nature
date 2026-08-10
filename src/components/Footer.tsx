"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Waves, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background text-foreground pt-24 pb-12 border-t border-foreground/10 relative overflow-hidden font-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        {/* Editorial Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl space-y-6"
          >
            <Link href="/" className="flex items-center gap-3 group">
               <div className="w-11 h-11 rounded-2xl bg-[#A8D0A6] flex items-center justify-center text-[#101827] shadow-lg transition-transform group-hover:scale-105">
                  <Waves className="h-6 w-6 stroke-[2]" />
               </div>
               <div className="flex flex-col">
                 <span className="font-heading text-xl md:text-2xl font-black tracking-tight text-foreground uppercase leading-none">
                   AQUATIC NATURE
                 </span>
                 <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/60 uppercase mt-0.5">
                   PRIVATE LIMITED
                 </span>
               </div>
            </Link>
            <p className="text-foreground/75 text-sm md:text-base font-medium leading-relaxed">
              Integrated Rural & Agri Development Platform — Providing comprehensive solutions in agriculture, aquaculture, bio-inputs, and rural entrepreneurship across India.
            </p>
            <div className="flex gap-3">
               <SocialLink type="facebook" href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" />
               <SocialLink type="linkedin" href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" />
               <SocialLink type="instagram" href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-start lg:items-end text-left lg:text-right space-y-3"
          >
             <p className="text-[10px] font-mono font-extrabold uppercase tracking-[0.25em] text-foreground/50">CORE VISION</p>
             <blockquote className="text-lg md:text-2xl font-black text-foreground/70 leading-snug max-w-sm">
               &ldquo;One Mission — Multiple Integrated Verticals for Empowered Livelihoods&rdquo;
             </blockquote>
          </motion.div>
        </div>

        {/* Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
          <FooterColumn title="Main Menu">
             <FooterLink label="Home" href="/" />
             <FooterLink label="About Us" href="/#about" />
             <FooterLink label="Our Ecosystem" href="/#ecosystem" />
             <FooterLink label="Our Team" href="/#team" />
             <FooterLink label="Projects & Programs" href="/#projects" />
             <FooterLink label="Media & Gallery" href="/#gallery" />
             <FooterLink label="Career / Join Us" href="/#career" />
             <FooterLink label="Contact Us" href="/#contact" />
          </FooterColumn>

          <FooterColumn title="Our Ecosystem Verticals">
             <FooterLink label="AQUACONS Consultancy" href="/#ecosystem" />
             <FooterLink label="AQUATIC AgriX Training" href="/#ecosystem" />
             <FooterLink label="Aquatic Bio Input" href="/#ecosystem" />
             <FooterLink label="Finance Development" href="/#ecosystem" />
             <FooterLink label="Mahima ALF Enterprises" href="/#ecosystem" />
             <FooterLink label="AQUATIC AquaCare" href="/#ecosystem" />
          </FooterColumn>

          <FooterColumn title="Core Strengths">
             <FooterLink label="Agriculture & Fisheries" href="/#projects" />
             <FooterLink label="DPR & Policy Advisory" href="/#projects" />
             <FooterLink label="Student Internships" href="/#career" />
             <FooterLink label="Women SHG Livelihood" href="/#projects" />
             <FooterLink label="Food Processing RUNK" href="/#ecosystem" />
          </FooterColumn>

          <div className="col-span-2 space-y-6">
             <h4 className="text-xs font-mono font-extrabold uppercase tracking-[0.2em] text-foreground/50">Head Office Contact</h4>
             <div className="space-y-4">
                <ContactInfo icon={<MapPin className="w-4 h-4 text-[#101827]" />} label="Tyagi Bhawan 4-A Ashoka Garden, Near Axis Bank Raisen Road, Bhopal MP 462023" />
                <ContactInfo icon={<Phone className="w-4 h-4 text-[#101827]" />} label="0755-4481984" />
                <ContactInfo icon={<Mail className="w-4 h-4 text-[#101827]" />} label="support@aquaticnature.in" />
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-3">
             <p className="text-xs font-medium text-foreground/60">
               © {currentYear} AQUATIC Nature Private Limited. All Rights Reserved.
             </p>
          </div>
          <div className="flex items-center gap-6">
             <a href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-foreground/80 hover:text-foreground hover:underline">
               Google Map Location
             </a>
             <a href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-foreground/80 hover:text-foreground hover:underline">
               Google Review
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ type, href }: { type: 'instagram' | 'facebook' | 'linkedin', href: string }) {
  const icons = {
    facebook: <svg xmlns="http://www.w3.org/2007/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    instagram: <svg xmlns="http://www.w3.org/2007/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    linkedin: <svg xmlns="http://www.w3.org/2007/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  };

  return (
    <a
      href={href} 
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-xl border border-foreground/10 flex items-center justify-center text-foreground/60 hover:bg-[#A8D0A6] hover:text-[#101827] transition-all duration-300 shadow-sm"
    >
      {icons[type]}
    </a>
  );
}

function FooterColumn({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h4 className="text-xs font-mono font-extrabold uppercase tracking-widest text-foreground/50">{title}</h4>
      <ul className="space-y-2.5">
        {children}
      </ul>
    </div>
  );
}

function FooterLink({ label, href }: { label: string, href: string }) {
  return (
    <li>
      <Link href={href} className="text-xs font-bold text-foreground/75 hover:text-foreground transition-colors flex items-center justify-between group py-0.5">
        <span>{label}</span>
        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-foreground" />
      </Link>
    </li>
  );
}

function ContactInfo({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex items-center gap-3 text-foreground group">
       <div className="w-8 h-8 rounded-lg bg-[#A8D0A6] flex items-center justify-center text-[#101827] shrink-0">
          {icon}
       </div>
       <span className="text-xs font-medium text-foreground/80 leading-tight">{label}</span>
    </div>
  );
}
