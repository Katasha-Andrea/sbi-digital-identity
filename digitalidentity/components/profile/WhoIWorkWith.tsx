"use client";
import { motion } from "framer-motion";
import { audiencesData } from "@/lib/data/profileData";
import { UserCircle } from "lucide-react";

export function WhoIWorkWith() {
  return (
    <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto border-t border-white/10">
      <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-12">Who I Work With</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {audiencesData.map((audience, index) => (
          <motion.div
            key={audience}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="flex items-center gap-4 bg-[#1a1a1a] border border-white/5 rounded-2xl p-5 hover:border-orange/30 transition-colors"
          >
            <UserCircle size={20} className="text-orange/60 shrink-0" />
            <span className="text-white/80 font-medium text-sm">{audience}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}