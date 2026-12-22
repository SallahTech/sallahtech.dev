"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { PROJECTS, type Project } from "@/lib/projects";
import { Demo } from "./demos/Demos";
import { Preview } from "./Preview";
import { Reveal, WordReveal } from "./Reveal";

const TABS = [
  { id: "preview", label: "Preview" },
  { id: "try", label: "Try it" },
] as const;

function Tabs({ project }: { project: Project }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("preview");
  if (!project.demo) {
    return <Preview src={project.shot} host={project.host} alt={`Screenshot of ${project.name}`} />;
  }
  const demo = project.demo;
  return (
    <div>
      <div role="tablist" aria-label={`${project.name} views`} className="mb-3 flex gap-1 rounded-lg bg-[#0b0b0a] p-1 font-mono text-[13px] sm:w-fit">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`relative min-h-11 flex-1 rounded-md px-4 transition-colors sm:flex-none ${tab === t.id ? "text-ink" : "text-muted hover:text-paper"}`}
          >
            {tab === t.id && (
              <motion.span layoutId={`tab-${project.id}`} className="absolute inset-0 rounded-md bg-paper" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          role="tabpanel"
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {tab === "preview" ? (
            <Preview src={project.shot} host={project.host} alt={`Screenshot of ${project.name}`} />
          ) : (
            <Demo kind={demo} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Card({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.55"] });

  // Cards rise, straighten and sharpen as they scroll in. The right column lags a little.
  const lag = index % 2 === 1 ? 60 : 0;
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 120 + lag, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : index % 2 ? 2.5 : -2.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <motion.article
      ref={ref}
      style={{ y, rotate, scale, opacity }}
      className="group flex flex-col gap-5 rounded-[18px] border border-line bg-panel p-8 transition-[border-color,box-shadow] duration-500 hover:border-signal hover:shadow-[0_30px_80px_rgba(255,90,31,0.14)]"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-[44px] font-extrabold tracking-[-0.035em]">{project.name}</h3>
        <span className="font-mono text-dim transition-colors group-hover:text-signal">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="text-[17px] leading-relaxed text-[#c9c6ba]">{project.pitch}</p>
      <Tabs project={project} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-6 font-medium">
          <a href={project.live.href} target="_blank" rel="noreferrer" className="underline hover:text-signal">
            {project.live.label} ↗
          </a>
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noreferrer" className="underline hover:text-signal">
              GitHub ↗
            </a>
          ) : (
            <span className="text-dim">Private repo</span>
          )}
        </div>
        <span className="font-mono text-xs text-dim">{project.stack.join(" · ")}</span>
      </div>
    </motion.article>
  );
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1320px] px-8 pb-10 pt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(44px,6vw,88px)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          <WordReveal text="Seven products." className="block" />
          <WordReveal text="All live. Try them." className="block text-dim" />
        </h2>
        <Reveal delay={0.2}>
          <p className="max-w-[300px] font-mono text-[13px] text-muted">
            Every card links to the real thing. Four of them have a small demo you can play with right here.
          </p>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,560px),1fr))]">
        {PROJECTS.map((p, i) => (
          <Card key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
