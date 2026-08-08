/**
 * Extracts an 11-character YouTube video ID from any of the common
 * URL shapes YouTube produces. Returns null (never throws) when the
 * input doesn't contain a recognizable video ID.
 */

const VIDEO_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function extractVideoId(rawInput: string): string | null {
  if (!rawInput || typeof rawInput !== "string") return null;

  const input = rawInput.trim();
  if (input.length === 0) return null;

  // A bare 11-character ID pasted directly (no URL at all).
  if (VIDEO_ID_PATTERN.test(input)) {
    return input;
  }

  let url: URL;
  try {
    // Allow input without a protocol, e.g. "youtu.be/abc123"
    const withProtocol = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    url = new URL(withProtocol);
  } catch {
    return null;
  }

  const hostname = url.hostname.replace(/^www\./, "").toLowerCase();

  const allowedHosts = [
    "youtube.com",
    "m.youtube.com",
    "youtu.be",
    "music.youtube.com",
    "youtube-nocookie.com",
  ];

  if (!allowedHosts.includes(hostname)) return null;

  // youtu.be/<id>
  if (hostname === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id && VIDEO_ID_PATTERN.test(id) ? id : null;
  }

  // youtube.com/shorts/<id>  or  /embed/<id>  or  /live/<id>
  const pathSegments = url.pathname.split("/").filter(Boolean);
  if (
    pathSegments.length >= 2 &&
    ["shorts", "embed", "live"].includes(pathSegments[0] ?? "")
  ) {
    const id = pathSegments[1];
    return id && VIDEO_ID_PATTERN.test(id) ? id : null;
  }

  // youtube.com/watch?v=<id>  or  music.youtube.com/watch?v=<id>
  const vParam = url.searchParams.get("v");
  if (vParam && VIDEO_ID_PATTERN.test(vParam)) {
    return vParam;
  }

  return null;
}
