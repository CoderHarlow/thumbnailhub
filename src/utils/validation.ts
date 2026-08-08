import { extractVideoId } from "./extractVideoId";

export interface ValidationResult {
  valid: boolean;
  videoId?: string;
  error?: string;
}

export function validateYoutubeInput(rawInput: string): ValidationResult {
  const trimmed = (rawInput ?? "").trim();

  if (trimmed.length === 0) {
    return { valid: false, error: "Paste a YouTube link to get started." };
  }

  const videoId = extractVideoId(trimmed);

  if (!videoId) {
    return {
      valid: false,
      error: "That doesn't look like a valid YouTube link. Double-check the URL and try again.",
    };
  }

  return { valid: true, videoId };
}
