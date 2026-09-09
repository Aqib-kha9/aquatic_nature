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

/** Fallback rows = exact original inline arrays (pixel-identical SSR/first paint). */
function pickClientRow(all: ClientLogo[], rowNumber: number, fallback: ClientLogo[]): ClientLogo[] {
  const grouped = all.filter((c) => c.row === rowNumber);
  return grouped.length > 0 ? grouped : fallback;
}

// You can replace these image paths with the actual logo files in public/images/
const row1Fallback: ClientLogo[] = [
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture157.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture158.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture159.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture160.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture161.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture162.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture163.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture164.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture165.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture166.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture167.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture168.png"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture169.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture170.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture171.jpg"
  }
];

const row2Fallback: ClientLogo[] = [
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture172.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture173.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture174.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture175.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture176.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture177.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture178.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture179.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Our Client/Picture180.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture181.png"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture182.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture183.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture184.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture185.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture186.jpg"
  }
];

const row3Fallback: ClientLogo[] = [
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture187.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture188.png"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture189.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture190.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture191.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture192.png"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture193.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture194.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture195.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture196.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture197.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture198.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture199.jpg"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture200.png"
  },
  {
    "name": "Client",
    "type": "Partner",
    "src": "/Gov. Associations/Picture201.jpg"
  }
];

export default function ClientsMarquee() {
  const [clients] = useCollection<ClientLogo>("clients", undefined, [
    ...row1Fallback,
    ...row2Fallback,
    ...row3Fallback,
  ]);
  const row1 = pickClientRow(clients, 1, row1Fallback);
  const row2 = pickClientRow(clients, 2, row2Fallback);
  const row3 = pickClientRow(clients, 3, row3Fallback);

  return (
    <section className="w-full py-16 lg:py-24 px-2 bg-background border-t border-foreground/5 overflow-hidden font-heading lowercase">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ── Branded Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 lg:mb-20 px-2 relative z-30">
          <div className="max-w-[700px]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkle className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">OUR TRUSTED NETWORK</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-foreground tracking-tighter leading-tight mb-4 normal-case">
              Empowering projects with <span className="text-[#87CEFA] italic font-light">our</span> partners.
            </h2>
          </div>
          
          {/* Text moved to the right side */}
          <div className="border-l-2 border-[#A8D0A6] pl-4 max-w-md shrink-0">
             <p className="text-xs lg:text-sm text-foreground/80 leading-relaxed font-light italic normal-case">
               &ldquo;We collaborate with state governments, agricultural institutions, corporate CSRs, and grassroots organizations to deliver ground-level impact.&rdquo;
             </p>
          </div>
        </div>

        {/* ── Two-Row Logo Marquee ── */}
        <div className="relative flex flex-col gap-8 pb-8">
          {/* Left/Right Fade Masks */}
          <div className="absolute top-0 left-0 w-24 sm:w-64 h-full bg-gradient-to-r from-background to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-24 sm:w-64 h-full bg-gradient-to-l from-background to-transparent z-20 pointer-events-none" />

          {/* Row 1 - Scrolls Left */}
          <div className="relative flex overflow-x-hidden group">
            <motion.div
              className="flex whitespace-nowrap items-center gap-8 sm:gap-16 px-4"
              animate={{ x: [0, -2000] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 45,
                ease: "linear",
              }}
            >
              {[...row1, ...row1, ...row1, ...row1].map((client, i) => (
                <div key={i} className="flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform duration-300">
                  <div className="w-[160px] sm:w-[220px] h-[80px] sm:h-[100px] rounded-[15px] border border-foreground/10 bg-foreground/[0.02] flex items-center justify-center relative overflow-hidden shadow-sm">
                    {/* Fallback to text if image isn't loaded/found yet. It uses standard img tag so you can replace the src. */}
                    <img 
                      src={client.src} 
                      alt={client.name} 
                      className="max-w-[80%] max-h-[70%] object-contain relative z-10"
                      onError={(e) => {
                        // Fallback text if the image file is missing
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <span className="hidden font-heading font-black text-foreground/30 text-center text-sm px-2 uppercase leading-tight">
                      {client.name} <br/> LOGO
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 - Scrolls Right */}
          <div className="relative flex overflow-x-hidden group">
            <motion.div
              className="flex whitespace-nowrap items-center gap-6 sm:gap-16 px-4"
              animate={{ x: [-2000, 0] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 45,
                ease: "linear",
              }}
            >
              {[...row2, ...row2, ...row2, ...row2].map((client, i) => (
                <div key={i} className="flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform duration-300">
                  <div className="w-[140px] sm:w-[220px] h-[70px] sm:h-[100px] rounded-[15px] border border-foreground/10 bg-foreground/[0.02] flex items-center justify-center relative overflow-hidden shadow-sm">
                    <img 
                      src={client.src} 
                      alt={client.name} 
                      className="max-w-[80%] max-h-[70%] object-contain relative z-10"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <span className="hidden font-heading font-black text-foreground/30 text-center text-xs sm:text-sm px-2 uppercase leading-tight">
                      {client.name} <br/> LOGO
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 3 - Scrolls Left (Mobile Only) */}
          <div className="relative flex md:hidden overflow-x-hidden group">
            <motion.div
              className="flex whitespace-nowrap items-center gap-6 px-4"
              animate={{ x: [0, -2000] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              }}
            >
              {[...row3, ...row3, ...row3, ...row3].map((client, i) => (
                <div key={i} className="flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform duration-300">
                  <div className="w-[140px] h-[70px] rounded-[15px] border border-foreground/10 bg-foreground/[0.02] flex items-center justify-center relative overflow-hidden shadow-sm">
                    <img 
                      src={client.src} 
                      alt={client.name} 
                      className="max-w-[80%] max-h-[70%] object-contain relative z-10"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <span className="hidden font-heading font-black text-foreground/30 text-center text-xs px-2 uppercase leading-tight">
                      {client.name} <br/> LOGO
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
        
      </div>
    </section>
  );
}
