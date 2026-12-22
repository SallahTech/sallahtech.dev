---
title: How this site is built
date: 2026-12-14
summary: >-
  A spinning globe, smooth scrolling, live demos and a writing editor, on a page
  that still loads fast. What I used, what broke, and what I'd tell myself
  before starting.
tags:
  - nextjs
  - threejs
  - performance
draft: false
---
This site has two jobs. Recruiters should see what I can build in under a minute. Clients should see that I can build their thing, what it costs, and how to book a call. Everything below came from those two jobs.

## The idea: show, don't list

Most portfolios are a grid of cards with a screenshot and three tech badges. I wanted each project to be something you could try. So the cards have two tabs: **Preview**, a screenshot of the live product, and **Try it**, a small working demo of the one thing that product does best. Not every project has a demo yet, but every one links to the real thing.

The design went through three versions. The first was a clean editorial layout. It looked fine and said nothing. The second leaned into a "control room" look: dark, monospace, status lights. Closer. The third kept that mood and added the globe, a live ticker and scroll motion. That one stuck, because it feels like the things I build: software that watches, reads and stays up.

## The stack

- **Next.js 16** with the App Router. Every page is static, so it's fast and cheap to host.
- **React Three Fiber** for the globe.
- **Motion** for the scroll animations, **Lenis** for smooth scrolling.
- **Tailwind CSS v4** for styling.
- **Keystatic** as the writing editor. Posts are Markdown files in the repo, so there's no database.
- **Vercel** for hosting, **Cloudflare** for the domain, **Vercel Analytics** for visitor counts.

## Keeping the globe cheap

The globe is the heaviest thing on the page, so it has strict rules:

1. **It loads last.** It's imported only in the browser, after the page is already usable.
1. **It stops when you can't see it.** Once it scrolls off screen, it stops rendering frames.
1. **It stays still for anyone who asks.** With reduced motion turned on, it renders once and stops.

```tsx
const Globe = dynamic(() => import("./globe/Globe"), { ssr: false });

<Canvas frameloop={visible && !still ? "always" : "demand"}>
```

That one `frameloop` line does most of the work. "demand" means React Three Fiber only draws a frame when something changes, so an off-screen globe costs almost nothing.

## Smooth scroll without the seasickness

Lenis makes scrolling feel smooth by easing the page towards where you scrolled. Too much easing and it feels like the page is lagging behind your hand. I settled on a `lerp` of 0.09, which is light enough that you notice the polish but not the delay.

Reduced motion turns it off completely, along with the scroll effects. A site that makes someone feel sick isn't a good first impression.

## Things that broke

**Headings that never appeared.** The word-by-word heading animation clipped each word inside its own box, and I watched each word for when it came into view. A clipped element never counts as visible, so the words never animated in. The fix was to watch the heading itself and let it tell the words when to animate.

**A build error that wasn't about my code.** Tailwind failed with `require() of ES Module`. The cause was an old Node version. The project now has a `.nvmrc` and an `engines` field saying Node 22, so it fails loudly instead of strangely.

**A deprecation warning from a minor update.** A newer three.js started warning about a module React Three Fiber still used. I pinned three.js to the last version without the warning until the two catch up.

**A black screen in the editor.** Keystatic's GitHub mode only runs on `127.0.0.1`, not `localhost`, and Next.js 16 blocks dev requests from an address it doesn't expect. The page loaded and then never started. One line in `next.config.ts` fixed it:

```ts
allowedDevOrigins: ["127.0.0.1"],
```

## Screenshots that stay current

The Preview tab shows real screenshots of each live product. Taking them by hand means they go stale, so a small Playwright script visits each site and saves a fresh one:

```bash
yarn shots
```

## Writing from anywhere

I wanted writing a post to be as easy as writing a note. Keystatic gives me an editor at `/keystatic`. Locally it saves to my disk. On the live site I sign in with GitHub, and every Save is a commit to the repo, which Vercel deploys in about a minute.

So posts stay plain Markdown files in git. No database, nothing to back up, and the site stays fully static.

## What I'd tell myself before starting

- **Decide who it's for first.** Two audiences, recruiters and clients, shaped every section.
- **Make the heavy thing optional.** If the globe failed to load, the page would still work.
- **Respect reduced motion from day one.** Adding it later means touching everything twice.

If you're building your own, I'm happy to answer questions. And if you need something built, you can [book a call](https://cal.com/sallahtech/intro).
