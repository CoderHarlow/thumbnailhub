# ThumbnailHub

A fast, minimal YouTube thumbnail downloader. Paste any YouTube link, get the highest-quality thumbnail available, preview it, copy it, or download it — no sign-up, no backend, no database.

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Features

- Detects `youtube.com`, `youtu.be`, Shorts, `/embed/`, `/live/`, and `music.youtube.com` links
- Walks YouTube's thumbnail CDN in quality order (`maxresdefault` → `sddefault` → `hqdefault` → `mqdefault` → `default`) and shows the best one that actually exists
- Detects and skips YouTube's grey placeholder image so you never download a broken thumbnail
- One-click download with a clean filename (`youtube-thumbnail-{videoId}.jpg`)
- Copy image URL / copy video ID
- Light and dark mode, remembered across visits
- Frosted-glass UI with skeleton loading states, ripple buttons, and fade-in transitions
- Fully client-side — nothing you paste is ever sent to a server this project controls
- Accessible: keyboard-navigable, ARIA labels, visible focus rings, respects `prefers-reduced-motion`
- SEO: metadata, OpenGraph + Twitter card images generated on the fly, `robots.txt`, `sitemap.xml`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** `next/font/google` downloads font files at build/dev time, so your machine needs normal internet access to `fonts.googleapis.com` the first time you run this. If you're building in a network-restricted environment (a sandboxed CI runner, for example), that step will fail there but will work normally on your own machine or on Vercel.

## Project structure

```
src/
  app/
    layout.tsx          Root layout, fonts, metadata
    page.tsx             Homepage
    error.tsx             Global error boundary
    privacy/page.tsx      Privacy policy placeholder
    opengraph-image.tsx   Generated OG image
    twitter-image.tsx     Generated Twitter card image
    robots.ts             robots.txt
    sitemap.ts             sitemap.xml
    globals.css
  components/            Presentational + interactive React components
  hooks/                 useThumbnail, useTheme, useClipboard
  utils/                 extractVideoId, thumbnailUrls, validation, clipboard, download
  types/                 Shared TypeScript types
  constants/             Configurable constants (Buy Me a Coffee URL, site metadata, quality tiers)
```

## Configuration

Update these constants in `src/constants/index.ts` before deploying:

- `BUY_ME_A_COFFEE_URL` — your real support link
- `GITHUB_URL` — your GitHub profile or this repo
- `SITE_URL` — your production domain (used in metadata, sitemap, and robots.txt)

## Testing it manually

Try each of these in the input to confirm the validation and quality-fallback logic:

| Input | Expected result |
|---|---|
| `https://www.youtube.com/watch?v=dQw4w9WgXcQ` | Standard `watch` URL, should resolve to `maxresdefault` |
| `https://youtu.be/dQw4w9WgXcQ` | Short link form |
| `https://www.youtube.com/shorts/<id>` | Shorts URL |
| `https://music.youtube.com/watch?v=<id>` | YouTube Music link |
| `not a url` | Friendly "doesn't look like a valid YouTube link" error |
| (empty input) | Friendly "paste a YouTube link" error, submit button stays disabled |
| A deleted/private video ID | "No thumbnail is available for that video" error |

Also worth checking by hand:
- Toggle dark/light mode, reload the page — the choice should persist.
- Tab through the whole page with only the keyboard — every control should get a visible focus ring.
- Resize down to a phone width — the input, buttons, and preview card should all still be usable.

## Deployment

This project has zero required environment variables and no external services to configure.

```bash
vercel deploy
```

Or connect the repository to Vercel's dashboard for automatic deploys on push.

## License

MIT — do whatever you'd like with it.
