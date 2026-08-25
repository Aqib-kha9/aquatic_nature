"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  User, 
  Building2,
  ExternalLink,
  MessageCircle,
  Sparkles,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";

type FormType = "enquiry" | "project";

export default function Contact() {
  const [activeForm, setActiveForm] = useState<FormType>("enquiry");

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background relative overflow-hidden font-heading border-t border-foreground/5">
      <div className="container mx-auto px-2 max-w-[1400px] space-y-12">
        
        {/* ── TOP SECTION HEADER BAR: ALL CONTACT DETAILS & BUTTONS ── */}
        <div className="space-y-8 pb-8 border-b border-foreground/10">
          
          {/* Header Title & Subtext */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#A8D0A6]" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-foreground/50 uppercase">CONTACT US & HEADQUARTERS</span>
              </div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl lg:text-5xl font-black tracking-tight text-foreground leading-tight"
              >
                Get in Touch With <span className="text-[#87CEFA] italic font-light">AQUATIC Nature</span>
              </motion.h2>

              <p className="text-foreground/80 font-medium text-xs sm:text-sm leading-relaxed">
                Have questions about our verticals, DPR consultancy, bio-inputs, aquaculture services, or food processing unit? We are here to help.
              </p>
            </div>

            {/* Direct Action Pill Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bansal+Hospital,+Shahpura,+Bhopal,+Madhya+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-background font-black text-xs hover:opacity-90 transition-all shadow-md uppercase tracking-wider"
              >
                <MapPin className="w-4 h-4 text-[#87CEFA]" /> Google Map Location <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href="https://wa.me/9107554481984"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#A8D0A6] text-[#101827] font-black text-xs hover:bg-[#96c494] transition-all shadow-md uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4 fill-[#101827]" /> WhatsApp Support
              </a>
            </div>
          </div>

          {/* 3 Contact Details Grid across Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 flex items-center justify-center shrink-0 text-[#101827] dark:text-[#A8D0A6]">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Office Address</span>
                <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                  Shahpura Near Bansal Hospital , Bhopal 462016
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#87CEFA]/20 border border-[#87CEFA]/40 flex items-center justify-center shrink-0 text-[#87CEFA]">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Phone Number</span>
                <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                  0755-4481984
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#A8D0A6]/20 border border-[#A8D0A6]/40 flex items-center justify-center shrink-0 text-[#101827] dark:text-[#A8D0A6]">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Email Address</span>
                <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                  support@aquaticnature.in
                </p>
              </div>
            </div>

          </div>

        </div>


        {/* ── MAIN 2-COLUMN GRID: GOOGLE MAP ON LEFT, FORM ON RIGHT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Side (6 Cols): Interactive Google Map */}
          <div className="lg:col-span-6 w-full min-h-[420px] lg:min-h-[500px] rounded-[15px] overflow-hidden border border-foreground/15 relative">
             <iframe
               title="AQUATIC Nature Bhopal Headquarters Map"
               src="https://maps.google.com/maps?q=Bansal%20Hospital,%20Shahpura,%20Bhopal,%20Madhya%20Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
               className="w-full h-full min-h-[420px] lg:min-h-[500px] border-0"
               allowFullScreen
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
             />
             <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md border border-foreground/15 px-4 py-2 rounded-full pointer-events-none flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#87CEFA]" />
                <span className="text-xs font-mono font-bold text-foreground">Bhopal Headquarters Map</span>
             </div>
          </div>

          {/* Right Side (6 Cols): Interactive Form */}
          <div className="lg:col-span-6 w-full space-y-6 flex flex-col justify-center">
            
            {/* Form Mode Selector Tabs */}
            <div className="flex items-center p-1 bg-foreground/5 border border-foreground/10 rounded-full w-fit">
              <button 
                onClick={() => setActiveForm("enquiry")}
                className={`px-6 py-2.5 rounded-full text-xs font-mono font-black tracking-wider uppercase transition-all ${activeForm === "enquiry" ? "bg-[#A8D0A6] text-[#101827] shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
              >
                General Enquiry
              </button>
              <button 
                onClick={() => setActiveForm("project")}
                className={`px-6 py-2.5 rounded-full text-xs font-mono font-black tracking-wider uppercase transition-all ${activeForm === "project" ? "bg-[#A8D0A6] text-[#101827] shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
              >
                Project / Partnership Proposal
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeForm}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {activeForm === "enquiry" ? <EnquiryForm /> : <ProjectForm />}
              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}

function EnquiryForm() {
  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Full Name" icon={<User className="w-4 h-4 text-foreground/50" />} />
        <Input placeholder="Email Address" type="email" icon={<Mail className="w-4 h-4 text-foreground/50" />} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Phone / WhatsApp Number" type="tel" icon={<Phone className="w-4 h-4 text-foreground/50" />} />
        <Input placeholder="City / District" icon={<MapPin className="w-4 h-4 text-foreground/50" />} />
      </div>

      {/* Subject Dropdown */}
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 pointer-events-none">
          <Building2 className="w-4 h-4" />
        </div>
        <select 
          className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-10 text-xs font-semibold text-foreground focus:outline-none focus:border-[#A8D0A6] appearance-none cursor-pointer"
          defaultValue=""
        >
          <option value="" disabled>Subject (Area of Interest / Service)</option>
          <option value="agriculture">Agriculture & Agri-Enterprise (Farm Advisory, Organic Inputs)</option>
          <option value="aquaculture">Aquaculture & Fisheries (Pond Management, Hatchery, Feed)</option>
          <option value="food-processing">Food Processing & Manufacturing (Multigrain, Namkeen)</option>
          <option value="rural-enterprise">Rural Enterprise & Livelihood (SHG, Micro-Finance, Training)</option>
          <option value="consultancy">Consultancy & DPR (Govt Advisory, Impact Assessment)</option>
          <option value="technology">Products & Tech (Bio-Inputs, AquaXtract, Custom Aquariums)</option>
          <option value="incubation">Incubation & Bio-Research (Rural Livelihood, Bio-Testing)</option>
          <option value="career-academy">Student Training & Internships (AgriXa Academy, AgriX)</option>
          <option value="general">General Corporate Enquiry / Other</option>
        </select>
        <ChevronDown className="w-4 h-4 text-foreground/50 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      {/* Message Field */}
      <div className="relative">
        <textarea 
          placeholder="How can AQUATIC Nature help you?" 
          rows={4}
          className="w-full bg-background border border-foreground/15 rounded-[15px] p-4 text-xs font-medium text-foreground focus:outline-none focus:border-[#A8D0A6] transition-colors resize-none placeholder:text-foreground/50"
        />
      </div>

      <Button size="lg" className="w-full h-13 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full text-xs font-mono font-black tracking-widest uppercase shadow-md transition-all hover:scale-[1.01]">
        Send Message <Send className="ml-2 w-4 h-4 stroke-[2.5]" />
      </Button>
    </form>
  );
}

function ProjectForm() {
  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Organization / NGO / FPO Name" icon={<Building2 className="w-4 h-4 text-foreground/50" />} />
        <Input placeholder="Contact Person Name" icon={<User className="w-4 h-4 text-foreground/50" />} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Email Address" type="email" icon={<Mail className="w-4 h-4 text-foreground/50" />} />
        <Input placeholder="Phone / WhatsApp Number" type="tel" icon={<Phone className="w-4 h-4 text-foreground/50" />} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="City / District / State" icon={<MapPin className="w-4 h-4 text-foreground/50" />} />
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 pointer-events-none">
            <Building2 className="w-4 h-4" />
          </div>
          <select 
            className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-10 text-xs font-semibold text-foreground focus:outline-none focus:border-[#A8D0A6] appearance-none cursor-pointer"
            defaultValue="dpr"
          >
            <option value="dpr">DPR Preparation & Planning</option>
            <option value="field">Field Execution & Advisory</option>
            <option value="csr">Corporate CSR Collaboration</option>
            <option value="govt">Government Scheme Execution</option>
            <option value="fpo">FPO / SHG Business Model</option>
          </select>
          <ChevronDown className="w-4 h-4 text-foreground/50 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="relative">
        <textarea 
          placeholder="Describe your Project Proposal / DPR Requirements / Partnership Scope..." 
          rows={4}
          className="w-full bg-background border border-foreground/15 rounded-[15px] p-4 text-xs font-medium text-foreground focus:outline-none focus:border-[#A8D0A6] transition-colors resize-none placeholder:text-foreground/50"
        />
      </div>

      <Button size="lg" className="w-full h-13 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full text-xs font-mono font-black tracking-widest uppercase shadow-md transition-all hover:scale-[1.01]">
        Submit Project Proposal <Send className="ml-2 w-4 h-4 stroke-[2.5]" />
      </Button>

      <p className="text-[11px] font-mono text-center text-foreground/60 font-bold pt-1">
        Our consultancy team (AQUACONS) will review and respond within 24 hours.
      </p>
    </form>
  );
}

function Input({ placeholder, icon, type = "text" }: { placeholder: string, icon: React.ReactNode, type?: string }) {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 group-focus-within:text-[#A8D0A6] transition-colors">
        {icon}
      </div>
      <input 
        type={type} 
        placeholder={placeholder}
        className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-4 text-xs font-semibold text-foreground focus:outline-none focus:border-[#A8D0A6] transition-all placeholder:text-foreground/50"
      />
    </div>
  );
}

