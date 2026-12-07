"use client";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import { organisationsData } from "@/lib/data/profileData";
import { TiltCard } from "@/components/ui/TiltCard";

export function OrganisationsVentures() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto mt-8">
      <div className="mb-10">
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Organisations & Ventures</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1000">
        {organisationsData.map((org, i) => (
          <motion.div
            key={org.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <TiltCard className="h-full cursor-default">
              <div className="h-full bg-[#1a1a1a] border border-white/5 rounded-3xl p-8 flex flex-col justify-between group-hover:border-orange/30 transition-colors duration-300">

                <div className="mb-8">
                  <Building2 size={28} className="text-white/20 group-hover:text-orange transition-colors duration-300" />
                </div>

                <div>
                  <h4 className="font-bold text-xl text-white leading-tight mb-3 group-hover:text-white/90">
                    {org.name}
                  </h4>
                  <p className="text-xs font-bold text-orange tracking-wider uppercase mb-4">
                    {org.role}
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {org.description}
                  </p>
                </div>

              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}