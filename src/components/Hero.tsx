"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { SITE } from "@/lib/site";
import { SiteHeader } from "./SiteHeader";

// Three.js only loads in the browser, after the page is interactive.
const Globe = dynamic(() => import("./globe/Globe"), { ssr: false });

const LINES = [
  <>Software that</>,
  <>reads, writes</>,
  <>
    and <span className="text-signal">stays up.</span>
  </>,
];

const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.7], ["blur(0px)", reduce ? "blur(0px)" : "blur(6px)"]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <Globe progress={scrollYProgress} />

      <SiteHeader />

      <motion.div
        style={{ y: textY, opacity: textOpacity, filter: blur }}
        className="pointer-events-none relative z-10 mx-auto mt-auto w-full max-w-[1320px] px-8 pb-20 pt-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-6 flex items-center gap-2.5 font-mono text-[13px] text-muted"
        >
          <span className="beat size-2 rounded-full bg-up" />
          {SITE.location} · shipping remote, worldwide
        </motion.p>

        <h1 className="max-w-[900px] font-display text-[clamp(54px,9vw,140px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          {LINES.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: reduce ? 0 : "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.65 }}
          className="mt-8 max-w-[540px] text-[19px] leading-relaxed text-[#c9c6ba]"
        >
          I&apos;m Baboucarr. I lead a frontend team on trading software for 20+ brokerages, and I
          run seven products of my own. Move your cursor over the globe, then scroll down and break
          things.
        </motion.p>
      </motion.div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.2em] text-dim md:block"
      >
        scroll
      </motion.div>
    </section>
  );
}
