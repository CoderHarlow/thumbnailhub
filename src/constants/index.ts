/**
 * Central place for values that might need tweaking without touching logic.
 */

// Replace with your real Buy Me a Coffee (or similar) link before deploying.
export const BUY_ME_A_COFFEE_URL = "https://www.buymeacoffee.com/coderharlow";

export const GITHUB_URL = "https://github.com/coderharlow";

export const SITE_NAME = "ThumbnailHub";
export const SITE_DESCRIPTION =
  "Paste any YouTube video link and instantly preview and download high-quality thumbnails. Free, fast, no sign-up.";
export const SITE_URL = "https://thumbnailhub.vercel.app";

// Quality tiers in the order YouTube's CDN is checked, best first.
export const THUMBNAIL_QUALITIES = [
  { file: "maxresdefault.jpg", label: "Max Resolution", width: 1280, height: 720 },
  { file: "sddefault.jpg", label: "Standard Definition", width: 640, height: 480 },
  { file: "hqdefault.jpg", label: "High Quality", width: 480, height: 360 },
  { file: "mqdefault.jpg", label: "Medium Quality", width: 320, height: 180 },
  { file: "default.jpg", label: "Default", width: 120, height: 90 },
] as const;

export const EXAMPLE_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
