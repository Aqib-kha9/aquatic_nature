"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCollection } from "@/lib/useContent";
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
  ChevronDown,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

type FormType = "enquiry" | "project";

/** Contact snapshot read from the siteConfig singleton (seeded via §4.1). */
interface ContactDetailsDoc {
  regionalOffice: string;
  email: string;
  phone: string;
  mapQuery?: string;
  whatsapp?: { primary?: string };
}

interface StateClusterItem {
  state: string;
  code?: string;
}

const operationalStatesFallback: StateClusterItem[] = [
  { state: "Madhya Pradesh", code: "MP" },
  { state: "Uttar Pradesh", code: "UP" },
  { state: "Chhattisgarh", code: "CG" },
  { state: "Rajasthan", code: "RJ" },
  { state: "Maharashtra", code: "MH" },
  { state: "Assam", code: "AS" },
];

/** Pixel-identical fallback — mirrors the values the site rendered before the swap. */
const contactDetailsFallback: ContactDetailsDoc = {
  regionalOffice: "Shahpura Near Bansal Hospital , Bhopal 462016",
  email: "support@aquaticnature.in",
  phone: "0755-4481984",
  mapQuery: "Bansal Hospital, Shahpura, Bhopal, Madhya Pradesh",
  whatsapp: { primary: "9107554481984" },
};

