"use client";
import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { EnquiryModal } from "./EnquiryModal";

export function LetsWorkTogether() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto text-center border-t border-white/10 mt-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-orange/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 text-balance">
          Have an idea? <br className="hidden md:block" /> <span className="text-orange">Let's build something.</span>
        </h2>
        <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl mx-auto mb-12 text-balance">
          Whether you are building a business, developing a digital solution, growing a brand, organising a training programme or exploring a partnership, I would be glad to hear from you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-orange/90 transition-all hover:scale-105 shadow-xl shadow-orange/20"
          >
            Work With Me <ArrowUpRight size={20} />
          </button>

          <a
            href="mailto:katashahatz@gmail.com"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all"
          >
            <Mail size={20} /> Email Directly
          </a>
        </div>
      </div>
      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} initialCategory="Other Enquiries" />
    </section>
  );
}