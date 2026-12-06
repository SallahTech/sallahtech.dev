"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";

/**
 * A screenshot inside a small browser frame.
 * Scrolling the page drifts the image (parallax); hovering scrolls the screenshot itself.
 */
export function Preview({ src, host, alt }: { src: string; host: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [missing, setMissing] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <div ref={ref} className="group/preview overflow-hidden rounded-xl border border-line bg-[#050504]">
      <div className="flex items-center gap-3 border-b border-line px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#3a3830]" />
          <span className="size-2.5 rounded-full bg-[#3a3830]" />
          <span className="size-2.5 rounded-full bg-[#3a3830]" />
        </span>
        <span className="flex-1 truncate rounded-md bg-[#141411] px-3 py-1 text-center font-mono text-xs text-muted">
          {host}
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden">
        {missing ? (
          <div className="grid h-full place-items-center p-6 text-center font-mono text-xs text-dim">
            No screenshot yet. Run <code className="text-muted">yarn shots</code>.
          </div>
        ) : (
          <motion.div style={{ y }} className="absolute inset-[-7%_0]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1200px) 620px, 100vw"
              onError={() => setMissing(true)}
              className="object-cover object-top transition-[object-position] duration-[5s] ease-in-out group-hover/preview:object-bottom motion-reduce:transition-none"
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
