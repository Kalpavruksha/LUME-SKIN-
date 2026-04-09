"use client";
import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";

export default function LampShowcase() {
  return (
    <section className="bg-[var(--color-obsidian)] w-full pt-10 -mb-20">
      <LampContainer>
        <motion.h1
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mt-8 bg-gradient-to-br from-[var(--color-rose-gold-light)] to-[var(--color-rose-gold-dark)] py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-[var(--color-cream)] md:text-7xl shadow-none"
        >
          Illuminate Your <br /> Skincare Routine
        </motion.h1>
      </LampContainer>
    </section>
  );
}