export default function Contact() {
  const [activeForm, setActiveForm] = useState<FormType>("enquiry");

  const [companyDocs] = useCollection<ContactDetailsDoc>("siteConfig", {}, [contactDetailsFallback]);
  const [operationalStates] = useCollection<StateClusterItem>("operationalClusters", undefined, operationalStatesFallback);
  const details = companyDocs[0] ?? contactDetailsFallback;

  const whatsappNumber = details.whatsapp?.primary ?? details.phone.replace(/\D/g, "");
  const mapQuery = details.mapQuery ?? details.regionalOffice;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const mapsEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background relative overflow-hidden font-heading border-t border-foreground/5">
      <div className="container mx-auto px-2 max-w-[1400px] space-y-12">
        
        {/* ── TOP SECTION HEADER BAR: ALL CONTACT DETAILS & BUTTONS ── */}
        <div className="space-y-8 pb-8 border-b border-foreground/10">
          
          {/* Header Title & Subtext */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-primary" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-foreground/50 uppercase">CONTACT US & HEADQUARTERS</span>
              </div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl lg:text-5xl font-black tracking-tight text-foreground leading-tight"
              >
                Get in Touch With <span className="text-brand-secondary italic font-light">AQUATIC Nature</span>
              </motion.h2>

              <p className="text-foreground/80 font-medium text-xs sm:text-sm leading-relaxed">
                Have questions about our verticals, DPR consultancy, bio-inputs, aquaculture services, or food processing unit? We are here to help.
              </p>
            </div>

            {/* Direct Action Pill Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-background font-black text-xs hover:opacity-90 transition-all shadow-md uppercase tracking-wider"
              >
                <MapPin className="w-4 h-4 text-brand-secondary" /> Google Map Location <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-primary text-brand-on-primary font-black text-xs hover:bg-brand-hover transition-all shadow-md uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4 fill-brand-dark" /> WhatsApp Support
              </a>
            </div>
          </div>

          {/* 3 Contact Details Grid across Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-primary/20 border border-brand-primary/40 flex items-center justify-center shrink-0 text-brand-dark dark:text-brand-primary">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Head Office Address</span>
                <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                  {details.regionalOffice}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-secondary/20 border border-brand-secondary/40 flex items-center justify-center shrink-0 text-brand-secondary">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Phone Number</span>
                <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                  {details.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-primary/20 border border-brand-primary/40 flex items-center justify-center shrink-0 text-brand-dark dark:text-brand-primary">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-foreground/50 uppercase">Email Address</span>
                <p className="text-xs sm:text-sm font-extrabold text-foreground leading-snug">
                  {details.email}
                </p>
              </div>
            </div>

          </div>

          {/* Operational States Strip (6 States) */}
          <div className="pt-4 border-t border-foreground/10 flex flex-col sm:flex-row sm:items-center gap-3 font-mono">
            <span className="text-[10px] font-bold tracking-widest text-foreground/50 uppercase shrink-0">
              Operational Presence ({operationalStates.length} States):
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {operationalStates.map((cluster) => (
                <span
                  key={cluster.state}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/15 border border-brand-primary/30 text-[11px] font-extrabold text-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                  {cluster.state}
                </span>
              ))}
            </div>
          </div>

        </div>


        {/* ── MAIN 2-COLUMN GRID: GOOGLE MAP ON LEFT, FORM ON RIGHT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Side (6 Cols): Interactive Google Map */}
          <div className="lg:col-span-6 w-full min-h-[420px] lg:min-h-[500px] rounded-[15px] overflow-hidden border border-foreground/15 relative">
             <iframe
               title="AQUATIC Nature Bhopal Headquarters Map"
               src={mapsEmbedSrc}
               className="w-full h-full min-h-[420px] lg:min-h-[500px] border-0"
               allowFullScreen
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
             />
             <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md border border-foreground/15 px-4 py-2 rounded-full pointer-events-none flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-secondary" />
                <span className="text-xs font-mono font-bold text-foreground">Bhopal Headquarters Map</span>
             </div>
          </div>

          {/* Right Side (6 Cols): Interactive Form */}
          <div className="lg:col-span-6 w-full space-y-6 flex flex-col justify-center">
            
            {/* Form Mode Selector Tabs */}
            <div className="flex items-center p-1 bg-foreground/5 border border-foreground/10 rounded-full w-fit">
              <button 
                onClick={() => setActiveForm("enquiry")}
                className={`px-6 py-2.5 rounded-full text-xs font-mono font-black tracking-wider uppercase transition-all ${activeForm === "enquiry" ? "bg-brand-primary text-brand-on-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
              >
                General Enquiry
              </button>
              <button 
                onClick={() => setActiveForm("project")}
                className={`px-6 py-2.5 rounded-full text-xs font-mono font-black tracking-wider uppercase transition-all ${activeForm === "project" ? "bg-brand-primary text-brand-on-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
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

/** Shared submit helper for the two contact forms (same route as /contact page). */
async function postEnquiry(payload: Record<string, string>, kind: "enquiry" | "project") {
  const res = await fetch("/api/submissions/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, ...payload }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body?.error || "Something went wrong. Please try again.");
  return body;
}

function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSending(true);
    const data = new FormData(e.currentTarget);
    try {
      await postEnquiry({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        city: String(data.get("city") ?? ""),
        subject: String(data.get("subject") ?? ""),
        message: String(data.get("message") ?? ""),
      }, "enquiry");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-[15px] bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 font-mono">
        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
        <h4 className="text-xl font-black font-heading text-emerald-900 dark:text-emerald-300">Thank You!</h4>
        <p className="text-xs text-emerald-800 dark:text-emerald-200">
          Your general inquiry has been received. Our team will get back to you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="px-6 py-2 rounded-full bg-emerald-600 text-white font-mono font-bold text-xs uppercase"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input name="name" placeholder="Full Name" icon={<User className="w-4 h-4 text-foreground/50" />} required />
        <Input name="email" placeholder="Email Address" type="email" icon={<Mail className="w-4 h-4 text-foreground/50" />} required />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input name="phone" placeholder="Phone / WhatsApp Number" type="tel" icon={<Phone className="w-4 h-4 text-foreground/50" />} required />
        <Input name="city" placeholder="City / District" icon={<MapPin className="w-4 h-4 text-foreground/50" />} required />
      </div>

      {/* Subject Dropdown */}
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 pointer-events-none">
          <Building2 className="w-4 h-4" />
        </div>
        <select 
          name="subject"
          className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-10 text-xs font-semibold text-foreground focus:outline-none focus:border-brand-primary appearance-none cursor-pointer"
          defaultValue=""
          required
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
          name="message"
          required
          placeholder="How can AQUATIC Nature help you?" 
          rows={4}
          className="w-full bg-background border border-foreground/15 rounded-[15px] p-4 text-xs font-medium text-foreground focus:outline-none focus:border-brand-primary transition-colors resize-none placeholder:text-foreground/50"
        />
      </div>

      {error && (
        <p className="text-[11px] font-mono text-red-500 font-bold">{error}</p>
      )}

      <Button type="submit" size="lg" disabled={sending} className="w-full h-13 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-full text-xs font-mono font-black tracking-widest uppercase shadow-md transition-all hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100">
        {sending ? "Sending..." : <>Send Message <Send className="ml-2 w-4 h-4 stroke-[2.5]" /></>}
      </Button>
    </form>
  );
}

function ProjectForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSending(true);
    const data = new FormData(e.currentTarget);
    try {
      await postEnquiry({
        name: String(data.get("contactPerson") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        city: String(data.get("cityState") ?? ""),
        subject: String(data.get("projectType") ?? ""),
        message: String(data.get("message") ?? ""),
      }, "project");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-[15px] bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 font-mono">
        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
        <h4 className="text-xl font-black font-heading text-emerald-900 dark:text-emerald-300">Proposal Received!</h4>
        <p className="text-xs text-emerald-800 dark:text-emerald-200">
          Your project proposal has been received. Our consultancy team (AQUACONS) will review and respond within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="px-6 py-2 rounded-full bg-emerald-600 text-white font-mono font-bold text-xs uppercase"
        >
          Submit Another Proposal
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input name="organization" placeholder="Organization / NGO / FPO Name" icon={<Building2 className="w-4 h-4 text-foreground/50" />} required />
        <Input name="contactPerson" placeholder="Contact Person Name" icon={<User className="w-4 h-4 text-foreground/50" />} required />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input name="email" placeholder="Email Address" type="email" icon={<Mail className="w-4 h-4 text-foreground/50" />} required />
        <Input name="phone" placeholder="Phone / WhatsApp Number" type="tel" icon={<Phone className="w-4 h-4 text-foreground/50" />} required />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input name="cityState" placeholder="City / District / State" icon={<MapPin className="w-4 h-4 text-foreground/50" />} required />
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 pointer-events-none">
            <Building2 className="w-4 h-4" />
          </div>
          <select
            name="projectType"
            className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-10 text-xs font-semibold text-foreground focus:outline-none focus:border-brand-primary appearance-none cursor-pointer"
            defaultValue="dpr"
            required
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
          name="message"
          required
          placeholder="Describe your Project Proposal / DPR Requirements / Partnership Scope..."
          rows={4}
          className="w-full bg-background border border-foreground/15 rounded-[15px] p-4 text-xs font-medium text-foreground focus:outline-none focus:border-brand-primary transition-colors resize-none placeholder:text-foreground/50"
        />
      </div>

      {error && (
        <p className="text-[11px] font-mono text-red-500 font-bold">{error}</p>
      )}

      <Button type="submit" size="lg" disabled={sending} className="w-full h-13 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-full text-xs font-mono font-black tracking-widest uppercase shadow-md transition-all hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100">
        {sending ? "Submitting..." : <>Submit Project Proposal <Send className="ml-2 w-4 h-4 stroke-[2.5]" /></>}
      </Button>

      <p className="text-[11px] font-mono text-center text-foreground/60 font-bold pt-1">
        Our consultancy team (AQUACONS) will review and respond within 24 hours.
      </p>
    </form>
  );
}

function Input({ name, placeholder, icon, type = "text", required = false }: { name?: string, placeholder: string, icon: React.ReactNode, type?: string, required?: boolean }) {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50 group-focus-within:text-brand-primary transition-colors">
        {icon}
      </div>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-background border border-foreground/15 rounded-[15px] h-12 pl-11 pr-4 text-xs font-semibold text-foreground focus:outline-none focus:border-brand-primary transition-all placeholder:text-foreground/50"
      />
    </div>
  );
}
