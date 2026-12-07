"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function IdentityHeader({
  name,
  title,
  positioning
}: {
  name: string;
  title: string;
  positioning: string;
}) {
  const nameParts = name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  return (
    <section className="pt-24 pb-12 px-6 w-full max-w-6xl mx-auto">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center md:text-left"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-orange font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-6"
          >
            SBI Digital Identity
          </motion.p>

          <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter leading-[0.85] text-white mb-6 uppercase">
            {firstName} <br />
            <span className="text-white/60">{lastName}</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 justify-center md:justify-start">
            <p className="text-2xl md:text-3xl text-orange font-serif italic">
              {title}
            </p>
            <p className="text-sm md:text-base text-white/50 tracking-widest uppercase font-semibold mt-2 md:mt-0">
              {positioning}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-64 h-80 md:w-[24rem] md:h-[30rem] shrink-0"
        >
          <div className="absolute inset-0 border border-white/20 rounded-sm translate-x-3 translate-y-3 pointer-events-none" />
          <div className="absolute inset-0 border border-orange/50 rounded-sm -translate-x-3 -translate-y-3 pointer-events-none" />

          <div className="relative w-full h-full overflow-hidden rounded-sm bg-[#1a1a1a]">
            <Image
              src="/images/katasha-profile.jpg"
              alt={name}
              fill
              sizes="(max-width: 768px) 16rem, 24rem"
              className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}