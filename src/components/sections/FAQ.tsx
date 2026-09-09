"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Plus, Minus, HelpCircle, MessageCircle } from "lucide-react";
import { useCollection } from "@/lib/useContent";

interface FaqDoc {
  id?: string | number;
  category?: string;
  question?: string;
  answer?: string;
  kind?: string;
  label?: string;
  line?: string;
}

/** Fallback = exact original 6 home FAQs (numeric ids keep the accordion state). */
const faqDataFallback: FaqDoc[] = [
  {
    id: 1,
    category: "Ecosystem Verticals",
    question: "What verticals operate under AQUATIC Nature Private Limited?",
    answer: "AQUATIC Nature Pvt. Ltd. operates 6 specialized vertical branches: AQUACONS (Consultancy & DPRs), AQUATIC AgriX (Internships & Youth Training), Aquatic Nature Bio Input (Sustainable Farming Inputs), Aquatic Finance Development (SHG & Women Enterprise Finance), Mahima ALF Enterprises (Food Processing), and AQUATIC AquaCare (Aquarium & Aquatic Health Solutions)."
  },
  {
    id: 2,
    category: "Consultancy & DPRs",
    question: "How can NGOs, FPOs, or government projects partner with AQUACONS?",
    answer: "AQUACONS provides comprehensive project advisory including Detailed Project Reports (DPRs), Concept Notes, SOPs, CSR implementation, and M&E studies. Organizations can contact our Bhopal office or email support@aquaticnature.in for project proposals."
  },
  {
    id: 3,
    category: "Internships & Training",
    question: "What is included in the AQUATIC AgriX Internship Program?",
    answer: "AQUATIC AgriX offers structured internship certification and field exposure for agriculture, aquaculture, and rural development students. Programs feature practical field experience, skill validation, and industry-recognized certification."
  },
  {
    id: 4,
    category: "Food Processing",
    question: "What is Mahima ALF Enterprises and what products do you offer?",
    answer: "Mahima ALF Enterprises is a women-led food processing unit under AQUATIC Nature. We produce 7+ nutrient-rich food products, ready-to-cook items, and local agro-based products with hygienic processing and quality packaging."
  },
  {
    id: 5,
    category: "Geographic Footprint",
    question: "Where is AQUATIC Nature located and what areas do you cover?",
    answer: "Our head office is in Bhopal, Madhya Pradesh (Shahpura Near Bansal Hospital , Bhopal 462016). We have active project footprints across Bundelkhand, Maihar, Airajpur, and 49+ districts in central India."
  },
  {
    id: 6,
    category: "Bio Inputs & AquaCare",
    question: "How can farmers or home/office owners buy Bio-Inputs or Aquarium Services?",
    answer: "For bio-fertilizers and organic soil conditioners, farmers can connect directly with our field advisory team. For aquarium design, maintenance, or fish health care, AQUATIC AquaCare provides customized solutions for homes, offices, and institutions."
  }
];

export default function FAQ() {
  const [faqDocs] = useCollection<FaqDoc>("faqs", "home", faqDataFallback);
  // Home FAQs are seeded with string ids ("faq-home-1"...). Preserve the exact
  // original accordion open-state behaviour (numeric id, first item open) by
  // re-numbering by display order. The `kind: "support"` doc carries no
  // `question` and is excluded from the accordion list.
  const faqData = faqDocs
    .filter((doc) => doc.question !== undefined)
    .map((doc, i) => ({ ...doc, id: i + 1 }));
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="faq" className="relative w-full py-20 lg:py-28 bg-background overflow-hidden border-t border-foreground/5 font-heading">
      <div className="container mx-auto px-2 max-w-[1400px]">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">HELP & QUERIES</span>
            </div>
            <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-none">
              Frequently Asked <br />
              <span className="text-[#87CEFA] italic font-light">Questions</span>
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1">
            <span className="text-xs font-mono font-bold uppercase text-foreground/60 tracking-wider">AQUATIC Nature Support</span>
            <span className="text-[10px] text-foreground/50 font-medium">Bhopal • 0755-4481984</span>
          </div>
        </div>

        {/* FAQ Grid */}
        <div className="w-full">
          <div className="flex flex-col pt-2 mb-16">
             {faqData.map((item, i) => (
               <motion.div
                 key={item.id}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.08 }}
                 className="border-b border-foreground/10 group overflow-hidden"
               >
                 <button
                   onClick={() => setOpenId(openId === item.id ? null : item.id)}
                   className="w-full flex items-center justify-between py-6 text-left focus:outline-none"
                 >
                   <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-[#87CEFA] uppercase">{item.category}</span>
                      <h3 className={`text-lg md:text-2xl font-extrabold tracking-tight transition-all duration-300 ${openId === item.id ? 'text-[#87CEFA]' : 'text-foreground hover:text-foreground/70'}`}>
                        {item.question}
                      </h3>
                   </div>
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${openId === item.id ? 'bg-[#A8D0A6] border-[#A8D0A6] text-[#101827] rotate-180' : 'bg-transparent border-foreground/15 text-foreground/60'}`}>
                      {openId === item.id ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                   </div>
                 </button>

                 <AnimatePresence>
                   {openId === item.id && (
                     <motion.div
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: "auto", opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       transition={{ duration: 0.4 }}
                     >
                       <div className="pb-8 pt-1 lg:pr-24">
                          <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed font-medium">
                            {item.answer}
                          </p>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </motion.div>
             ))}
          </div>

          {/* Bottom CTA Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="p-6 lg:p-8 rounded-[15px] bg-[linear-gradient(to_right,#A8D0A6_70%,#87CEFA_70%)] md:bg-[linear-gradient(105deg,#A8D0A6_72%,#87CEFA_72%)] text-[#101827] relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="relative z-10 flex flex-col gap-3 max-w-2xl">
                   <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-[#101827]/10 border border-[#101827]/20 flex items-center justify-center shrink-0">
                         <HelpCircle className="w-6 h-6 text-[#101827]" />
                      </div>
                      <h4 className="text-2xl lg:text-3xl font-black tracking-tight text-[#101827]">
                        Need Custom Solutions or DPR Advice?
                      </h4>
                   </div>
                   <p className="text-xs md:text-sm text-[#101827]/85 font-bold leading-relaxed">
                     Our team in Bhopal is ready to assist your NGO, FPO, SHG, or enterprise. Reach out directly for partnerships or consultation.
                   </p>
                </div>

                <div className="relative z-10 shrink-0">
                   <a
                     href="https://wa.me/9107554481984"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center gap-3 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] font-black px-7 py-4 rounded-full text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-md shadow-[#A8D0A6]/20"
                   >
                      Connect via WhatsApp <MessageCircle className="w-4 h-4 fill-[#101827]" />
                   </a>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
