"use client";

import { motion } from "framer-motion";
import { Sparkle } from "lucide-react";
import { useCollection } from "@/lib/useContent";

interface ClientLogo {
  name: string;
  type: string;
  src: string;
  row?: number;
  order?: number;
}

interface PartnerLogo {
  id: string;
  name: string;
  fullTitle?: string;
  logoBadge?: string;
  img?: string;
  category?: string;
}

const clientsFallback: ClientLogo[] = [
  { name: "Client", type: "Partner", src: "/Our Client/Picture157.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture158.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture159.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture160.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture161.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture162.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture163.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture164.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture165.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture166.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture167.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture168.png" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture169.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture170.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture171.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture172.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture173.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture174.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture175.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture176.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture177.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture178.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture179.jpg" },
  { name: "Client", type: "Partner", src: "/Our Client/Picture180.jpg" },
];

const partnersFallback: PartnerLogo[] = [
  { id: "nabard", name: "NABARD", fullTitle: "National Bank for Agriculture and Rural Development", logoBadge: "NAB", img: "/Gov. Associations/Picture181.png", category: "Govt / Finance" },
  { id: "jjm", name: "Jal Jeevan Mission", fullTitle: "Har Ghar Jal - Jal Jeevan Mission", logoBadge: "JJM", img: "/Gov. Associations/Picture182.jpg", category: "Govt Mission" },
  { id: "mp-shasan", name: "MP Shasan", fullTitle: "Government of Madhya Pradesh", logoBadge: "MP", img: "/Gov. Associations/Picture183.jpg", category: "State Govt" },
  { id: "srlm", name: "Aajeevika", fullTitle: "State Rural Livelihood Mission (SRLM)", logoBadge: "SRLM", img: "/Gov. Associations/Picture184.jpg", category: "Rural Livelihood" },
  { id: "wateraid", name: "WaterAid", fullTitle: "WaterAid", logoBadge: "WA", img: "/Gov. Associations/Picture185.jpg", category: "NGO" },
  { id: "wrd-raj", name: "WRD Rajasthan", fullTitle: "Water Resources Department Rajasthan", logoBadge: "WRD", img: "/Gov. Associations/Picture186.jpg", category: "State Govt" },
  { id: "nabcons", name: "NABCONS", fullTitle: "NABARD Consultancy Services", logoBadge: "NAB", img: "/Gov. Associations/Picture187.jpg", category: "Govt / Consultancy" },
  { id: "nfdb", name: "NFDB", fullTitle: "National Fisheries Development Board", logoBadge: "NFDB", img: "/Gov. Associations/Picture190.jpg", category: "Fisheries" },
  { id: "fist", name: "FIST", fullTitle: "Fund for Improvement of S&T Infrastructure", logoBadge: "FIST", img: "/Gov. Associations/Picture193.jpg", category: "Infrastructure" },
  { id: "namami-gange", name: "Namami Gange", fullTitle: "National Mission for Clean Ganga", logoBadge: "NMCG", img: "/Gov. Associations/Picture194.jpg", category: "Govt Mission" },
  { id: "wrd-equity", name: "WRD", fullTitle: "Equity Efficiency Sustainability WRD", logoBadge: "WRD", img: "/Gov. Associations/Picture196.jpg", category: "Water Resources" },
  { id: "rgca", name: "RGCA", fullTitle: "Rajiv Gandhi Centre for Aquaculture", logoBadge: "RGCA", img: "/Gov. Associations/Picture197.jpg", category: "Aquaculture" },
  { id: "wrd-raj-2", name: "WRD Rajasthan", fullTitle: "Water Resources Department Rajasthan", logoBadge: "WRD", img: "/Gov. Associations/Picture198.jpg", category: "State Govt" },
  { id: "trlm", name: "TRLM", fullTitle: "Tripura Rural Livelihood Mission", logoBadge: "TRLM", img: "/Gov. Associations/Picture199.jpg", category: "Rural Livelihood" },
  { id: "rlbcau", name: "RLB CAU", fullTitle: "Rani Lakshmi Bai Central Agricultural University", logoBadge: "CAU", img: "/Gov. Associations/Picture200.png", category: "Agriculture Univ" },
  { id: "karnataka-fip", name: "Karnataka FIP", fullTitle: "Karnataka State FIP Small Pelagic Purse Seine Fisheries", logoBadge: "FIP", img: "/Gov. Associations/Picture201.jpg", category: "Fisheries" },
  { id: "ncdc", name: "NCDC", fullTitle: "National Cooperative Development Corporation", logoBadge: "NCDC", img: "/Gov. Associations/Picture202.jpg", category: "Cooperative" },
  { id: "ddugky", name: "DDU-GKY", fullTitle: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana", logoBadge: "DDU", img: "/Gov. Associations/Picture203.jpg", category: "Skill Development" },
  { id: "tribes-india", name: "Tribes India", fullTitle: "Tribes India", logoBadge: "TRI", img: "/Gov. Associations/Picture204.jpg", category: "Tribal Dev" },
  { id: "apaari", name: "APAARI", fullTitle: "APAARI", logoBadge: "APR", img: "/Gov. Associations/Picture205.jpg", category: "Agriculture" },
  { id: "sfac", name: "SFAC", fullTitle: "Small Farmers' Agribusiness Consortium", logoBadge: "SFAC", img: "/Gov. Associations/Picture206.jpg", category: "Agribusiness" },
  { id: "manage", name: "MANAGE", fullTitle: "National Institute of Agricultural Extension Management", logoBadge: "MNG", img: "/Gov. Associations/Picture207.jpg", category: "Agri Extension" }
];

export default function ClientsMarquee() {
  const [clients] = useCollection<ClientLogo>("clients", undefined, clientsFallback);
  const [partners] = useCollection<PartnerLogo>("partners", undefined, partnersFallback);

  const clientLogos = clients.filter((c) => !c.src?.includes("/Gov. Associations/"));
  const displayClients = clientLogos.length > 0 ? clientLogos : clientsFallback;
  const displayPartners = partners.length > 0 ? partners : partnersFallback;

  return (
    <section className="w-full py-12 lg:py-16 px-2 bg-background border-t border-foreground/5 overflow-hidden font-heading lowercase">
      <div className="max-w-[1400px] mx-auto">

        {/* ── Branded Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12 px-2 relative z-30">
          <div className="max-w-[700px]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkle className="w-4 h-4 text-brand-primary fill-brand-primary/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">OUR TRUSTED NETWORK</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tighter leading-tight mb-2 normal-case">
              Empowering projects with <span className="text-brand-secondary italic font-light">our</span> partners.
            </h2>
          </div>

          <div className="border-l-2 border-brand-primary pl-4 max-w-md shrink-0">
            <p className="text-xs lg:text-sm text-foreground/80 leading-relaxed font-light italic normal-case">
              &ldquo;We collaborate with state governments, agricultural institutions, corporate CSRs, and grassroots organizations to deliver ground-level impact.&rdquo;
            </p>
          </div>
        </div>

        {/* ── Single-Row Clients Marquee + Single-Row Government Associations Marquee ── */}
        <div className="relative flex flex-col gap-8 pb-4">

          {/* Row 1: Clients & Partners (1 Single Row - Scrolls Left) */}
          <div className="space-y-4">
            <div className="flex items-center justify-center px-2 text-center">
              <h3 className="text-sm sm:text-base font-heading font-black uppercase tracking-[0.2em] text-foreground  border-brand-primary pb-1">
                Clients &amp; Partners
              </h3>
            </div>

            <div className="relative flex overflow-hidden group">
              <motion.div
                className="flex flex-nowrap items-center gap-5 sm:gap-8 px-4"
                style={{ width: "max-content" }}
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 55,
                  ease: "linear",
                }}
              >
                {[...displayClients, ...displayClients].map((client, i) => (
                  <div key={i} className="flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 shrink-0">
                    <div
                      style={{ width: 220, height: 112 }}
                      className="rounded-[15px] border border-foreground/10 bg-foreground/[0.02] flex items-center justify-center relative overflow-hidden shadow-sm p-2.5 shrink-0"
                    >
                      <img
                        src={client.src}
                        alt={client.name}
                        style={{ maxWidth: "100%", maxHeight: "100%" }}
                        className="w-full h-full object-contain relative z-10"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                          (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
                        }}
                      />
                      <span className="hidden font-heading font-black text-foreground/30 text-center text-xs sm:text-sm px-2 uppercase leading-tight">
                        {client.name} <br /> LOGO
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Row 2: Government Associations (1 Single Row - Scrolls Right) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-3 px-2 text-center">
              <h3 className="text-sm sm:text-base font-heading font-black uppercase tracking-[0.2em] text-brand-primary pb-1">
                Government Affiliations &amp; Associations
              </h3>
              <span className="px-3 py-0.5 rounded-full bg-brand-primary/20 text-brand-dark font-mono font-black text-[10px] uppercase">
                {displayPartners.length} Key Bodies
              </span>
            </div>

            <div className="relative flex overflow-hidden group">
              <motion.div
                className="flex flex-nowrap items-center gap-5 sm:gap-6 px-4"
                style={{ width: "max-content" }}
                animate={{ x: ["-50%", "0%"] }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 60,
                  ease: "linear",
                }}
              >
                {[...displayPartners, ...displayPartners].map((partner, i) => (
                  <div key={`${partner.id}-${i}`} className="shrink-0 hover:scale-[1.03] transition-transform duration-300">
                    <div
                      style={{ width: 285, height: 108 }}
                      className="rounded-[15px] border border-foreground/10 bg-foreground/[0.02] px-4 flex items-center gap-3.5 shadow-sm shrink-0 overflow-hidden"
                    >
                      <div className="w-14 h-14 rounded-full bg-brand-primary/20 border border-brand-primary/40 flex items-center justify-center font-mono font-black text-[10px] overflow-hidden shrink-0">
                        {partner.img ? (
                          <img src={partner.img} alt={partner.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          <span className="text-brand-dark">{partner.logoBadge || partner.name.slice(0, 3)}</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 whitespace-normal">
                        <p className="font-mono text-xs sm:text-sm font-black tracking-wide text-foreground leading-tight truncate normal-case">
                          {partner.name}
                        </p>
                        {partner.fullTitle && (
                          <p className="text-[9px] sm:text-[10px] font-mono font-bold text-foreground/55 line-clamp-2 leading-snug mt-0.5 normal-case">
                            {partner.fullTitle}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
