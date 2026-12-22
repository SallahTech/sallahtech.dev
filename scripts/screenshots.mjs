// Takes a fresh screenshot of every live project for the Work cards.
// Run with: yarn shots   (first time: npx playwright install chromium)
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const SHOTS = [
  { id: "rotasnap", url: "https://rotasnap.app" },
  { id: "argus", url: "https://argus.sallahtech.dev/?repo=argus" },
  { id: "applykit", url: "https://tailormicv.com" },
  { id: "pingbot", url: "https://getpingbot.vercel.app" },
  { id: "assetchaser", url: "https://assetchaser.sallahtech.dev" },
  { id: "chronoloom", url: "https://chronoloom.sallahtech.dev" },
  { id: "flightclaim", url: "https://flightclaim.sallahtech.dev/en" },
];

const OUT = new URL("../public/projects/", import.meta.url);
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1.5,
  colorScheme: "dark",
});

for (const { id, url } of SHOTS) {
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 });
    await page.waitForTimeout(2500); // let animations settle
    // A tall slice of the page, so the card can "scroll" it on hover.
    const height = await page.evaluate(() => Math.min(document.documentElement.scrollHeight, 2400));
    await page.screenshot({
      path: new URL(`${id}.png`, OUT).pathname,
      clip: { x: 0, y: 0, width: 1440, height: Math.max(height, 900) },
      fullPage: true,
    });
    console.log(`✓ ${id}`);
  } catch (err) {
    console.error(`✗ ${id}: ${err.message}`);
  }
}

await browser.close();
