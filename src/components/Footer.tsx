"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { Waves, MessageCircle, ArrowUp, ArrowUpRight, Palette } from "lucide-react";
import { useCollection } from "@/lib/useContent";

interface FooterLinkItem {
   label: string;
   href: string;
}

interface FooterSocialItem {
   type: "instagram" | "facebook" | "linkedin" | "twitter" | "youtube";
   href: string;
}

interface FooterContentDoc {
   logo?: { src: string; alt: string };
   headquartersLabel?: string;
   brandBio?: string;
   whatsappCta?: { label: string; href: string };
   contactHeading?: string;
   phone?: string;
   email?: string;
   address?: string;
   viewAllOfficesLabel?: string;
   viewAllOfficesHref?: string;
   watermarkText?: string;
   copyright?: string;
   developer?: { label: string; href: string };
   cityTag?: string;
}

/** Fallbacks = exact original inline data (kept verbatim for pixel-identical SSR/first paint). */
const footerCompanyFallback: FooterLinkItem[] = [
   { label: "Home", href: "/" },
   { label: "About Us", href: "/about" },
   { label: "Our Verticals", href: "/verticals" },
   { label: "Leadership & Team", href: "/team" },
   { label: "Contact Us", href: "/contact" },
];

const footerVerticalFallback: FooterLinkItem[] = [
   { label: "Nabard", href: "https://www.nabard.org/EngDefault.aspx" },
   { label: "National Fisheries Development Board", href: "https://nfdb.gov.in/" },
   { label: "Department of Animal Husbandary and Dairying", href: "https://dahd.gov.in/" },
   { label: "Khadi and Village Industries Commission", href: "https://www.kvic.gov.in/kvicres/index.php" },
   { label: "ICAR - CIFE", href: "https://www.cife.edu.in/" },
   { label: "Central Marine Fisheries Research Institute", href: "https://www.cmfri.org.in/" },
   { label: "ICAR - CIBA", href: "https://ciba.icar.gov.in/" },
   { label: "ICAR - CIFT", href: "https://www.cift.res.in/" },
   { label: "ICAR - CIFRI", href: "https://www.cifri.res.in/" },
   { label: "ICAR - CIFA", href: "https://cifa.nic.in/" },
   { label: "ICAR - DCFR", href: "https://www.dcfr.res.in/" },
   { label: "ICAR - NBFGR", href: "https://www.nbfgr.res.in/" },
   { label: "OFTRI", href: "https://www.oftri.org/" },
   { label: "MP Department of Fisheries", href: "https://dof.gov.in/documents/state-fisheries-profile/madhya-pradesh" },
   { label: "Department of Agriculture and Farmers Welfare", href: "https://agriwelfare.gov.in/" },
   { label: "Nanaji Deshmukh Veterinary Science University, Jabalpur", href: "https://www.ndvsu.org/index.php/departments/colleges-institutes-cl01/fishery-college-jabalpur" },
];

