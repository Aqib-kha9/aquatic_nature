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
import { Waves, Menu, X, PhoneCall, ArrowRight, ArrowUpRight, Sparkles, ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCollection } from "@/lib/useContent";
import { VERTICAL_NAV_GROUPS } from "@/data/verticalDetails";
import { blogCategories as fallbackBlogCategories } from "@/lib/deep-seed/blogs";

interface NavLinkItem {
  id: string;
  title: string;
  href: string;
}

interface BlogNavDoc {
  id?: string;
  kind?: string;
  categories?: string[];
  category?: string;
  title?: string;
}

const blogNavFallback: BlogNavDoc[] = [
  {
    id: "blog-directory",
    kind: "blogDirectory",
    categories: fallbackBlogCategories,
  },
];

/** Fallback = exact original inline data (kept verbatim for pixel-identical SSR/first paint). */
const navLinksFallback: NavLinkItem[] = [
  { id: "01", title: "Home", href: "/" },
  { id: "02", title: "About Us", href: "/about" },
  { id: "03", title: "Our Verticals", href: "/verticals" },
  { id: "04", title: "Blogs", href: "/blogs" },
  { id: "05", title: "Careers", href: "/careers" },
];

const ABOUT_NAV_ITEMS = [
  {
    title: "About Us",
    desc: "Company overview, vision, mission & certifications",
    href: "/about",
  },
  {
    title: "Team",
    desc: "Executive leadership, operations & regional specialists",
    href: "/team",
  },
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
  const [rawNavLinks] = useCollection<NavLinkItem>("navigation", { kind: "navLink" }, navLinksFallback);
  const navLinks = rawNavLinks
    .filter(
      (link) => !link.href?.startsWith("/products") && link.href !== "/team" && link.href !== "/network"
    )
    .map((link) =>
      link.href === "/gallery" ? { ...link, title: "Blogs", href: "/blogs" } : link
    );
  const [blogDocs] = useCollection<BlogNavDoc>("blogs", undefined, blogNavFallback);
  const blogCategories = React.useMemo(() => {
    const dir = blogDocs.find((d) => d.kind === "blogDirectory");
    const set = new Set<string>();
    for (const c of dir?.categories ?? []) {
      const clean = c.trim();
      if (clean && clean.toLowerCase() !== "all") set.add(clean);
    }
    for (const d of blogDocs) {
      if (d.kind === "blogDirectory") continue;
      const clean = (d.category ?? "").trim();
      if (clean && clean.toLowerCase() !== "all") set.add(clean);
    }
    return Array.from(set);
  }, [blogDocs]);
  const blogDropdownItems = React.useMemo(() => {
    const categoryLinks = blogCategories.map((cat) => ({
      label: cat,
      href: `/blogs?category=${encodeURIComponent(cat)}`,
      isGallery: false,
    }));
    const galleryItem = { label: "Gallery", href: "/gallery", isGallery: true };
    const insertAt = Math.min(2, categoryLinks.length);
    return [
      ...categoryLinks.slice(0, insertAt),
      galleryItem,
      ...categoryLinks.slice(insertAt),
    ];
  }, [blogCategories]);
  const [siteConfigDocs] = useCollection<SiteConfigDoc>("siteConfig", {}, [siteConfigFallback]);
  const siteConfig = siteConfigDocs[0] ?? siteConfigFallback;
  const logoSrc = siteConfig.logo?.src ?? "/websitelogo/aquaticnature_logo.png";
  const logoAlt = siteConfig.logo?.alt ?? "Aquatic Nature Logo";
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = React.useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = React.useState(false);
  const [blogsMenuOpen, setBlogsMenuOpen] = React.useState(false);
  const [mobileBlogsOpen, setMobileBlogsOpen] = React.useState(false);
  const [verticalsMenuOpen, setVerticalsMenuOpen] = React.useState(false);
  const [activeVerticalGroupId, setActiveVerticalGroupId] = React.useState(VERTICAL_NAV_GROUPS[0].id);
  const [mobileVerticalsOpen, setMobileVerticalsOpen] = React.useState(false);
  const [mobileGroupId, setMobileGroupId] = React.useState<string | null>(null);
  const aboutCloseTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const blogsCloseTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeVerticalGroup =
    VERTICAL_NAV_GROUPS.find((g) => g.id === activeVerticalGroupId) ?? VERTICAL_NAV_GROUPS[0];

  const openAboutMenu = () => {
    if (aboutCloseTimerRef.current) clearTimeout(aboutCloseTimerRef.current);
    setVerticalsMenuOpen(false);
    setBlogsMenuOpen(false);
    setAboutMenuOpen(true);
  };

  const scheduleCloseAboutMenu = () => {
    if (aboutCloseTimerRef.current) clearTimeout(aboutCloseTimerRef.current);
    aboutCloseTimerRef.current = setTimeout(() => setAboutMenuOpen(false), 140);
  };

  const openBlogsMenu = () => {
    if (blogsCloseTimerRef.current) clearTimeout(blogsCloseTimerRef.current);
    setAboutMenuOpen(false);
    setVerticalsMenuOpen(false);
    setBlogsMenuOpen(true);
  };

  const scheduleCloseBlogsMenu = () => {
    if (blogsCloseTimerRef.current) clearTimeout(blogsCloseTimerRef.current);
    blogsCloseTimerRef.current = setTimeout(() => setBlogsMenuOpen(false), 140);
  };

  const openVerticalsMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setAboutMenuOpen(false);
    setBlogsMenuOpen(false);
    setVerticalsMenuOpen(true);
  };

  const scheduleCloseVerticalsMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setVerticalsMenuOpen(false), 140);
  };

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
                  const isAbout = link.href === "/about";
                  const isVerticals = link.href === "/verticals";
                  const isBlogs = link.href === "/blogs";
                  const isActive = isAbout
                    ? pathname.startsWith("/about") || pathname.startsWith("/team")
                    : isBlogs
                    ? pathname.startsWith("/blogs") || pathname.startsWith("/gallery")
                    : pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

                  if (isAbout) {
                    return (
                      <NavigationMenuItem
                        key={link.title}
                        className="relative"
                        onMouseEnter={openAboutMenu}
                        onMouseLeave={scheduleCloseAboutMenu}
                      >
                        <button
                          type="button"
                          onClick={() => setAboutMenuOpen((v) => !v)}
                          aria-expanded={aboutMenuOpen}
                          className={cn(
                            navigationMenuTriggerStyle(),
                            "bg-transparent text-[10px] font-extrabold tracking-wider uppercase transition-colors h-9 px-1.5 2xl:px-2.5 inline-flex items-center gap-1",
                            isActive
                              ? "text-brand-primary font-black rounded-full"
                              : isSolidNav
                              ? "rounded-full text-foreground/80 hover:text-foreground hover:bg-foreground/5"
                              : "rounded-full text-white/80 hover:text-white hover:bg-white/10"
                          )}
                        >
                          <span>{link.title}</span>
                          <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", aboutMenuOpen && "rotate-180")} />
                        </button>

                        <AnimatePresence>
                          {aboutMenuOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              transition={{ duration: 0.16 }}
                              onMouseEnter={openAboutMenu}
                              onMouseLeave={scheduleCloseAboutMenu}
                              className="absolute left-0 top-full mt-2 w-[300px] rounded-[16px] border border-foreground/15 bg-card text-card-foreground shadow-2xl p-2.5 z-[80] space-y-1.5"
                              style={{ backgroundColor: "var(--card)" }}
                            >
                              {ABOUT_NAV_ITEMS.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setAboutMenuOpen(false)}
                                  className="flex items-center justify-between gap-3 p-3 rounded-[11px] border border-foreground/10 bg-background/60 hover:border-brand-primary hover:bg-brand-primary/15 transition-all group"
                                >
                                  <div>
                                    <p className="text-xs font-black text-foreground group-hover:text-brand-text dark:group-hover:text-brand-primary">
                                      {item.title}
                                    </p>
                                    <p className="text-[10px] text-foreground/60 font-medium leading-snug">
                                      {item.desc}
                                    </p>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-foreground/40 group-hover:text-brand-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </NavigationMenuItem>
                    );
                  }

                  if (isVerticals) {
                    return (
                      <NavigationMenuItem
                        key={link.title}
                        className="relative"
                        onMouseEnter={openVerticalsMenu}
                        onMouseLeave={scheduleCloseVerticalsMenu}
                      >
                        <button
                          type="button"
                          onClick={() => setVerticalsMenuOpen((v) => !v)}
                          aria-expanded={verticalsMenuOpen}
                          className={cn(
                            navigationMenuTriggerStyle(),
                            "bg-transparent text-[10px] font-extrabold tracking-wider uppercase transition-colors h-9 px-1.5 2xl:px-2.5 inline-flex items-center gap-1",
                            isActive
                              ? "text-brand-primary font-black rounded-full"
                              : isSolidNav
                              ? "rounded-full text-foreground/80 hover:text-foreground hover:bg-foreground/5"
                              : "rounded-full text-white/80 hover:text-white hover:bg-white/10"
                          )}
                        >
                          <span>{link.title}</span>
                          <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", verticalsMenuOpen && "rotate-180")} />
                        </button>

                        <AnimatePresence>
                          {verticalsMenuOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              transition={{ duration: 0.18 }}
                              onMouseEnter={openVerticalsMenu}
                              onMouseLeave={scheduleCloseVerticalsMenu}
                              className="fixed left-1/2 -translate-x-1/2 top-16 w-[660px] max-w-[92vw] rounded-[18px] border border-foreground/15 bg-card text-card-foreground shadow-2xl p-4 z-[80]"
                              style={{ backgroundColor: "var(--card)" }}
                            >
                              <div className="grid grid-cols-12 gap-4">
                                {/* Left: 5 Vertical Categories */}
                                <div className="col-span-5 border-r border-foreground/10 pr-3 space-y-1">
                                  <span className="text-[9px] font-mono font-black uppercase tracking-[0.2em] text-foreground/45 px-2.5 block pb-1">
                                    Vertical Categories
                                  </span>
                                  {VERTICAL_NAV_GROUPS.map((grp) => {
                                    const isSelected = grp.id === activeVerticalGroup.id;
                                    return (
                                      <button
                                        key={grp.id}
                                        type="button"
                                        onMouseEnter={() => setActiveVerticalGroupId(grp.id)}
                                        onClick={() => setActiveVerticalGroupId(grp.id)}
                                        className={cn(
                                          "w-full text-left px-3 py-2.5 rounded-[10px] transition-all flex items-center justify-between gap-2",
                                          isSelected
                                            ? "bg-brand-primary text-brand-on-primary shadow-sm"
                                            : "hover:bg-foreground/5 text-foreground/85"
                                        )}
                                      >
                                        <span className="text-xs font-black tracking-tight leading-snug">
                                          {grp.label}
                                        </span>
                                        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Right: Nested Verticals & Sub-pages */}
                                <div className="col-span-7 flex flex-col justify-between space-y-3">
                                  <div className="space-y-2">
                                    <div className="px-1">
                                      <span className="text-[9px] font-mono font-black uppercase tracking-[0.2em] text-brand-primary block">
                                        {activeVerticalGroup.label}
                                      </span>
                                      <p className="text-[11px] text-foreground/55 font-medium">
                                        {activeVerticalGroup.description}
                                      </p>
                                    </div>

                                    <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                                      {activeVerticalGroup.items.map((item) => (
                                        <div key={item.slug} className="space-y-1.5">
                                          <Link
                                            href={item.href}
                                            onClick={() => setVerticalsMenuOpen(false)}
                                            className="flex items-center justify-between gap-3 p-3 rounded-[12px] border border-foreground/12 bg-background/60 hover:border-brand-primary hover:bg-brand-primary/10 transition-all group"
                                          >
                                            <div>
                                              <p className="text-xs font-black text-foreground group-hover:text-brand-text dark:group-hover:text-brand-primary">
                                                {item.name}
                                              </p>
                                              <p className="text-[10px] text-foreground/55 font-medium">
                                                {item.subtitle}
                                              </p>
                                            </div>
                                            <ArrowRight className="w-3.5 h-3.5 text-foreground/40 group-hover:text-brand-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                                          </Link>

                                          {item.subLinks && item.subLinks.length > 0 && (
                                            <div className="pl-3 space-y-1 border-l-2 border-brand-primary/40 ml-2">
                                              {item.subLinks.map((sub) => (
                                                <Link
                                                  key={sub.href}
                                                  href={sub.href}
                                                  onClick={() => setVerticalsMenuOpen(false)}
                                                  className="block px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-foreground/75 hover:text-foreground hover:bg-brand-primary/15 transition-colors"
                                                >
                                                  {sub.label}
                                                </Link>
                                              ))}
                                            </div>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="pt-2 border-t border-foreground/10 flex items-center justify-between">
                                    <Link
                                      href="/verticals"
                                      onClick={() => setVerticalsMenuOpen(false)}
                                      className="inline-flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-wider text-brand-text dark:text-brand-primary hover:underline"
                                    >
                                      <span>View All 11 Ecosystem Verticals</span>
                                      <ArrowRight className="w-3 h-3" />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </NavigationMenuItem>
                    );
                  }

                  if (isBlogs) {
                    return (
                      <NavigationMenuItem
                        key={link.title}
                        className="relative"
                        onMouseEnter={openBlogsMenu}
                        onMouseLeave={scheduleCloseBlogsMenu}
                      >
                        <Link
                          href="/blogs"
                          onClick={() => setBlogsMenuOpen(false)}
                          aria-expanded={blogsMenuOpen}
                          className={cn(
                            navigationMenuTriggerStyle(),
                            "bg-transparent text-[10px] font-extrabold tracking-wider uppercase transition-colors h-9 px-1.5 2xl:px-2.5 inline-flex items-center gap-1",
                            isActive
                              ? "text-brand-primary font-black rounded-full"
                              : isSolidNav
                              ? "rounded-full text-foreground/80 hover:text-foreground hover:bg-foreground/5"
                              : "rounded-full text-white/80 hover:text-white hover:bg-white/10"
                          )}
                        >
                          <span>{link.title}</span>
                          <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", blogsMenuOpen && "rotate-180")} />
                        </Link>

                        <AnimatePresence>
                          {blogsMenuOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              transition={{ duration: 0.16 }}
                              onMouseEnter={openBlogsMenu}
                              onMouseLeave={scheduleCloseBlogsMenu}
                              className="absolute left-0 top-full mt-2 w-[250px] rounded-[16px] border border-foreground/15 bg-card text-card-foreground shadow-2xl p-2 z-[80]"
                              style={{ backgroundColor: "var(--card)" }}
                            >
                              <div className="space-y-0.5">
                                {blogDropdownItems.map((item) => (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setBlogsMenuOpen(false)}
                                    className="flex items-center justify-between px-3.5 py-2.5 rounded-[10px] text-xs font-bold text-foreground/85 hover:text-brand-text dark:hover:text-brand-primary hover:bg-brand-primary/15 transition-colors group"
                                  >
                                    <span>{item.label}</span>
                                    <ArrowRight className="w-3 h-3 text-foreground/30 group-hover:text-brand-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                                  </Link>
                                ))}
                              </div>
                              <div className="mt-1.5 pt-1.5 border-t border-foreground/10 px-2 pb-0.5">
                                <Link
                                  href="/blogs"
                                  onClick={() => setBlogsMenuOpen(false)}
                                  className="inline-flex items-center gap-1.5 px-1.5 py-1 text-[10px] font-mono font-black uppercase tracking-wider text-brand-text dark:text-brand-primary hover:underline"
                                >
                                  <span>View All Blogs</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </NavigationMenuItem>
                    );
                  }

                  return (
                  <NavigationMenuItem key={link.title}>
                    <NavigationMenuLink
                      href={link.href}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent text-[10px] font-extrabold tracking-wider uppercase transition-colors h-9 px-1.5 2xl:px-2.5",
                        isActive ? "text-brand-primary font-black rounded-full" : 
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
                className="bg-brand-primary hover:bg-brand-hover text-brand-on-primary font-black px-6 h-9 text-[10px] tracking-widest uppercase rounded-full transition-transform hover:scale-105 shadow-lg shadow-brand-primary/20"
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
                const isAbout = link.href === "/about";
                const isBlogs = link.href === "/blogs";
                const isActive = isAbout
                  ? pathname.startsWith("/about") || pathname.startsWith("/team")
                  : isBlogs
                  ? pathname.startsWith("/blogs") || pathname.startsWith("/gallery")
                  : pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

                if (isAbout) {
                  return (
                    <motion.div
                      key={link.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 + 0.05, duration: 0.3 }}
                      className="space-y-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileAboutOpen((v) => !v)}
                        className={cn(
                          "w-full group flex items-center justify-between py-3.5 px-4 rounded-2xl transition-all duration-300",
                          isActive ? "bg-foreground/5" : "hover:bg-foreground/5"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <span className={cn("font-mono text-xs font-bold transition-colors", isActive ? "text-brand-primary" : "text-foreground/50")}>
                            {link.id}
                          </span>
                          <span className={cn("font-heading text-base sm:text-lg font-black tracking-tight", isActive ? "text-brand-primary" : "text-foreground/90")}>
                            {link.title}
                          </span>
                        </div>
                        <ChevronDown className={cn("h-4 w-4 transition-transform", mobileAboutOpen && "rotate-180 text-brand-primary")} />
                      </button>

                      {mobileAboutOpen && (
                        <div className="pl-6 pr-2 space-y-1.5 pb-2">
                          {ABOUT_NAV_ITEMS.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-foreground/10 bg-foreground/[0.02] text-xs font-black text-foreground hover:border-brand-primary"
                            >
                              <div>
                                <p className="font-black">{item.title}</p>
                                <p className="text-[10px] font-medium text-foreground/55">{item.desc}</p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-brand-primary" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                }

                if (link.href === "/verticals") {
                  return (
                    <motion.div
                      key={link.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 + 0.05, duration: 0.3 }}
                      className="space-y-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileVerticalsOpen((v) => !v)}
                        className={cn(
                          "w-full group flex items-center justify-between py-3.5 px-4 rounded-2xl transition-all duration-300",
                          isActive ? "bg-foreground/5" : "hover:bg-foreground/5"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <span className={cn("font-mono text-xs font-bold transition-colors", isActive ? "text-brand-primary" : "text-foreground/50")}>
                            {link.id}
                          </span>
                          <span className={cn("font-heading text-base sm:text-lg font-black tracking-tight", isActive ? "text-brand-primary" : "text-foreground/90")}>
                            {link.title}
                          </span>
                        </div>
                        <ChevronDown className={cn("h-4 w-4 transition-transform", mobileVerticalsOpen && "rotate-180 text-brand-primary")} />
                      </button>

                      {mobileVerticalsOpen && (
                        <div className="pl-6 pr-2 space-y-2 pb-2">
                          {VERTICAL_NAV_GROUPS.map((grp) => {
                            const grpOpen = mobileGroupId === grp.id;
                            return (
                              <div key={grp.id} className="rounded-xl border border-foreground/10 bg-foreground/[0.02] overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => setMobileGroupId(grpOpen ? null : grp.id)}
                                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-left"
                                >
                                  <span className="text-xs font-black uppercase tracking-wide text-foreground">
                                    {grp.label}
                                  </span>
                                  <ChevronDown className={cn("w-3.5 h-3.5 text-foreground/60 transition-transform", grpOpen && "rotate-180 text-brand-primary")} />
                                </button>
                                {grpOpen && (
                                  <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-foreground/10">
                                    {grp.items.map((item) => (
                                      <div key={item.slug} className="space-y-1">
                                        <Link
                                          href={item.href}
                                          onClick={() => setIsOpen(false)}
                                          className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-background border border-foreground/10 text-xs font-black text-foreground hover:border-brand-primary"
                                        >
                                          <span>{item.name}</span>
                                          <ArrowRight className="w-3.5 h-3.5 text-brand-primary" />
                                        </Link>
                                        {item.subLinks && (
                                          <div className="pl-3 space-y-1">
                                            {item.subLinks.map((sub) => (
                                              <Link
                                                key={sub.href}
                                                href={sub.href}
                                                onClick={() => setIsOpen(false)}
                                                className="block px-2 py-1 text-[11px] font-bold text-foreground/70 hover:text-brand-primary"
                                              >
                                                • {sub.label}
                                              </Link>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          <Link
                            href="/verticals"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-mono font-black uppercase text-brand-primary"
                          >
                            <span>View All Verticals</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  );
                }

                if (isBlogs) {
                  return (
                    <motion.div
                      key={link.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 + 0.05, duration: 0.3 }}
                      className="space-y-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileBlogsOpen((v) => !v)}
                        className={cn(
                          "w-full group flex items-center justify-between py-3.5 px-4 rounded-2xl transition-all duration-300",
                          isActive ? "bg-foreground/5" : "hover:bg-foreground/5"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <span className={cn("font-mono text-xs font-bold transition-colors", isActive ? "text-brand-primary" : "text-foreground/50")}>
                            {link.id}
                          </span>
                          <span className={cn("font-heading text-base sm:text-lg font-black tracking-tight", isActive ? "text-brand-primary" : "text-foreground/90")}>
                            {link.title}
                          </span>
                        </div>
                        <ChevronDown className={cn("h-4 w-4 transition-transform", mobileBlogsOpen && "rotate-180 text-brand-primary")} />
                      </button>

                      {mobileBlogsOpen && (
                        <div className="pl-6 pr-2 space-y-1.5 pb-2">
                          {blogDropdownItems.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-foreground/10 bg-foreground/[0.02] text-xs font-black text-foreground hover:border-brand-primary"
                            >
                              <span>{item.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-brand-primary" />
                            </Link>
                          ))}
                          <Link
                            href="/blogs"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-mono font-black uppercase text-brand-primary"
                          >
                            <span>View All Blogs</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  );
                }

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
                      <span className={cn("font-mono text-xs font-bold transition-colors", isActive ? "text-brand-primary" : "text-foreground/50 group-hover:text-foreground")}>
                        {link.id}
                      </span>
                      <span className={cn("font-heading text-base sm:text-lg font-black tracking-tight transition-colors", isActive ? "text-brand-primary" : "text-foreground/90 group-hover:text-foreground")}>
                        {link.title}
                      </span>
                    </div>
                    <ArrowUpRight className={cn("h-4 w-4 transition-all", isActive ? "text-brand-primary translate-x-0.5 -translate-y-0.5" : "text-foreground/30 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5")} />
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
                    className="w-full bg-brand-primary hover:bg-brand-hover text-brand-on-primary font-black py-5 rounded-full text-[10px] sm:text-[11px] tracking-widest uppercase shadow-md"
                  >
                    Join Us <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>

              {/* Tagline / Subtitle Badge */}
              <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-foreground/60 tracking-wider uppercase pt-1">
                <Sparkles className="h-3 w-3 text-brand-primary" />
                <span>Sustainable Aquaculture & Rural Ecosystem</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

