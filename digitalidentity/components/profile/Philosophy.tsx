"use client";
import { motion } from "framer-motion";

export function Philosophy({ text, closing }: { text: string; closing: string }) {
  return (
    <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto mt-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-8 text-balance">
            Purpose Beyond <br />
            <span className="text-orange">Possibility.</span>
          </h3>

          <div className="space-y-6 text-lg md:text-xl text-white/60 font-light leading-relaxed whitespace-pre-wrap">
            {text}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative lg:pl-12"
        >
          <p className="text-3xl md:text-5xl font-bold tracking-tighter leading-[1.15] text-white text-balance">
            "{closing}"
          </p>

          <div className="mt-8">
            <span className="text-sm font-bold tracking-widest text-white/40 uppercase">
              Katasha Siuluta
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}