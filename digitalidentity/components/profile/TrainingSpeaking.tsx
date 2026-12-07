"use client";
import { ArrowUpRight, Mic, Presentation } from "lucide-react";
import { useState } from "react";
import { EnquiryModal } from "./EnquiryModal";

export function TrainingSpeaking() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto border-t border-white/10">
      <div className="bg-[#1a1a1a] border border-white/5 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-6">
            <Mic className="text-orange" size={28} />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Training & Speaking</h2>
          </div>
          <p className="text-white/60 text-lg leading-relaxed mb-8">
            Available for institutional capacity building, workshop facilitation, guest speaking, panel moderation, and entrepreneurship sessions. Equipping individuals and organisations with practical, actionable knowledge.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-sm text-white/80">
             <li className="flex items-center gap-2"><Presentation size={16} className="text-orange"/> Corporate Training</li>
             <li className="flex items-center gap-2"><Presentation size={16} className="text-orange"/> School & University Workshops</li>
             <li className="flex items-center gap-2"><Presentation size={16} className="text-orange"/> Youth Development Programmes</li>
             <li className="flex items-center gap-2"><Presentation size={16} className="text-orange"/> Entrepreneurship Bootcamps</li>
             <li className="flex items-center gap-2"><Presentation size={16} className="text-orange"/> Guest Speaking</li>
             <li className="flex items-center gap-2"><Presentation size={16} className="text-orange"/> Panel Discussions</li>
          </ul>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 bg-white text-charcoal px-8 py-4 rounded-xl font-bold text-sm hover:bg-white/90 transition-colors"
          >
            Book a Training / Speaking Engagement <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} initialCategory="Training & Workshops" />
    </section>
  );
}