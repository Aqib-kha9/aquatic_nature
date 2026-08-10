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
  MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

type FormType = "enquiry" | "project";

export default function Contact() {
  const [activeForm, setActiveForm] = useState<FormType>("enquiry");

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background relative overflow-hidden font-heading border-t border-foreground/5">
      <div className="container mx-auto px-4 max-w-[1400px]">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left: Contact Info */}
          <div className="lg:w-5/12 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-foreground/50 uppercase">CONTACT US & HEADQUARTERS</span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl lg:text-5xl font-black tracking-tight text-foreground leading-tight"
              >
                Get in Touch With <br />
                <span className="text-[#87CEFA] italic font-light">AQUATIC Nature</span>
              </motion.h2>
              <p className="text-foreground/70 font-medium text-xs sm:text-sm leading-relaxed max-w-md">
                Have questions about our verticals, DPR consultancy, bio-inputs, aquaculture services, or food processing unit? We are here to help.
              </p>
            </div>

            <div className="space-y-6">
              <ContactDetail 
                icon={<MapPin className="w-5 h-5 text-[#101827]" />} 
                title="Office Address" 
                detail="Tyagi Bhawan 4-A Ashoka Garden, Near Axis Bank Raisen Road, Bhopal Madhya Pradesh 462023" 
              />
              <ContactDetail 
                icon={<Phone className="w-5 h-5 text-[#101827]" />} 
                title="Phone Number" 
                detail="0755-4481984" 
              />
              <ContactDetail 
                icon={<Mail className="w-5 h-5 text-[#101827]" />} 
                title="Email Address" 
                detail="support@aquaticnature.in" 
              />
            </div>

            {/* Google Map & WhatsApp Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://maps.app.goo.gl/zAwKh7yAbi4tcuKDA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all border border-slate-700 shadow-md"
              >
                <MapPin className="w-3.5 h-3.5 text-[#87CEFA]" /> Google Map Location <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href="https://wa.me/9107554481984"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#A8D0A6] text-[#101827] font-bold text-xs hover:bg-[#96c494] transition-all shadow-md"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Support
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:w-7/12">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-foreground/10 rounded-[2.5rem] p-6 sm:p-10 relative overflow-hidden shadow-xl"
            >
              {/* Form Tabs */}
              <div className="flex items-center p-1 bg-foreground/5 rounded-full mb-8 w-fit">
                <button 
                  onClick={() => setActiveForm("enquiry")}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${activeForm === "enquiry" ? "bg-[#A8D0A6] text-[#101827] shadow-md" : "text-foreground/60 hover:text-foreground"}`}
                >
                  General Enquiry
                </button>
                <button 
                  onClick={() => setActiveForm("project")}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${activeForm === "project" ? "bg-[#A8D0A6] text-[#101827] shadow-md" : "text-foreground/60 hover:text-foreground"}`}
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
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

function ContactDetail({ icon, title, detail }: { icon: React.ReactNode, title: string, detail: string }) {
  return (
    <div className="flex items-start gap-4 group">
      <div className="w-10 h-10 rounded-2xl bg-[#A8D0A6] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
        {icon}
      </div>
      <div>
        <h4 className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">{title}</h4>
        <p className="text-xs sm:text-sm font-bold text-foreground leading-snug mt-0.5">{detail}</p>
      </div>
    </div>
  );
}

function EnquiryForm() {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Full Name" icon={<User className="w-4 h-4 text-foreground/60" />} />
        <Input placeholder="Email Address" icon={<Mail className="w-4 h-4 text-foreground/60" />} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Phone / WhatsApp Number" icon={<Phone className="w-4 h-4 text-foreground/60" />} />
        <Input placeholder="City / District" icon={<MapPin className="w-4 h-4 text-foreground/60" />} />
      </div>
      <Input placeholder="Subject (Vertical of Interest)" icon={<Building2 className="w-4 h-4 text-foreground/60" />} />
      <div className="relative">
        <textarea 
          placeholder="How can AQUATIC Nature help you?" 
          rows={4}
          className="w-full bg-background border border-foreground/10 rounded-2xl p-4 text-xs font-medium focus:outline-none focus:border-[#A8D0A6] transition-colors resize-none"
        />
      </div>
      <Button className="w-full h-12 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full text-xs font-black tracking-widest uppercase shadow-xl transition-all">
        Send Message <Send className="ml-2 w-4 h-4" />
      </Button>
    </form>
  );
}

function ProjectForm() {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Organization / NGO / FPO Name" icon={<Building2 className="w-4 h-4 text-foreground/60" />} />
        <Input placeholder="Contact Person Name" icon={<User className="w-4 h-4 text-foreground/60" />} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Email Address" icon={<Mail className="w-4 h-4 text-foreground/60" />} />
        <Input placeholder="Phone Number" icon={<Phone className="w-4 h-4 text-foreground/60" />} />
      </div>
      <div className="relative">
        <textarea 
          placeholder="Describe your Project Proposal / DPR Requirements / Partnership Scope..." 
          rows={4}
          className="w-full bg-background border border-foreground/10 rounded-2xl p-4 text-xs font-medium focus:outline-none focus:border-[#A8D0A6] transition-colors resize-none"
        />
      </div>
      <Button className="w-full h-12 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-full text-xs font-black tracking-widest uppercase shadow-xl transition-all">
        Submit Project Proposal <Send className="ml-2 w-4 h-4" />
      </Button>
      <p className="text-[10px] text-center text-foreground/50 font-medium">
        Our consultancy team (AQUACONS) will respond within 24 hours.
      </p>
    </form>
  );
}

function Input({ placeholder, icon }: { placeholder: string, icon: React.ReactNode }) {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 group-focus-within:text-[#A8D0A6] transition-colors">
        {icon}
      </div>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full bg-background border border-foreground/10 rounded-full h-12 pl-11 pr-4 text-xs font-medium focus:outline-none focus:border-[#A8D0A6] transition-all placeholder:text-foreground/40"
      />
    </div>
  );
}
