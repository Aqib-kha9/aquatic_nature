"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Briefcase, MapPin, Building, Send, CheckCircle2, ChevronRight, X, UploadCloud } from "lucide-react";
import Link from "next/link";
import { openPositions } from "@/data/jobs";

export default function JobDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Find job from data
  const job = openPositions.find((j) => j.id.toString() === id);

  useEffect(() => {
    if (!job && id) {
      router.replace("/careers");
    }
  }, [job, id, router]);

  if (!job) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-background text-foreground font-sans pt-24 sm:pt-28 pb-16 sm:pb-20">
      <section className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Back Link */}
        <Link href="/careers" className="inline-flex items-center gap-2 text-foreground/60 hover:text-[#A8D0A6] font-mono text-xs uppercase tracking-widest transition-colors mb-8 sm:mb-12">
          <ArrowLeft className="w-4 h-4" /> BACK TO CAREERS
        </Link>

        {/* Job Header */}
        <div className="space-y-6 border-b border-foreground/10 pb-8 sm:pb-12 mb-8 sm:mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-1.5 rounded-full bg-[#A8D0A6]/20 text-[#A8D0A6] font-mono font-black text-[10px] uppercase tracking-widest">
              {job.department}
            </span>
            <span className="px-4 py-1.5 rounded-full border border-foreground/10 text-foreground/70 font-mono font-black text-[10px] uppercase tracking-widest">
              {job.type}
            </span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-foreground tracking-tight leading-tight">
            {job.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-xs sm:text-sm font-mono text-foreground/60 tracking-wider uppercase pt-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4" />
              <span>Aquatic Nature Pvt Ltd</span>
            </div>
          </div>
        </div>

        {/* Job Description */}
        <div className="space-y-10">
          <div>
            <h3 className="font-heading font-bold text-xl sm:text-2xl mb-4 text-[#A8D0A6]">About The Role</h3>
            <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
              {job.description}
            </p>
          </div>

          {job.responsibilities && job.responsibilities.length > 0 && (
            <div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl mb-4 text-[#A8D0A6]">Key Responsibilities</h3>
              <ul className="space-y-3">
                {job.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-foreground/80 leading-relaxed">
                    <ChevronRight className="w-5 h-5 text-[#A8D0A6] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {job.requirements && job.requirements.length > 0 && (
            <div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl mb-4 text-[#A8D0A6]">Requirements</h3>
              <ul className="space-y-3">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-foreground/80 leading-relaxed">
                    <ChevronRight className="w-5 h-5 text-[#A8D0A6] shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-8">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-4 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-lg font-mono font-black text-xs tracking-widest uppercase transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              APPLY FOR THIS ROLE <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => !isSubmitting && !isSubmitted && setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#101827] w-full max-w-2xl rounded-2xl border border-foreground/10 shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-foreground/10 shrink-0">
                <div>
                  <h3 className="text-xl font-black font-heading text-white">Apply for {job.title}</h3>
                  <p className="text-xs text-white/50 font-mono tracking-wider mt-1">Submit your application below</p>
                </div>
                {!isSubmitting && !isSubmitted && (
                  <button onClick={() => setIsModalOpen(false)} className="p-2 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 space-y-4"
                    >
                      <div className="w-20 h-20 bg-[#A8D0A6]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-[#A8D0A6]" />
                      </div>
                      <h3 className="text-2xl font-black font-heading text-white">Application Received</h3>
                      <p className="text-sm text-white/60 font-mono tracking-wide leading-relaxed max-w-sm mx-auto">
                        Thank you for applying to the {job.title} role. Our HR team will review your resume and contact you soon.
                      </p>
                      <button 
                        onClick={() => {
                          setIsModalOpen(false);
                          setTimeout(() => setIsSubmitted(false), 500); // reset state after close
                        }}
                        className="mt-8 px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold tracking-widest uppercase transition-colors"
                      >
                        Close Window
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-[10px] font-mono text-white/70 uppercase tracking-widest font-bold flex gap-1">Full Name <span className="text-red-400">*</span></label>
                          <input required type="text" id="name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#A8D0A6] transition-colors" placeholder="John Doe" />
                        </div>
                        
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-[10px] font-mono text-white/70 uppercase tracking-widest font-bold flex gap-1">Email Address <span className="text-red-400">*</span></label>
                          <input required type="email" id="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#A8D0A6] transition-colors" placeholder="john@example.com" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-[10px] font-mono text-white/70 uppercase tracking-widest font-bold flex gap-1">Phone Number <span className="text-red-400">*</span></label>
                        <input required type="tel" id="phone" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#A8D0A6] transition-colors" placeholder="+91 XXXXX XXXXX" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-white/70 uppercase tracking-widest font-bold flex gap-1">Upload Resume <span className="text-red-400">*</span></label>
                        <div className="relative w-full border-2 border-dashed border-white/20 hover:border-[#A8D0A6]/50 bg-white/5 hover:bg-white/10 transition-colors rounded-xl p-6 text-center group cursor-pointer">
                          <input 
                            required 
                            type="file" 
                            id="resume" 
                            accept=".pdf,.doc,.docx"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                          />
                          <UploadCloud className="w-8 h-8 text-white/40 group-hover:text-[#A8D0A6] mx-auto mb-3 transition-colors" />
                          <p className="text-sm font-bold text-white mb-1">Click to upload or drag and drop</p>
                          <p className="text-[10px] font-mono text-white/50 uppercase tracking-wider">PDF, DOC, DOCX (Max. 5MB)</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="cover" className="text-[10px] font-mono text-white/70 uppercase tracking-widest font-bold">Cover Letter (Optional)</label>
                        <textarea id="cover" rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#A8D0A6] transition-colors resize-none" placeholder="Tell us why you are a good fit for this role..."></textarea>
                      </div>

                      <div className="pt-4 mt-6 border-t border-white/5">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto sm:float-right px-8 py-4 bg-[#A8D0A6] hover:bg-[#96c494] text-[#101827] rounded-lg font-mono font-black text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
                        >
                          {isSubmitting ? "SUBMITTING..." : "SUBMIT APPLICATION"} 
                          {!isSubmitting && <Send className="w-4 h-4" />}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
