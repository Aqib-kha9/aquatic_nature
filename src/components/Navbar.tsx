"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Waves, Menu, X, PhoneCall, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/#about" },
  { title: "Our Ecosystem", href: "/#ecosystem" },
  { title: "Our Team", href: "/#team" },
  { title: "Projects & Programs", href: "/#projects" },
  { title: "Media & Gallery", href: "/#gallery" },
  { title: "Career / Join Us", href: "/#career" },
  { title: "Contact Us", href: "/#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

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

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-background/85 backdrop-blur-xl border-foreground/10 h-16 shadow-sm text-foreground"
          : "bg-transparent border-transparent h-18 text-white"
      )}
    >
      <div className="container mx-auto px-2 sm:px-4 lg:px-6 h-full flex items-center justify-between max-w-[1400px]">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-[#A8D0A6] flex items-center justify-center text-[#101827] transition-transform group-hover:scale-105 shadow-md">
            <Waves className="h-5 w-5 stroke-[2]" />
          </div>
          <div className="flex flex-col">
            <span
              className={cn(
                "font-heading text-sm sm:text-base font-black tracking-tight block whitespace-nowrap transition-colors leading-none",
                isScrolled ? "text-foreground" : "text-white"
              )}
            >
              AQUATIC NATURE
            </span>
            <span
              className={cn(
                "text-[9px] font-bold tracking-widest uppercase opacity-80 transition-colors",
                isScrolled ? "text-foreground/60" : "text-[#87CEFA]"
              )}
            >
              PVT. LTD.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex xl:items-center xl:gap-1 absolute left-1/2 -translate-x-1/2">
          <NavigationMenu>
            <NavigationMenuList className="gap-0.5">
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.title}>
                  <NavigationMenuLink
                    href={link.href}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "bg-transparent text-[10px] font-extrabold tracking-wider uppercase rounded-full transition-colors h-9 px-3",
                      isScrolled
                        ? "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {link.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/#contact">
            <Button
              variant="outline"
              className={cn(
                "font-black px-5 h-9 text-[10px] tracking-widest uppercase rounded-full transition-all",
                isScrolled
                  ? "border-foreground/10 hover:bg-foreground/5 text-foreground"
                  : "border-white/40 hover:bg-white/10 text-white bg-transparent hover:text-white"
              )}
            >
              Contact Us <PhoneCall className="ml-2 h-3 w-3 opacity-70" />
            </Button>
          </Link>
          <Link href="/#career">
            <Button
              className="bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black px-6 h-9 text-[10px] tracking-widest uppercase rounded-full transition-transform hover:scale-105 shadow-lg shadow-[#A8D0A6]/20"
            >
              Join Us <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className={cn(
            "inline-flex items-center justify-center p-2 xl:hidden rounded-full transition-colors",
            isScrolled
              ? "text-foreground hover:bg-foreground/5"
              : "text-white hover:bg-white/10"
          )}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="h-5 w-5 stroke-[2]" /> : <Menu className="h-5 w-5 stroke-[2]" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden border-t border-foreground/10 bg-background text-foreground overflow-hidden shadow-2xl"
          >
            <div className="space-y-0 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="block px-6 py-3.5 text-xs font-black tracking-widest uppercase text-foreground/80 border-b border-foreground/5 hover:bg-foreground/5 transition-colors rounded-xl mx-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.title}
                </Link>
              ))}

              <div className="grid grid-cols-2 gap-3 mt-6 px-4 pb-4">
                <Link href="/#contact" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full border-foreground/15 text-foreground font-black py-5 rounded-full text-[10px] tracking-widest uppercase"
                  >
                    Contact Us
                  </Button>
                </Link>
                <Link href="/#career" onClick={() => setIsOpen(false)}>
                  <Button
                    className="w-full bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black py-5 rounded-full text-[10px] tracking-widest uppercase shadow-xl"
                  >
                    Join Us
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
