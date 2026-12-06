# sallahtech.dev

Portfolio for Baboucarr Sallah. Next.js 16, Tailwind 4, React Three Fiber, Motion and Lenis.

## Run it

```bash
yarn
yarn dev
```

## Writing an article

Open the editor at **`/keystatic`** (`http://localhost:3000/keystatic` while running `yarn dev`).
Write the post, set a summary, untick **Draft**, and Save. Posts are stored as Markdown in
`content/articles/`, and images you add go to `public/articles/`.

- Drafts only show when you run the site locally.
- The latest three posts appear on the homepage, all of them at `/articles`, RSS at `/rss.xml`.
- You can still add or edit `.md` files by hand if you prefer.

### Writing from the live site (one-time setup)

Locally, Keystatic saves to your disk. To write at `sallahtech.dev/keystatic` and have it commit
to GitHub for you:

1. Push this project to GitHub as `SallahTech/sallahtech.dev` (or change `repo` in `keystatic.config.ts`).
2. Create `.env.local` with `NEXT_PUBLIC_KEYSTATIC_STORAGE=github`, run `yarn dev`, and open `/keystatic`.
   Keystatic walks you through creating a GitHub app and writes four values to `.env`:
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`,
   `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
3. Add those four to your Vercel project's environment variables and redeploy.
4. In the GitHub app's settings, add the callback URL
   `https://sallahtech.dev/api/keystatic/github/oauth/callback`.
5. To go back to saving on your disk locally, remove those values from your local `.env` files.

From then on: open `sallahtech.dev/keystatic`, sign in with GitHub, write, Save. Vercel deploys it in about a minute.

## Project screenshots

The Work cards show a screenshot of each live site. To take or refresh them:

```bash
npx playwright install chromium   # first time only
yarn shots
```

They are saved to `public/projects/`. Commit them.

## Where things live

- `src/lib/site.ts`: links, email, booking link, CV path, services and prices
- `src/lib/projects.ts`: the four projects, live links and repos
- `src/components/globe/Globe.tsx`: the Three.js globe (loaded only in the browser)
- `src/components/SmoothScroll.tsx`: Lenis smooth scrolling and the progress bar
- `src/components/demos/Demos.tsx`: the playable demos on each card

## Before launch

- [ ] Put your CV PDF in `public/` and check `SITE.cv`
- [ ] Set a real booking link in `SITE.booking`
- [ ] Add the RotaSnap and PingBot repos in `projects.ts` once they are public
- [ ] Set your real prices in `SERVICES`
- [ ] Wire the ticker to PingBot (`src/components/Ticker.tsx`)
- [ ] Deploy on Vercel and point sallahtech.dev at it

Everything respects `prefers-reduced-motion`: no smooth scroll, no scroll effects, and a still globe.
