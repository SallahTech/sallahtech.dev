"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { DemoKind } from "@/lib/projects";

const pop = {
  initial: { opacity: 0, y: 14, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] as const },
};

const btnLight =
  "rounded-md bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-white active:scale-95";
const btnDark =
  "rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-black active:scale-95";

function RotaDemo() {
  const rows = [
    { day: "Mon 8", time: "07:00 to 19:00", note: "Day", flag: false },
    { day: "Wed 10", time: "19:00 to 07:00", note: "Night", flag: false },
    { day: "Thu 11", time: "19:00 to 07:00", note: "Night", flag: false },
    { day: "Sat 13", time: "0?:00", note: "Check this", flag: true },
  ];
  const [n, setN] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);

  const run = () => {
    if (n >= rows.length) return setN(0);
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setN((v) => {
        if (v + 1 >= rows.length) clearInterval(timer.current);
        return Math.min(v + 1, rows.length);
      });
    }, 380);
  };
  const label = n === 0 ? "Read rota" : n < rows.length ? "Reading…" : "Add to calendar";

  return (
    <div className="rounded-xl bg-paper p-5 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[#55534c]">ward4_rota_dec.jpg</span>
        <button onClick={run} className="rounded-md bg-signal px-4 py-2.5 text-sm font-semibold text-ink transition active:scale-95">
          {label}
        </button>
      </div>
      <div className="mt-4 flex min-h-[176px] flex-col gap-1.5" aria-live="polite">
        <AnimatePresence>
          {rows.slice(0, n).map((r) => (
            <motion.div
              key={r.day}
              {...pop}
              className={`flex justify-between gap-3 rounded-md px-3 py-2.5 text-sm ${r.flag ? "bg-[#ffe0d2]" : "bg-white"}`}
            >
              <span>{r.day}</span>
              <span className="font-mono">{r.time}</span>
              <span className="font-semibold">{r.note}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ArgusDemo() {
  const steps = ["found a vulnerable dependency", "patched, tests passing", "pull request opened", "waiting for your approval"];
  const [n, setN] = useState(0);
  const label = n === 0 ? "Run scan" : n < steps.length ? "Next" : "Start over";
  return (
    <div className="min-h-[214px] rounded-xl border border-line bg-[#050504] p-5 font-mono text-[13px]">
      <div className="text-[#ff8a5c]">$ argus scan SallahTech/argus</div>
      {steps.map((s, i) => (
        <motion.div
          key={s}
          animate={{ color: i < n ? "#e9e6dc" : "#5e5b51", x: i < n ? 0 : -4 }}
          transition={{ duration: 0.35 }}
          className="py-2"
        >
          {i < n ? "✓" : "·"} {s}
        </motion.div>
      ))}
      <div className="flex items-center gap-3 pt-1.5">
        <button onClick={() => setN(n >= steps.length ? 0 : n + 1)} className={`${btnLight} font-sans`}>
          {label}
        </button>
        <span className="caret text-signal">▍</span>
      </div>
    </div>
  );
}

function ApplyDemo() {
  const [tailored, setTailored] = useState(false);
  const match = tailored ? 71 : 48;
  return (
    <div className="rounded-xl bg-paper p-5 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[#55534c]">Payments Engineer · match {match}%</span>
        <button onClick={() => setTailored(!tailored)} className={btnDark}>
          {tailored ? "Original" : "Tailor it"}
        </button>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#dedad0]">
        <motion.div className="h-full bg-signal" animate={{ width: `${match}%` }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={String(tailored)} {...pop} className="mt-4 min-h-[100px] text-base leading-relaxed">
          {tailored
            ? "Led a team of 12 shipping payment flows across 20+ provider integrations, cutting release risk with feature toggles."
            : "Worked on the frontend for several products and helped with integrations."}
        </motion.p>
      </AnimatePresence>
      <p className="mt-1.5 font-mono text-xs text-[#55534c]">{tailored ? "reworded · nothing invented" : "original"}</p>
    </div>
  );
}

function PingDemo() {
  const msgs = [
    { title: "api.example.com is down", body: "502 Bad Gateway · 14:02" },
    { title: "api.example.com is back up", body: "Down for 4 minutes · 14:06" },
  ];
  const [n, setN] = useState(0);
  const label = n === 0 ? "Break the API" : n === 1 ? "Fix it" : "Reset";
  return (
    <div className="flex min-h-[214px] flex-col gap-2 rounded-xl bg-[#1d2a22] p-5" aria-live="polite">
      <AnimatePresence>
        {msgs.slice(0, n).map((m) => (
          <motion.div key={m.title} {...pop} className="max-w-[88%] self-start rounded-[4px_14px_14px_14px] bg-paper px-3.5 py-3 text-sm leading-snug text-ink">
            <strong className="font-semibold">{m.title}</strong>
            <br />
            <span className="text-[#55534c]">{m.body}</span>
          </motion.div>
        ))}
      </AnimatePresence>
      <button onClick={() => setN(n >= 2 ? 0 : n + 1)} className={`${btnLight} mt-auto self-start`}>
        {label}
      </button>
    </div>
  );
}

export function Demo({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "rota":
      return <RotaDemo />;
    case "argus":
      return <ArgusDemo />;
    case "apply":
      return <ApplyDemo />;
    case "ping":
      return <PingDemo />;
  }
}
