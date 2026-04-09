"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-[600px] md:min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-obsidian)] w-full rounded-md z-0",
        className
      )}
    >
      <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0 ">
        <motion.div
          initial={{ opacity: 0.5, width: "min(15rem, 25vw)" }}
          whileInView={{ opacity: 1, width: "min(30rem, 50vw)" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-[var(--color-rose-gold)] via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top] transform-gpu will-change-transform"
        >
          <div className="absolute  w-[100%] left-0 bg-[var(--color-obsidian)] h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute  w-40 h-[100%] left-0 bg-[var(--color-obsidian)]  bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.5, width: "min(15rem, 25vw)" }}
          whileInView={{ opacity: 1, width: "min(30rem, 50vw)" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-[var(--color-rose-gold)] text-white [--conic-position:from_290deg_at_center_top] transform-gpu will-change-transform"
        >
          <div className="absolute  w-40 h-[100%] right-0 bg-[var(--color-obsidian)]  bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute  w-[100%] right-0 bg-[var(--color-obsidian)] h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-[var(--color-obsidian)] blur-2xl transform-gpu"></div>
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md transform-gpu"></div>
        <div className="absolute inset-auto z-50 h-36 w-[min(28rem,100vw)] -translate-y-1/2 rounded-full bg-[var(--color-rose-gold)] opacity-50 blur-3xl transform-gpu"></div>
        <motion.div
          initial={{ width: "min(8rem, 15vw)" }}
          whileInView={{ width: "min(16rem, 30vw)" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-[var(--color-rose-gold)] blur-2xl transform-gpu will-change-transform"
        ></motion.div>
        <motion.div
          initial={{ width: "min(15rem, 25vw)" }}
          whileInView={{ width: "min(30rem, 50vw)" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-[var(--color-rose-gold)] transform-gpu will-change-transform"
        ></motion.div>

        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-[var(--color-obsidian)] "></div>
      </div>

      <div className="relative z-50 flex -translate-y-80 flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
};
