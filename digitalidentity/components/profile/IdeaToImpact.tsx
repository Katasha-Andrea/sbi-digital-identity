"use client";
import { motion } from "framer-motion";
import { ideaToImpactData } from "@/lib/data/profileData";

export function IdeaToImpact() {
  return (
    <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto border-t border-white/10">
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-4">From Idea to Impact</h2>
        <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
          Great ideas need more than inspiration. They need strategy, execution and the right people to bring them to life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
        {/* Connecting line for desktop */}
        <div className="hidden md:block absolute top-8 left-0 w-full h-px bg-white/10 z-0" />

        {ideaToImpactData.map((item, index) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative z-10 flex flex-col"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center mb-6 shadow-xl">
              <span className="text-orange font-mono font-bold text-xl">{item.step}</span>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}