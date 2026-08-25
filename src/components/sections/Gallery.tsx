"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const galleryItems = [
  {
    id: 1,
    title: "Aquatic Life Management",
    category: "Aquaculture",
    img: "/Aquacare All Type Aquariam Reletated Work/Picture57.jpg",
    video: "/hero-fish.mp4",
    span: "col-span-2 md:col-span-3 lg:col-span-4 lg:row-span-2",
  },
  {
    id: 2,
    title: "Hatchery Systems",
    category: "Aquaculture",
    img: "/Fisheries Tranning/Picture104.jpg",
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 3,
    title: "Women Enterprise",
    category: "Livelihood",
    img: "/Incubation Center/Picture148.jpg",
    span: "lg:col-span-2 lg:row-span-1",
  },
  {
    id: 4,
    title: "Bio Input Testing",
    category: "Soil Health",
    img: "/AQUATIC Nature Bio Input/Picture36.jpg",
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 5,
    title: "Student Internship",
    category: "AgriX Workshop",
    img: "/Agri ex (Farmer Natural Farming traning)/Picture27.jpg",
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 6,
    title: "Food Processing",
    category: "Mahima ALF",
    img: "/Mahima ALF (Food Product & Marketing)/Picture67.jpg",
    span: "lg:col-span-2 lg:row-span-1",
  },
  {
    id: 7,
    title: "Aquarium Design",
    category: "AquaCare",
    img: "/Aquacare All Type Aquariam Reletated Work/Picture60.jpg",
    span: "lg:col-span-1 lg:row-span-1",
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative w-full py-20 lg:py-28 bg-background overflow-hidden border-t border-foreground/5 font-heading">
      <div className="container mx-auto px-2 max-w-[1400px]">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="flex flex-col items-start space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A8D0A6] fill-[#A8D0A6]/30" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/50 uppercase">MEDIA & GALLERY</span>
            </div>
            <h2 className="text-3xl lg:text-6xl font-black tracking-tight text-foreground leading-none">
               Field Activities <span className="text-[#87CEFA] italic font-light">& Impact Gallery</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden lg:flex flex-col items-end mr-4">
                <span className="text-xs font-mono font-bold uppercase text-foreground/60 tracking-wider">Events • Trainings • Photos</span>
                <span className="text-[10px] text-foreground/50 font-medium">49+ Districts Media</span>
             </div>
             <Link href="/gallery">
               <Button variant="outline" className="rounded-full px-7 h-11 text-xs font-black uppercase tracking-wider border-foreground/15 text-foreground hover:bg-[#A8D0A6] hover:text-[#101827] hover:border-[#A8D0A6] transition-all">
                  View Full Gallery <ArrowRight className="ml-2 h-3.5 w-3.5" />
               </Button>
             </Link>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] lg:auto-rows-[220px] gap-4 lg:gap-5">
           
           {galleryItems.map((item, i) => (
             <motion.div
               key={item.id}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.05 }}
               className={`${item.span} group relative cursor-pointer rounded-[15px] overflow-hidden bg-card border border-foreground/10 shadow-md hover:shadow-2xl transition-all duration-500`}
             >
                   {item.video ? (
                     <video 
                       src={item.video}
                       poster={item.img}
                       autoPlay loop muted playsInline
                       className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-700"
                     />
                   ) : (
                     <Image 
                       src={item.img} 
                       alt={item.title} 
                       fill 
                       priority={i === 0}
                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                       className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-700" 
                     />
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                   
                   <div className="absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-8">
                      <div className={`${i === 0 ? 'w-10 h-10 lg:w-14 lg:h-14' : 'w-8 h-8 md:w-10 md:h-10'} rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-[#A8D0A6] group-hover:border-[#A8D0A6] transition-all duration-500`}>
                         <ArrowRight className={`${i === 0 ? 'w-5 h-5 lg:w-7 lg:h-7' : 'w-4 h-4'} text-white group-hover:text-[#101827] -rotate-45 group-hover:rotate-0 transition-transform duration-500`} />
                      </div>
                   </div>

                   <div className={`absolute left-5 right-5 sm:left-8 sm:right-8 ${i === 0 ? 'bottom-8 lg:bottom-10' : 'bottom-5 sm:bottom-6'} text-white`}>
                      <div className="flex items-center gap-2 mb-2">
                         <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#87CEFA] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#87CEFA]"></span>
                         </span>
                         <span className="font-mono font-bold text-[#87CEFA] text-[10px] uppercase tracking-widest">
                           {item.category}
                         </span>
                      </div>

                      <h3 className={`font-black tracking-tight leading-tight ${i === 0 ? 'text-3xl lg:text-5xl' : 'text-lg lg:text-2xl'}`}>
                         {item.title}
                      </h3>
                   </div>
             </motion.div>
           ))}

        </div>
      </div>
    </section>
  );
}
