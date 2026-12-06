"use client";

import { useEffect, useState } from "react";

// TODO: replace with real data from PingBot (e.g. a small /api/status route).
const SERVICES = [
  { name: "rotasnap.app", offset: 7 },
  { name: "argus.sallahtech.dev", offset: 23 },
  { name: "tailormicv.com", offset: 41 },
  { name: "pingbot", offset: 52 },
];

export function Ticker() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [...SERVICES, ...SERVICES, ...SERVICES, ...SERVICES];

  return (
    <div className="overflow-hidden border-y border-line bg-[#0e0e0c]" aria-label="Product status">
      <div className="ticker flex w-max font-mono text-sm text-muted">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-2.5 whitespace-nowrap px-7 py-4" aria-hidden={i >= SERVICES.length}>
            <span className="size-[7px] rounded-full bg-up" />
            {s.name}
            <span className="text-dim">up · {(tick + s.offset) % 60}s ago</span>
          </span>
        ))}
      </div>
    </div>
  );
}
