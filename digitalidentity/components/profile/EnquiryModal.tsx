"use client";

import { useState, useEffect } from "react";
import { X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { enquiryCategories } from "@/lib/data/profileData";

export function EnquiryModal({
  isOpen,
  onClose,
  initialCategory
}: {
  isOpen: boolean;
  onClose: () => void;
  initialCategory: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organisation: "",
    category: "",
    title: "",
    description: "",
    timeline: ""
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        organisation: "",
        category: initialCategory || enquiryCategories[0],
        title: "",
        description: "",
        timeline: ""
      });
    }
  }, [isOpen, initialCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Enquiry: ${formData.category} - ${formData.title}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Organisation: ${formData.organisation}\n` +
      `Category: ${formData.category}\n` +
      `Project Title: ${formData.title}\n` +
      `Timeline: ${formData.timeline}\n\n` +
      `Description:\n${formData.description}`
    );

    window.location.href = `mailto:katashahatz@gmail.com?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="relative w-full max-w-2xl bg-[#1a1a1a] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl my-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-2 bg-white/5 rounded-full z-10"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold text-white mb-2 pr-8">Start an Enquiry</h3>
            <p className="text-white/50 text-sm mb-6">
              Let's discuss how we can work together.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Full Name *</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Email *</label>
                  <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Phone</label>
                  <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Organisation (Optional)</label>
                  <input type="text" value={formData.organisation} onChange={e => setFormData({...formData, organisation: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Enquiry Category *</label>
                  <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 appearance-none">
                    {enquiryCategories.map(cat => <option key={cat} value={cat} className="bg-charcoal text-white">{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Project / Engagement Title *</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Expected Timeline (Optional)</label>
                <input type="text" placeholder="e.g., Next 2 weeks, Q3 2024" value={formData.timeline} onChange={e => setFormData({...formData, timeline: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 placeholder-white/20" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Description of Requirement *</label>
                <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 resize-none" />
              </div>

              <button type="submit" className="w-full bg-orange text-white py-4 rounded-xl font-semibold text-sm hover:bg-orange/90 transition-all flex items-center justify-center gap-2 mt-4">
                <Send size={18} /> Send Enquiry via Email
              </button>
              <p className="text-center text-xs text-white/40 mt-2">This will open your default email client to send the enquiry.</p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}