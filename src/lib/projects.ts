export type DemoKind = "rota" | "argus" | "apply" | "ping";

export type Project = {
  id: string;
  // A small playable demo for the "Try it" tab. Cards without one show the screenshot only.
  demo?: DemoKind;
  name: string;
  host: string;
  pitch: string;
  live: { label: string; href: string };
  // null = private repo
  repo: string | null;
  stack: string[];
  // Created by `yarn shots` (scripts/screenshots.mjs)
  shot: string;
};

export const PROJECTS: Project[] = [
  {
    id: "asset",
    shot: "/projects/assetchaser.png",
    name: "AssetChaser",
    host: "assetchaser.sallahtech.dev",
    pitch:
      "One link for clients to send files, answers and sign-offs. It chases them for you, and stops once everything is in.",
    live: { label: "Try the demo", href: "https://assetchaser.sallahtech.dev" },
    repo: null,
    stack: ["Client portal", "Reminders", "Signed file links"],
  },
  {
    id: "rota",
    demo: "rota",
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
    demo: "argus",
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
    id: "chrono",
    shot: "/projects/chronoloom.png",
    name: "ChronoLoom",
    host: "chronoloom.sallahtech.dev",
    pitch:
      "Test a founder decision before you spend your runway on it. Each path runs 2,000 times and shows when the money runs out.",
    live: { label: "Open the sandbox", href: "https://chronoloom.sallahtech.dev" },
    repo: null,
    stack: ["Monte Carlo", "Scenario modelling", "Share links"],
  },
  {
    id: "flight",
    shot: "/projects/flightclaim.png",
    name: "FlightClaim",
    host: "flightclaim.sallahtech.dev",
    pitch:
      "Delayed or cancelled? Enter the flight and see what you're owed under EU, UK or Turkish rules, with a link to every rule.",
    live: { label: "Check a flight", href: "https://flightclaim.sallahtech.dev/en" },
    repo: null,
    stack: ["Next.js", "Postgres", "PDF letters"],
  },
  {
    id: "apply",
    demo: "apply",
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
    demo: "ping",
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
