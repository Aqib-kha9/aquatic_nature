"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Waves, Menu, X, PhoneCall, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCollection } from "@/lib/useContent";

interface NavLinkItem {
  id: string;
  title: string;
  href: string;
}

/** Fallback = exact original inline data (kept verbatim for pixel-identical SSR/first paint). */
const navLinksFallback: NavLinkItem[] = [
  { id: "01", title: "Home", href: "/" },
  { id: "02", title: "About Us", href: "/about" },
  { id: "03", title: "Our Verticals", href: "/verticals" },
  { id: "04", title: "Products", href: "/products" },
  { id: "05", title: "Leadership & Team", href: "/team" },
  { id: "06", title: "Presence & Network", href: "/network" },
  { id: "07", title: "Gallery", href: "/gallery" },
  { id: "08", title: "Careers", href: "/careers" },
];

interface SiteConfigDoc {
  logo?: { src?: string; alt?: string };
}

/** Fallback = the bundled default logo (kept for pixel-identical SSR/first paint). */
const siteConfigFallback: SiteConfigDoc = {
  logo: { src: "/websitelogo/aquaticnature_logo.png", alt: "Aquatic Nature Logo" },
};

export function Navbar() {
  const pathname = usePathname();
  const [navLinks] = useCollection<NavLinkItem>("navigation", { kind: "navLink" }, navLinksFallback);
  const [siteConfigDocs] = useCollection<SiteConfigDoc>("siteConfig", {}, [siteConfigFallback]);
  const siteConfig = siteConfigDocs[0] ?? siteConfigFallback;
  const logoSrc = siteConfig.logo?.src ?? "/websitelogo/aquaticnature_logo.png";
  const logoAlt = siteConfig.logo?.alt ?? "Aquatic Nature Logo";
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  const isHome = pathname === "/";
  const isSolidNav = !isHome || isScrolled;

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lock background scroll when mobile menu is active
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 border-b",
          isSolidNav
            ? "bg-background/90 backdrop-blur-xl border-foreground/10 h-16 shadow-sm text-foreground"
            : "bg-transparent border-transparent h-18 text-white"
        )}
      >
        <div className="container mx-auto px-5 sm:px-6 lg:px-3 h-full flex items-center justify-between max-w-[1400px]">

          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-3 group transition-all duration-300"
          >
            <div className="relative w-40 h-8 sm:w-48 sm:h-8 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={logoSrc}
                alt={logoAlt}
                fill 
                className={cn(
                  "object-contain object-left",
                  !isSolidNav && "drop-shadow-[0_0_15px_rgba(255,255,255,1)]"
                )} 
                priority 
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex xl:items-center xl:gap-0.5 absolute left-[48%] 2xl:left-1/2 -translate-x-1/2">
            <NavigationMenu>
              <NavigationMenuList className="gap-0.5">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                  <NavigationMenuItem key={link.title}>
                    <NavigationMenuLink
                      href={link.href}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent text-[10px] font-extrabold tracking-wider uppercase transition-colors h-9 px-1.5 2xl:px-2.5",
                        isActive ? "text-[#A8D0A6] font-black rounded-full" : 
                        isSolidNav
                          ? "rounded-full text-foreground/80 hover:text-foreground hover:bg-foreground/5"
                          : "rounded-full text-white/80 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {link.title}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact">
              <Button
                variant="outline"
                className={cn(
                  "font-black px-5 h-9 text-[10px] tracking-widest uppercase rounded-full transition-all",
                  isSolidNav
                    ? "border-foreground/10 hover:bg-foreground/5 text-foreground"
                    : "border-white/40 hover:bg-white/10 text-white bg-transparent hover:text-white"
                )}
              >
                Contact Us <PhoneCall className="ml-2 h-3 w-3 opacity-70" />
              </Button>
            </Link>
            <Link href="/careers">
              <Button
                className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black px-6 h-9 text-[10px] tracking-widest uppercase rounded-full transition-transform hover:scale-105 shadow-lg shadow-[#A8D0A6]/20"
              >
                Join Us <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </div>

          {/* Mobile Nav Toggle Button */}
          <button
            className={cn(
              "inline-flex items-center justify-center p-2.5 xl:hidden rounded-full transition-all active:scale-95",
              isSolidNav
                ? "text-foreground hover:bg-foreground/5"
                : "text-white hover:bg-white/10"
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6 stroke-[2]" /> : <Menu className="h-6 w-6 stroke-[2]" />}
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Overlay Menu matching website section background */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-background text-foreground flex flex-col justify-between p-6 sm:p-8 xl:hidden overflow-y-auto"
          >
            {/* Header inside Mobile Drawer */}
            <div className="flex items-center justify-between pb-6 border-b border-foreground/10 shrink-0">
              <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                <div className="relative w-40 h-8 sm:w-48 sm:h-8 transition-transform duration-300 hover:scale-105">
                  <Image src={logoSrc} alt={logoAlt} fill className="object-contain object-left" priority />
                </div>
              </Link>

              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full bg-foreground/5 border border-foreground/10 text-foreground flex items-center justify-center hover:bg-foreground/10 transition-all active:scale-95"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Staggered Animated Nav Links */}
            <div className="py-6 space-y-1.5 my-auto">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                <motion.div
                  key={link.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 + 0.05, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "group flex items-center justify-between py-3.5 px-4 rounded-2xl transition-all duration-300",
                      isActive ? "bg-foreground/5" : "hover:bg-foreground/5 border border-transparent hover:border-foreground/10"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span className={cn("font-mono text-xs font-bold transition-colors", isActive ? "text-[#A8D0A6]" : "text-foreground/50 group-hover:text-foreground")}>
                        {link.id}
                      </span>
                      <span className={cn("font-heading text-base sm:text-lg font-black tracking-tight transition-colors", isActive ? "text-[#A8D0A6]" : "text-foreground/90 group-hover:text-foreground")}>
                        {link.title}
                      </span>
                    </div>
                    <ArrowUpRight className={cn("h-4 w-4 transition-all", isActive ? "text-[#A8D0A6] translate-x-0.5 -translate-y-0.5" : "text-foreground/30 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5")} />
                  </Link>
                </motion.div>
                );
              })}
            </div>

            {/* Footer Action Buttons & Info */}
            <div className="pt-6 border-t border-foreground/10 space-y-4 shrink-0">
              <div className="grid grid-cols-2 gap-3">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full border-foreground/20 hover:bg-foreground/5 text-foreground font-black py-5 rounded-full text-[10px] sm:text-[11px] tracking-widest uppercase bg-transparent"
                  >
                    Contact Us <PhoneCall className="ml-2 h-3.5 w-3.5 text-foreground/70" />
                  </Button>
                </Link>
                <Link href="/careers" onClick={() => setIsOpen(false)}>
                  <Button
                    className="w-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black py-5 rounded-full text-[10px] sm:text-[11px] tracking-widest uppercase shadow-md"
                  >
                    Join Us <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>

              {/* Tagline / Subtitle Badge */}
              <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-foreground/60 tracking-wider uppercase pt-1">
                <Sparkles className="h-3 w-3 text-[#A8D0A6]" />
                <span>Sustainable Aquaculture & Rural Ecosystem</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

