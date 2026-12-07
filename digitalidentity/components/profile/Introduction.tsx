"use client";
import { motion } from "framer-motion";

export function Introduction({ text }: { text: string }) {
  return (
    <section className="py-16 md:py-24 px-6 max-w-4xl mx-auto mt-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.1] text-white text-balance">
          {text}
        </p>
      </motion.div>
    </section>
  );
}