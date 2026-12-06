"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin bar down the left edge that fills as you read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleY }}
      className="fixed left-0 top-0 z-40 hidden h-screen w-[3px] origin-top bg-signal md:block"
    />
  );
}
