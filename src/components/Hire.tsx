"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SERVICES, SITE } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Hire() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });

  // The page floods orange as this section arrives.
  const bg = useTransform(scrollYProgress, [0.3, 1], ["#0b0b0a", "#ff5a1f"]);
  const fg = useTransform(scrollYProgress, [0.3, 1], ["#f4f2ec", "#131313"]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.82, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -80, 0]);

  return (
    <motion.section ref={ref} id="hire" style={{ backgroundColor: bg, color: fg }} className="mt-24">
      <div className="mx-auto max-w-[1320px] px-8 py-28">
        <motion.h2
          style={{ scale, x }}
          className="origin-left font-display text-[clamp(56px,9vw,150px)] font-extrabold leading-[0.86] tracking-[-0.05em]"
        >
          Let&apos;s build
          <br />
          yours.
        </motion.h2>

        <div className="mt-16 grid gap-12 [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
          <Reveal>
            <p className="max-w-[480px] text-[19px] leading-relaxed">
              I take on a few projects next to my day job. Fixed scope agreed up front, a demo you
              can click every week, and I stay around after launch.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:max-w-[360px]">
              <a
                href={SITE.booking}
                className="rounded-lg bg-ink px-6 py-[18px] text-center font-semibold text-paper no-underline transition hover:-translate-y-0.5"
              >
                Book a call
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="rounded-lg border-2 border-current px-6 py-4 text-center font-semibold no-underline transition hover:-translate-y-0.5"
              >
                {SITE.email}
              </a>
            </div>
          </Reveal>

          <ul className="flex flex-col">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="list-none border-t border-current/25 py-6 last:border-b">
                <Reveal delay={i * 0.08} y={24}>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <strong className="text-xl font-semibold">{s.title}</strong>
                    <span className="font-mono text-sm">{s.price}</span>
                  </div>
                  <p className="mt-2 leading-relaxed opacity-80">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
