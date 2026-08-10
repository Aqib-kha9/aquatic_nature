"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, MessageSquare, Phone, GraduationCap, BookOpen, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export type ModalType = "admission" | "contact";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: ModalType;
}

export default function FormModal({ isOpen, onClose, type }: FormModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-2xl bg-background rounded-[2.5rem] border border-foreground/5 shadow-2xl p-8 lg:p-12 overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black tracking-tighter text-foreground leading-none italic uppercase">
                  {type === "admission" ? "Admissions" : "Contact Us"}
                </h2>
                <p className="text-foreground/40 text-[10px] font-bold tracking-widest uppercase mt-2">
                  {type === "admission" ? "Secure your child's future at J.B Inter Collage" : "Get in touch with our team"}
                </p>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            {type === "admission" ? <AdmissionForm /> : <EnquiryForm />}

            {/* Abstract Background Element */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function EnquiryForm() {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input placeholder="Your Full Name" icon={<User className="w-4 h-4" />} />
        <Input placeholder="Email Address" icon={<Mail className="w-4 h-4" />} />
      </div>
      <Input placeholder="Subject" icon={<MessageSquare className="w-4 h-4" />} />
      <div className="relative">
        <textarea 
          placeholder="How can we help you?" 
          rows={4}
          className="w-full bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-6 text-sm font-bold focus:outline-none focus:border-primary transition-colors resize-none italic"
        />
      </div>
      <Button className="w-full h-14 bg-primary text-primary-foreground rounded-full text-xs font-black tracking-widest uppercase shadow-xl hover:scale-[1.01] transition-all">
        Send Message <Send className="ml-2 w-4 h-4" />
      </Button>
    </form>
  );
}

function AdmissionForm() {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input placeholder="Student's Name" icon={<GraduationCap className="w-4 h-4" />} />
        <Input placeholder="Parent / Guardian Name" icon={<User className="w-4 h-4" />} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input placeholder="Contact Number" icon={<Phone className="w-4 h-4" />} />
        <div className="relative group">
          <BookOpen className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-primary transition-colors" />
          <select className="w-full bg-foreground/[0.03] border border-foreground/5 rounded-full h-14 pl-14 pr-6 text-sm font-bold appearance-none italic focus:outline-none focus:border-primary transition-all cursor-pointer">
            <option value="" disabled selected>Grade Applying For</option>
            {['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'].map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
        </div>
      </div>
      <Button className="w-full h-14 bg-primary text-primary-foreground rounded-full text-xs font-black tracking-widest uppercase shadow-xl hover:scale-[1.02] transition-all">
        Submit Application <Send className="ml-2 w-4 h-4" />
      </Button>
      <p className="text-[10px] text-center text-foreground/30 font-bold uppercase tracking-widest">
        Our admission counselor will contact you shortly.
      </p>
    </form>
  );
}

function Input({ placeholder, icon }: { placeholder: string, icon: React.ReactNode }) {
  return (
    <div className="relative group">
      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-foreground/20 group-focus-within:text-primary transition-colors">
        {icon}
      </div>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full bg-foreground/[0.03] border border-foreground/5 rounded-full h-14 pl-14 pr-6 text-sm font-bold focus:outline-none focus:border-primary transition-all placeholder:text-foreground/20 italic"
      />
    </div>
  );
}