const socialFallback: FooterSocialItem[] = [
   { type: "instagram", href: "https://www.instagram.com/aquaticnature2023?utm_source=qr&igsi=MWVvaXBzMG84aHZlbA==" },
   { type: "facebook", href: "https://www.facebook.com/share/19R1qxJZ4K/" },
   { type: "linkedin", href: "https://www.linkedin.com/in/aquatic-nature-private-limited-5931722b6?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
   { type: "twitter", href: "https://x.com/NatureAquatic28" },
   { type: "youtube", href: "https://youtube.com/@aquaticnature_official?si=e0bMMJAdIzKu8pcc" },
];

const footerContentFallback: FooterContentDoc = {
   logo: { src: "/websitelogo/aquaticnature_logo.png", alt: "Aquatic Nature Logo" },
   headquartersLabel: "BHOPAL HEADQUARTERS",
   brandBio: "Integrated rural & sustainable development platform across Bundelkhand & 49+ districts in Central India.",
   whatsappCta: { label: "Plan / Advisory Chat", href: "https://wa.me/9107554481984" },
   contactHeading: "CONTACT",
   phone: "+91 755-4322241",
   email: "info@aquaticnature.in",
   address: "Regional Office: Shahpura Near Bansal Hospital , Bhopal 462016",
   viewAllOfficesLabel: "View All Offices & Locations →",
   viewAllOfficesHref: "/contact",
   watermarkText: "AQUATIC NATURE",
   copyright: "© {year} Aquatic Nature Private Limited. All rights reserved.",
   developer: { label: "Developed by Softuition IT Solutions", href: "https://www.softuitionitsolutions.com/" },
   cityTag: "Bhopal, MP",
};

interface SiteConfigDoc {
   logo?: { src?: string; alt?: string };
}

/** Fallback = the bundled default logo (kept for pixel-identical SSR/first paint). */
const siteConfigFallback: SiteConfigDoc = {
   logo: { src: "/websitelogo/aquaticnature_logo.png", alt: "Aquatic Nature Logo" },
};

export function Footer() {
   const [rawFooterCompanyLinks] = useCollection<FooterLinkItem>("navigation", { kind: "footerCompanyLink" }, footerCompanyFallback);
   const [rawFooterVerticalLinks] = useCollection<FooterLinkItem>("navigation", { kind: "footerVerticalLink" }, footerVerticalFallback);
   const footerCompanyLinks = rawFooterCompanyLinks.filter((l) => !l.href?.startsWith("/products") && l.href !== "/network");
   const footerVerticalLinks = rawFooterVerticalLinks;
   const [socialLinks] = useCollection<FooterSocialItem>("navigation", { kind: "socialLink" }, socialFallback);
   const [footerContentDocs] = useCollection<FooterContentDoc>("navigation", { kind: "footerContent" }, [footerContentFallback]);
   const [siteConfigDocs] = useCollection<SiteConfigDoc>("siteConfig", {}, [siteConfigFallback]);
   const siteConfig = siteConfigDocs[0] ?? siteConfigFallback;
   const fc = footerContentDocs[0] ?? footerContentFallback;
   // The Site Config logo is the single source of truth for the brand mark —
   // it wins over the legacy footerContent logo and the bundled fallback.
   const footerLogoSrc = siteConfig.logo?.src ?? fc.logo?.src ?? "/websitelogo/aquaticnature_logo.png";
   const footerLogoAlt = siteConfig.logo?.alt ?? fc.logo?.alt ?? "Aquatic Nature Logo";
   const copyrightParts = (fc.copyright ?? "© {year} Aquatic Nature Private Limited. All rights reserved.").split("{year}");
   const [brandTheme, setBrandTheme] = useState<"blue" | "sage">("blue");

   useEffect(() => {
      try {
         const saved = localStorage.getItem("aquaticnature-brand-theme-v2");
         const active =
            saved === "sage" || document.documentElement.getAttribute("data-brand-theme") === "sage"
               ? "sage"
               : "blue";
         setBrandTheme(active);
      } catch {
         // ignore storage errors
      }
   }, []);

   const toggleBrandTheme = () => {
      const next = brandTheme === "blue" ? "sage" : "blue";
      setBrandTheme(next);
      if (next === "sage") {
         document.documentElement.setAttribute("data-brand-theme", "sage");
      } else {
         document.documentElement.removeAttribute("data-brand-theme");
      }
      try {
         localStorage.setItem("aquaticnature-brand-theme-v2", next);
      } catch {
         // ignore storage errors
      }
   };

   const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
   };

   return (
      <footer className="bg-background text-foreground pt-10 pb-4 font-heading border-t border-x border-foreground/15 rounded-t-[15px] overflow-hidden">
         <div className="container mx-auto px-2 max-w-[1400px] space-y-8">

            {/* 1. TOP GIANT BRAND TITLE WATERMARK */}
            <div className="w-full text-center overflow-hidden select-none pointer-events-none pb-4 border-b border-foreground/10">
               <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-brand-primary/40 leading-none whitespace-nowrap font-heading">
                  {fc.watermarkText}
               </h1>
            </div>

            {/* 2. 4-COLUMN CONTENT LAYOUT */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">

               {/* Col 1 (3 Cols): Brand Mark, Bio, Black Action Button & Social Badges */}
               <div className="lg:col-span-3 space-y-6">
                  <div className="flex items-center gap-3">
                     <div className="relative w-10 h-10 transition-transform duration-300 hover:scale-105">
                        <Image src={footerLogoSrc} alt={footerLogoAlt} fill className="object-contain" />
                     </div>
                     <span className="font-mono text-xs font-black uppercase tracking-[0.25em] text-brand-primary">
                        {fc.headquartersLabel}
                     </span>
                  </div>

                  <p className="text-foreground/80 text-xs font-mono font-semibold tracking-wider leading-relaxed max-w-sm">
                     {fc.brandBio}
                  </p>

                  {/* Action Pill Button */}
                  <div>
                     <a
                        href={fc.whatsappCta?.href ?? "https://wa.me/9107554481984"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-brand-dark text-white font-mono font-black text-xs hover:bg-black transition-all uppercase tracking-widest"
                     >
                        <MessageCircle className="w-4 h-4 text-brand-primary" /> {fc.whatsappCta?.label ?? "Plan / Advisory Chat"}
                     </a>
                  </div>

                  {/* Circular Social Icons */}
                  <div className="flex items-center gap-2.5 pt-1">
                     {socialLinks.map((s) => (
                        <SocialLink key={s.type} type={s.type} href={s.href} />
                     ))}
                  </div>
               </div>

               {/* Col 2 (4 Cols): IMPORTANT LINKS */}
               <div className="lg:col-span-4 space-y-4">
                  <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                     IMPORTANT LINKS
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 font-mono text-[11px] font-bold tracking-wide text-foreground/80">
                     {footerVerticalLinks.map((link) => {
                        const isExternal = /^https?:\/\//i.test(link.href);
                        return (
                           <li key={`${link.label}-${link.href}`}>
                              {isExternal ? (
                                 <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-brand-primary transition-colors inline-flex items-start gap-1 leading-snug"
                                 >
                                    <span>{link.label}</span>
                                 </a>
                              ) : (
                                 <Link href={link.href} className="hover:text-brand-primary transition-colors leading-snug">
                                    {link.label}
                                 </Link>
                              )}
                           </li>
                        );
                     })}
                  </ul>
               </div>

               {/* Col 3 (2 Cols): COMPANY NAVIGATION */}
               <div className="lg:col-span-2 space-y-4">
                  <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                     COMPANY
                  </h4>
                  <ul className="space-y-3 font-mono text-xs font-bold tracking-wider text-foreground/80">
                     {footerCompanyLinks.map((link) => (
                        <li key={link.href}>
                           <Link href={link.href} className="hover:text-brand-primary transition-colors">{link.label}</Link>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Col 4 (3 Cols): CONTACT DETAILS */}
               <div className="lg:col-span-3 space-y-4">
                  <h4 className="text-xs font-mono font-black uppercase tracking-[0.25em] text-foreground/50">
                     {fc.contactHeading}
                  </h4>
                  <div className="space-y-3 font-mono text-xs font-bold tracking-wider text-foreground/80 leading-relaxed">
                     <p className="text-foreground">{fc.phone}</p>
                     <p className="text-foreground">{fc.email}</p>
                     <p className="text-foreground/70 normal-case font-sans text-xs font-semibold">
                        {fc.address}
                     </p>
                     <div className="pt-2">
                        <Link
                           href={fc.viewAllOfficesHref ?? "/contact"}
                           className="text-[11px] font-mono font-black text-brand-primary hover:underline uppercase tracking-widest"
                        >
                           {fc.viewAllOfficesLabel}
                        </Link>
                     </div>
                  </div>
               </div>

            </div>

            {/* 3. BOTTOM COPYRIGHT & DEVELOPER CREDIT BAR */}
            <div className="pt-4 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] font-bold text-foreground/60 tracking-wider">
               <p>
                  {copyrightParts[0]}
                  <Suspense fallback={null}><CopyrightYear /></Suspense>
                  {copyrightParts[1] ?? ""}
               </p>

               <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  <a
                     href={fc.developer?.href ?? "https://www.softuitionitsolutions.com/"}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="text-brand-primary hover:underline flex items-center gap-1 font-black"
                  >
                     {fc.developer?.label ?? "Developed by Softuition IT Solutions"} <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <span className="opacity-40">•</span>
                  <span>{fc.cityTag}</span>
                  <button
                     type="button"
                     onClick={toggleBrandTheme}
                     title="Switch accent color between Blue (#1b3c8e) and Sage Green"
                     className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-foreground/15 bg-card text-foreground hover:border-brand-primary transition-all font-black uppercase text-[10px]"
                  >
                     <Palette className="w-3 h-3 text-brand-primary" />
                     <span
                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: brandTheme === "blue" ? "#1b3c8e" : "#A8D0A6" }}
                     />
                     <span>{brandTheme === "blue" ? "Theme: Blue" : "Theme: Sage"}</span>
                  </button>
                  <button
                     onClick={scrollToTop}
                     className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-dark text-white hover:bg-black transition-all font-black uppercase"
                  >
                     Top <ArrowUp className="w-3 h-3" />
                  </button>
               </div>
            </div>

         </div>
      </footer>
   );
}

function CopyrightYear() {
   // Isolated behind <Suspense> so Next 16 (cacheComponents) does not run
   // `new Date()` while prerendering static pages (e.g. /_not-found).
   return <>{new Date().getFullYear()}</>;
}

function SocialLink({ type, href }: { type: 'instagram' | 'facebook' | 'linkedin' | 'twitter' | 'youtube', href: string }) {
   const icons = {
      facebook: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
      instagram: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>,
      linkedin: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>,
      twitter: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>,
      youtube: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg>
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
