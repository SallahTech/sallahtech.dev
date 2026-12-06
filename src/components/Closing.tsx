"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Cv() {
  return (
    <section id="cv" className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-10 px-8 py-24">
      <Reveal className="min-w-0 flex-[1_1_600px]">
        <p className="font-mono text-[13px] text-muted">Hiring?</p>
        <p className="mt-3.5 font-display text-[clamp(26px,3.2vw,42px)] font-medium leading-[1.18] tracking-[-0.02em]">
          Frontend Team Lead in fintech. 12 engineers across four countries. Cut a trading
          platform&apos;s load from 3 minutes to 5 seconds. Open to senior and lead roles.
        </p>
      </Reveal>
      <Reveal delay={0.15} className="flex flex-wrap gap-6 text-[17px] font-medium">
        <a href={SITE.cv} className="underline hover:text-signal">Download CV ↗</a>
        <a href={SITE.linkedin} className="underline hover:text-signal">LinkedIn ↗</a>
        <a href={SITE.github} className="underline hover:text-signal">GitHub ↗</a>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: SITE.timeZone }));
    fmt();
    const id = setInterval(fmt, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-3 px-8 py-6 font-mono text-xs text-muted">
        <span>
          {SITE.name} · Kyrenia {time}
        </span>
        <span>Globe in Three.js · no templates were harmed</span>
      </div>
    </footer>
  );
}
