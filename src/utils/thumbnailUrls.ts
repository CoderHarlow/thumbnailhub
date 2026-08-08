import { THUMBNAIL_QUALITIES } from "@/constants";
import type { ThumbnailResult } from "@/types";

function buildUrl(videoId: string, file: string): string {
  return `https://i.ytimg.com/vi/${videoId}/${file}`;
}

/**
 * YouTube always serves *some* image for these filenames, even for videos
 * that don't have a true maxres/sd thumbnail — in that case it returns a
 * small grey placeholder (120x90 for hqdefault and below). We detect that
 * placeholder by its known fixed dimensions instead of relying on HTTP
 * status codes, since the request always succeeds with 200.
 */
function probeImage(url: string): Promise<{ ok: boolean; width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve({ ok: true, width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => resolve({ ok: false, width: 0, height: 0 });
    img.src = url;
  });
}

const PLACEHOLDER_DIMENSIONS = new Set(["120x90"]);

export async function resolveBestThumbnail(videoId: string): Promise<ThumbnailResult | null> {
  for (const tier of THUMBNAIL_QUALITIES) {
    const url = buildUrl(videoId, tier.file);
    // eslint-disable-next-line no-await-in-loop
    const result = await probeImage(url);

    if (!result.ok) continue;

    const dimensionKey = `${result.width}x${result.height}`;
    const isKnownPlaceholder =
      PLACEHOLDER_DIMENSIONS.has(dimensionKey) && tier.file !== "default.jpg";

    if (isKnownPlaceholder) continue;

    return {
      videoId,
      url,
      quality: tier.label,
      width: result.width || tier.width,
      height: result.height || tier.height,
    };
  }

  return null;
}
