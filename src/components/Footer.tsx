"use client";

import Link from "next/link";
import Image from "next/image";
import { Waves, MessageCircle, ArrowUp, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background text-foreground pt-10 pb-4 font-heading border-t border-x border-foreground/15 rounded-t-[15px] overflow-hidden">
      <div className="container mx-auto px-2 max-w-[1400px] space-y-8">
        
        {/* 1. TOP GIANT BRAND TITLE WATERMARK */}
        <div className="w-full text-center overflow-hidden select-none pointer-events-none pb-4 border-b border-foreground/10">
           <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-[#A8D0A6]/40 leading-none whitespace-nowrap font-heading">
              AQUATIC NATURE
           </h1>
        </div>

        {/* 2. 4-COLUMN CONTENT LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* Col 1 (4 Cols): Brand Mark, Bio, Black Action Button & Social Badges */}
          <div className="lg:col-span-4 space-y-6">
             <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 transition-transform duration-300 hover:scale-105">
                  <Image src="/websitelogo/aquaticnature_logo.png" alt="Aquatic Nature Logo" fill className="object-contain" />
                </div>
                <span className="font-mono text-xs font-black uppercase tracking-[0.25em] text-[#A8D0A6]">
                   BHOPAL HEADQUARTERS
                </span>
             </div>

             <p className="text-foreground/80 text-xs font-mono font-semibold tracking-wider leading-relaxed max-w-sm">
                Integrated rural & sustainable development platform across Bundelkhand & 49+ districts in Central India.
             </p>

             {/* Action Pill Button */}
             <div>
                <a
                  href="https://wa.me/9107554481984"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#101827] text-white font-mono font-black text-xs hover:bg-black transition-all uppercase tracking-widest"
                >
                  <MessageCircle className="w-4 h-4 text-[#A8D0A6]" /> Plan / Advisory Chat
                </a>
             </div>

             {/* Circular Social Icons */}
             <div className="flex items-center gap-2.5 pt-1">
                <SocialLink type="instagram" href="https://www.instagram.com/aquaticnature2023?utm_source=qr&igsi=MWVvaXBzMG84aHZlbA==" />
                <SocialLink type="facebook" href="https://www.facebook.com/share/19R1qxJZ4K/" />
                <SocialLink type="linkedin" href="https://www.linkedin.com/in/aquatic-nature-private-limited-5931722b6?utm_source=share_via&utm_content=profile&utm_medium=member_android" />
                <SocialLink type="twitter" href="https://x.com/NatureAquatic28" />
                <SocialLink type="youtube" href="https://youtube.com/@aquaticnature_official?si=e0bMMJAdIzKu8pcc" />
             </div>
          </div>

          {/* Col 2 (3 Cols): ECOSYSTEM VERTICALS */}
          <div className="lg:col-span-3 space-y-4">
             <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                ECOSYSTEM VERTICALS
             </h4>
             <ul className="space-y-3 font-mono text-xs font-bold tracking-wider text-foreground/80">
                <li><Link href="/verticals" className="hover:text-[#A8D0A6] transition-colors">Aquacons Consultancy</Link></li>
                <li><Link href="/products/nariva" className="hover:text-[#A8D0A6] transition-colors">Nariva Foods</Link></li>
                <li><Link href="/products/mahima" className="hover:text-[#A8D0A6] transition-colors">Mahima ALF Enterprises</Link></li>
                <li><Link href="/products/aquaxtract" className="hover:text-[#A8D0A6] transition-colors">AquaXtract Waste-to-Wealth</Link></li>
                <li><Link href="/products/bio-inputs" className="hover:text-[#A8D0A6] transition-colors">Aquatic Bio Inputs</Link></li>
                <li><Link href="/products/aquacare" className="hover:text-[#A8D0A6] transition-colors">Aquatic AquaCare</Link></li>
             </ul>
          </div>

          {/* Col 3 (2 Cols): COMPANY NAVIGATION */}
          <div className="lg:col-span-2 space-y-4">
             <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                COMPANY
             </h4>
             <ul className="space-y-3 font-mono text-xs font-bold tracking-wider text-foreground/80">
                <li><Link href="/" className="hover:text-[#A8D0A6] transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-[#A8D0A6] transition-colors">About Us</Link></li>
                <li><Link href="/verticals" className="hover:text-[#A8D0A6] transition-colors">Our Verticals</Link></li>
                <li><Link href="/products" className="hover:text-[#A8D0A6] transition-colors">Products</Link></li>
                <li><Link href="/team" className="hover:text-[#A8D0A6] transition-colors">Leadership & Team</Link></li>
                <li><Link href="/network" className="hover:text-[#A8D0A6] transition-colors">Presence & Network</Link></li>
                <li><Link href="/contact" className="hover:text-[#A8D0A6] transition-colors">Contact Us</Link></li>
             </ul>
          </div>

          {/* Col 4 (3 Cols): CONTACT DETAILS */}
          <div className="lg:col-span-3 space-y-4">
             <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                CONTACT
             </h4>
             <div className="space-y-3 font-mono text-xs font-bold tracking-wider text-foreground/80 leading-relaxed">
                <p className="text-foreground">+91 755-4322241</p>
                <p className="text-foreground">info@aquaticnature.in / New Mail Id</p>
                <p className="text-foreground/70 normal-case font-sans text-xs font-semibold">
                   Regional Office: Shahpura Near Bansal Hospital , Bhopal 462016
                </p>
                <div className="pt-2">
                   <Link
                     href="/contact"
                     className="text-[11px] font-mono font-black text-[#A8D0A6] hover:underline uppercase tracking-widest"
                   >
                     View All Offices & Locations →
                   </Link>
                </div>
             </div>
          </div>

        </div>

        {/* 3. BOTTOM COPYRIGHT & DEVELOPER CREDIT BAR */}
        <div className="pt-4 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] font-bold text-foreground/60 tracking-wider">
           <p>© {currentYear} Aquatic Nature Private Limited. All rights reserved.</p>

           <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="https://www.softuitionitsolutions.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A8D0A6] hover:underline flex items-center gap-1 font-black"
              >
                Developed by Softuition IT Solutions <ArrowUpRight className="w-3 h-3" />
              </a>
              <span className="opacity-40">•</span>
              <span>Bhopal, MP</span>
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#101827] text-white hover:bg-black transition-all font-black uppercase"
              >
                 Top <ArrowUp className="w-3 h-3" />
              </button>
           </div>
        </div>

      </div>
    </footer>
  );
}

function SocialLink({ type, href }: { type: 'instagram' | 'facebook' | 'linkedin' | 'twitter' | 'youtube', href: string }) {
  const icons = {
    facebook: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    instagram: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    linkedin: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>,
    twitter: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>,
    youtube: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
  };

  return (
    <a
      href={href} 
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 rounded-full border border-foreground/20 flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all"
    >
      {icons[type]}
    </a>
  );
}
