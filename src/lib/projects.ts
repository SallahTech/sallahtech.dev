export type DemoKind = "rota" | "argus" | "apply" | "ping";

export type Project = {
  id: DemoKind;
  name: string;
  host: string;
  pitch: string;
  live: { label: string; href: string };
  repo: string | null;
  stack: string[];
  // Created by `yarn shots` (scripts/screenshots.mjs)
  shot: string;
};

export const PROJECTS: Project[] = [
  {
    id: "rota",
    shot: "/projects/rotasnap.png",
    name: "RotaSnap",
    host: "rotasnap.app",
    pitch:
      "Photo of a work rota in, shifts in your calendar out. A smudged cell gets flagged, never guessed.",
    live: { label: "Open the app", href: "https://rotasnap.app" },
    repo: "https://github.com/SallahTech/onShift",
    stack: ["Vision AI", "PWA", "Calendar sync"],
  },
  {
    id: "argus",
    shot: "/projects/argus.png",
    name: "Argus",
    host: "argus.sallahtech.dev",
    pitch:
      "Finds vulnerable dependencies, writes the patch and opens the pull request. Nothing merges until a person says yes.",
    live: { label: "Watch it scan", href: "https://argus.sallahtech.dev" },
    repo: "https://github.com/SallahTech/argus",
    stack: ["Claude", "GitHub API", "Postgres"],
  },
  {
    id: "apply",
    shot: "/projects/applykit.png",
    name: "ApplyKit",
    host: "tailormicv.com",
    pitch:
      "Rewrites a CV for each job using only what is already in it. I built it during my own job hunt.",
    live: { label: "Try the demo", href: "https://tailormicv.com" },
    repo: "https://github.com/SallahTech/job-tracker-cv",
    stack: ["Next.js", "OpenAI", "Supabase"],
  },
  {
    id: "ping",
    shot: "/projects/pingbot.png",
    name: "PingBot",
    host: "telegram",
    pitch:
      "Uptime alerts in Telegram. It watches everything on this page and feeds the ticker at the top.",
    live: { label: "Add to Telegram", href: "https://getpingbot.vercel.app" },
    repo: "https://github.com/SallahTech/pingBot",
    stack: ["Node", "Telegram Bot API", "Railway"],
  },
];
