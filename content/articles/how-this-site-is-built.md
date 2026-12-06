---
title: "How this site is built"
date: 2026-12-07
summary: "A spinning globe, smooth scrolling and four working demos, without making the page slow. Here is what I used and why."
tags: [nextjs, threejs, performance]
draft: true
---

This is a starter post. Edit it, or delete it and write your own. While `draft: true` is set, it only shows up when you run the site locally.

## The stack

- **Next.js 16** with the App Router. Every page is static, so it is fast and cheap to host.
- **React Three Fiber** for the globe. It only loads in the browser, after the page is already usable.
- **Motion** for the scroll animations, and **Lenis** for smooth scrolling.
- **Keystatic** as the editor. Posts are saved as Markdown files in the repo, so there is no database.

## Keeping it fast

The globe is the heaviest thing on the page, so it:

1. loads after everything else,
2. stops rendering when it scrolls off screen,
3. stays still for anyone who has reduced motion turned on.

```tsx
const Globe = dynamic(() => import("./globe/Globe"), { ssr: false });
```

## Writing a new post

Open `/keystatic`, write, untick Draft and hit Save. Behind the scenes it is still one Markdown file per post, committed to the repo, so the site stays static and fast.
