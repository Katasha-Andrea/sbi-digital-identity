"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, MonitorCog, Megaphone, GraduationCap, TrendingUp, MonitorPlay, Mic, Share2, Handshake, ArrowUpRight, Plus, Minus } from "lucide-react";
import { servicesData } from "@/lib/data/profileData";
import { EnquiryModal } from "./EnquiryModal";
import { TiltCard } from "@/components/ui/TiltCard";

const iconMap: Record<string, any> = {
  Users, MonitorCog, Megaphone, GraduationCap, TrendingUp, MonitorPlay, Mic, Share2, Handshake
};

export function ServicesExpertise() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const handleCtaClick = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setModalOpen(true);
  };

  return (
    <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-4">
          What I Do
        </h2>
        <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
          Turning ideas into opportunities, businesses into brands, and challenges into solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000 items-start">
        {servicesData.map((service) => {
          const Icon = iconMap[service.iconName] || Users;
          const isExpanded = expandedId === service.id;

          return (
            <TiltCard key={service.id} className={`h-full ${isExpanded ? 'md:col-span-2 lg:col-span-3' : ''}`}>
              <div className="bg-[#1a1a1a] border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col h-full transition-colors duration-300 group-hover:border-orange/30">

                <div className="flex items-center justify-between mb-6">
                  <span className="text-white/20 font-mono text-xl font-bold">{service.number}</span>
                  <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-orange/10 transition-colors duration-300">
                    <Icon size={24} className="text-white/40 group-hover:text-orange transition-colors duration-300" />
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">{service.title}</h3>
                  {service.organisation && (
                    <p className="text-orange text-xs font-semibold uppercase tracking-wider">{service.organisation}</p>
                  )}
                </div>

                <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>

                <button
                  onClick={() => setExpandedId(isExpanded ? null : service.id)}
                  className="flex items-center justify-between w-full pt-4 border-t border-white/10 text-sm font-semibold text-white/80 hover:text-white transition-colors"
                >
                  <span>{isExpanded ? "Hide Details" : "View Areas of Work"}</span>
                  {isExpanded ? <Minus size={16} className="text-orange" /> : <Plus size={16} className="text-orange" />}
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-white/10">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 mb-8">
                          {service.areas.map((area, i) => (
                            <li key={i} className="text-white/50 text-sm flex items-start gap-2">
                              <span className="text-orange/50 mt-0.5">-</span>
                              {area}
                            </li>
                          ))}
                        </ul>

                        <button
                          onClick={() => handleCtaClick(service.title)}
                          className="flex items-center justify-center gap-2 bg-orange text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-orange/90 transition-colors w-full sm:w-auto"
                        >
                          {service.cta} <ArrowUpRight size={16} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </TiltCard>
          );
        })}
      </div>

      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} initialCategory={selectedService} />
    </section>
  );
}