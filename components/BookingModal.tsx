"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Calendar, User, Mail, Phone, Users, FileText, ChevronDown } from "lucide-react";
import { BookingFormData } from "@/types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPackage?: string;
}

const initialForm: BookingFormData = {
  fullName: "",
  email: "",
  phone: "",
  travelDate: "",
  guests: 1,
  packageSelected: "",
  specialRequirements: "",
};

export default function BookingModal({ isOpen, onClose, preselectedPackage = "" }: BookingModalProps) {
  const [form, setForm] = useState<BookingFormData>({ ...initialForm, packageSelected: preselectedPackage });
  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPackage) setForm((f) => ({ ...f, packageSelected: preselectedPackage }));
  }, [preselectedPackage]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const validate = () => {
    const e: Partial<BookingFormData> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (!form.travelDate) e.travelDate = "Travel date is required";
    if (!form.packageSelected.trim()) e.packageSelected = "Please select a package";
    setErrors(e as Partial<BookingFormData>);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ ...initialForm, packageSelected: preselectedPackage });
        onClose();
      }, 3500);
    }
  };

  const Field = ({
    icon: Icon, label, name, type = "text", required = true, ...rest
  }: {
    icon: React.ElementType;
    label: string;
    name: keyof BookingFormData;
    type?: string;
    required?: boolean;
    [key: string]: unknown;
  }) => (
    <div>
      <label className="block text-xs uppercase tracking-widest text-white/50 mb-1.5">{label}</label>
      <div className="relative">
        <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D4AF37]/60" />
        <input
          type={type}
          value={String(form[name])}
          onChange={(e) => setForm((f) => ({ ...f, [name]: type === "number" ? Number(e.target.value) : e.target.value }))}
          required={required}
          className={`w-full bg-[#1a1a1a] border ${errors[name] ? "border-red-500/60" : "border-white/10"} text-white placeholder-white/20 text-sm pl-9 pr-4 py-3 focus:outline-none focus:border-[#D4AF37]/60 transition-colors`}
          {...rest}
        />
      </div>
      {errors[name] && <p className="text-red-400/80 text-xs mt-1">{String(errors[name])}</p>}
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed z-50 inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-[#0f0f0f] border border-[#D4AF37]/20"
          >
            {!submitted ? (
              <>
                {/* Header */}
                <div className="sticky top-0 bg-[#0f0f0f] flex items-center justify-between p-6 border-b border-white/10 z-10">
                  <div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold text-white">
                      Reserve Your Journey
                    </h2>
                    <p className="text-xs text-white/40 tracking-wider mt-0.5">Complete the form below</p>
                  </div>
                  <button onClick={onClose} className="text-white/40 hover:text-white transition-colors p-1">
                    <X size={20} />
                  </button>
                </div>
                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <Field icon={User} label="Full Name" name="fullName" placeholder="Your full name" />
                  <Field icon={Mail} label="Email Address" name="email" type="email" placeholder="you@example.com" />
                  <Field icon={Phone} label="Phone Number" name="phone" placeholder="+27 000 000 000" />
                  <div className="grid grid-cols-2 gap-4">
                    <Field icon={Calendar} label="Travel Date" name="travelDate" type="date" />
                    <Field icon={Users} label="Guests" name="guests" type="number" min={1} max={20} />
                  </div>
                  {/* Package */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-1.5">Package Selected</label>
                    <div className="relative">
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4AF37]/60 pointer-events-none" />
                      <input
                        type="text"
                        value={form.packageSelected}
                        onChange={(e) => setForm((f) => ({ ...f, packageSelected: e.target.value }))}
                        placeholder="Enter or describe package"
                        className={`w-full bg-[#1a1a1a] border ${errors.packageSelected ? "border-red-500/60" : "border-white/10"} text-white placeholder-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37]/60 transition-colors`}
                      />
                    </div>
                    {errors.packageSelected && <p className="text-red-400/80 text-xs mt-1">{errors.packageSelected}</p>}
                  </div>
                  {/* Special Requirements */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-1.5">Special Requirements</label>
                    <div className="relative">
                      <FileText size={14} className="absolute left-3 top-3.5 text-[#D4AF37]/60" />
                      <textarea
                        value={form.specialRequirements}
                        onChange={(e) => setForm((f) => ({ ...f, specialRequirements: e.target.value }))}
                        rows={3}
                        placeholder="Dietary needs, accessibility requirements, preferences..."
                        className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-sm pl-9 pr-4 py-3 focus:outline-none focus:border-[#D4AF37]/60 transition-colors resize-none"
                      />
                    </div>
                  </div>
                  {/* Gold divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#D4AF37] text-black font-semibold tracking-widest uppercase text-sm hover:bg-[#F0D060] transition-all duration-300"
                  >
                    Confirm Booking Request
                  </button>
                  <p className="text-center text-xs text-white/30">
                    Our team will contact you within 24 hours to confirm your booking.
                  </p>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                >
                  <CheckCircle size={64} className="text-[#D4AF37] mb-6" />
                </motion.div>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-bold text-white mb-3">
                  Booking Received!
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Thank you, <span className="text-[#D4AF37]">{form.fullName}</span>. Your booking request has been submitted. Our team will contact you at {form.email} within 24 hours to confirm.
                </p>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
