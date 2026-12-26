"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

export const INDUSTRIAL_EASE: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

export const textRevealVariants: Variants = {
  hidden: { y: "105%" },
  visible: {
    y: 0,
    transition: { duration: 0.95, ease: INDUSTRIAL_EASE },
  },
};

export function RevealLine({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className="text-reveal-mask overflow-hidden">
      <motion.div
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease: INDUSTRIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function SectionFadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: INDUSTRIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
