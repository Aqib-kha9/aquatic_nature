"use client";

import Link from "next/link";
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
           <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-[#A8D0A6]/40 leading-none whitespace-nowrap font-heading">
              AQUATIC NATURE
           </h1>
        </div>

        {/* 2. 4-COLUMN CONTENT LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* Col 1 (4 Cols): Brand Mark, Bio, Black Action Button & Social Badges */}
          <div className="lg:col-span-4 space-y-6">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#A8D0A6] flex items-center justify-center text-[#101827]">
                   <Waves className="h-5 w-5 stroke-[2.2]" />
                </div>
                <span className="font-mono text-xs font-black uppercase tracking-[0.25em] text-[#A8D0A6]">
                   BHOPAL HEADQUARTERS
                </span>
             </div>

             <p className="text-foreground/80 text-xs font-mono font-semibold uppercase tracking-wider leading-relaxed max-w-sm">
                INTEGRATED RURAL & SUSTAINABLE DEVELOPMENT PLATFORM ACROSS BUNDELKHAND & 49+ DISTRICTS IN CENTRAL INDIA.
             </p>

             {/* Action Pill Button */}
             <div>
                <a
                  href="https://wa.me/9107554481984"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#101827] text-white font-mono font-black text-xs hover:bg-black transition-all uppercase tracking-widest"
                >
                  <MessageCircle className="w-4 h-4 text-[#A8D0A6]" /> PLAN / ADVISORY CHAT
                </a>
             </div>

             {/* Circular Social Icons */}
             <div className="flex items-center gap-2.5 pt-1">
                <SocialLink type="instagram" href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" />
                <SocialLink type="facebook" href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" />
                <SocialLink type="linkedin" href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA" />
             </div>
          </div>

          {/* Col 2 (3 Cols): ECOSYSTEM VERTICALS */}
          <div className="lg:col-span-3 space-y-4">
             <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                ECOSYSTEM VERTICALS
             </h4>
             <ul className="space-y-3 font-mono text-xs font-bold uppercase tracking-wider text-foreground/80">
                <li><Link href="/#ecosystem" className="hover:text-[#A8D0A6] transition-colors">AQUACONS CONSULTANCY</Link></li>
                <li><Link href="/#ecosystem" className="hover:text-[#A8D0A6] transition-colors">AQUATIC AGRIX TRAINING</Link></li>
                <li><Link href="/#ecosystem" className="hover:text-[#A8D0A6] transition-colors">AQUATIC BIO INPUT</Link></li>
                <li><Link href="/#ecosystem" className="hover:text-[#A8D0A6] transition-colors">AQUATIC AQUACARE</Link></li>
                <li><Link href="/#ecosystem" className="hover:text-[#A8D0A6] transition-colors">MAHIMA ALF ENTERPRISES</Link></li>
                <li><Link href="/#ecosystem" className="hover:text-[#A8D0A6] transition-colors">AQUATIC FINANCE DEVELOPMENT</Link></li>
             </ul>
          </div>

          {/* Col 3 (2 Cols): COMPANY NAVIGATION */}
          <div className="lg:col-span-2 space-y-4">
             <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                COMPANY
             </h4>
             <ul className="space-y-3 font-mono text-xs font-bold uppercase tracking-wider text-foreground/80">
                <li><Link href="/" className="hover:text-[#A8D0A6] transition-colors">HOME</Link></li>
                <li><Link href="/#about" className="hover:text-[#A8D0A6] transition-colors">ABOUT US</Link></li>
                <li><Link href="/#team" className="hover:text-[#A8D0A6] transition-colors">OUR TEAM</Link></li>
                <li><Link href="/#projects" className="hover:text-[#A8D0A6] transition-colors">PROJECTS & PROGRAMS</Link></li>
                <li><Link href="/#gallery" className="hover:text-[#A8D0A6] transition-colors">MEDIA & GALLERY</Link></li>
                <li><Link href="/#career" className="hover:text-[#A8D0A6] transition-colors">CAREER / JOIN US</Link></li>
                <li><Link href="/#faq" className="hover:text-[#A8D0A6] transition-colors">FAQS</Link></li>
             </ul>
          </div>

          {/* Col 4 (3 Cols): CONTACT DETAILS */}
          <div className="lg:col-span-3 space-y-4">
             <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                CONTACT
             </h4>
             <div className="space-y-3 font-mono text-xs font-bold uppercase tracking-wider text-foreground/80 leading-relaxed">
                <p className="text-foreground">+91 0755-4481984</p>
                <p className="text-foreground">SUPPORT@AQUATICNATURE.IN</p>
                <p className="text-foreground/70 normal-case font-sans text-xs font-semibold">
                   TYAGI BHAWAN 4-A ASHOKA GARDEN, NEAR AXIS BANK RAISEN ROAD, BHOPAL, MADHYA PRADESH 462023
                </p>
                <div className="pt-2">
                   <a
                     href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="text-[11px] font-mono font-black text-[#A8D0A6] hover:underline uppercase tracking-widest"
                   >
                     GOOGLE MAP LOCATION →
                   </a>
                </div>
             </div>
          </div>

        </div>

        {/* 3. BOTTOM COPYRIGHT & DEVELOPER CREDIT BAR */}
        <div className="pt-4 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] font-bold text-foreground/60 uppercase tracking-wider">
           <p>© {currentYear} AQUATIC NATURE PRIVATE LIMITED. ALL RIGHTS RESERVED.</p>

           <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="https://www.softuitionitsolutions.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A8D0A6] hover:underline flex items-center gap-1 font-black"
              >
                DEVELOPED BY SOFTUITION IT SOLUTIONS <ArrowUpRight className="w-3 h-3" />
              </a>
              <span className="opacity-40">•</span>
              <span>BHOPAL, MP</span>
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#101827] text-white hover:bg-black transition-all font-black"
              >
                 TOP <ArrowUp className="w-3 h-3" />
              </button>
           </div>
        </div>

      </div>
    </footer>
  );
}

function SocialLink({ type, href }: { type: 'instagram' | 'facebook' | 'linkedin', href: string }) {
  const icons = {
    facebook: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    instagram: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    linkedin: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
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
