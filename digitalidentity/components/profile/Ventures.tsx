"use client";

import { TiltCard } from "@/components/ui/TiltCard";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

export function Ventures() {
  const ventures = [
    { name: "Youth Ignition Innovations Technologies", role: "Founder & CEO" },
    { name: "BO'S Creative Condiments", role: "Director of Branding, Sales & Marketing" },
    { name: "SBI Investments Limited", role: "Director, Digital Technology & Marketing" },
  ];

  return (
    <section className="py-12 px-6 max-w-6xl mx-auto border-t border-white/10">
      <div className="flex items-center gap-3 mb-8">
        <span className="w-2 h-2 rounded-full bg-orange block"></span>
        <h3 className="text-2xl font-bold tracking-tight text-white">
          Ventures & Leadership
        </h3>
      </div>

      {/* Horizontal Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1000">
        {ventures.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <TiltCard className="h-full cursor-default">
              <div className="h-full bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 flex flex-col justify-between group-hover:border-orange/30 transition-colors duration-300">

                <div className="mb-8">
                  <Building2 size={24} className="text-white/20 group-hover:text-orange transition-colors duration-300" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg text-white leading-tight mb-2 group-hover:text-white/90">
                    {v.name}
                  </h4>
                  <p className="text-xs font-semibold text-orange tracking-wider uppercase">
                    {v.role}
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