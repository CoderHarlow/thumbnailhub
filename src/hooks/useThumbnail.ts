"use client";

import { useCallback, useRef, useState } from "react";
import { validateYoutubeInput } from "@/utils/validation";
import { resolveBestThumbnail } from "@/utils/thumbnailUrls";
import type { ProcessState, ThumbnailResult } from "@/types";

interface UseThumbnailReturn {
  state: ProcessState;
  result: ThumbnailResult | null;
  error: string | null;
  process: (input: string) => Promise<void>;
  reset: () => void;
}

export function useThumbnail(): UseThumbnailReturn {
  const [state, setState] = useState<ProcessState>("idle");
  const [result, setResult] = useState<ThumbnailResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Guards against a slow earlier request overwriting a faster later one.
  const requestId = useRef(0);

  const process = useCallback(async (input: string) => {
    const currentRequestId = ++requestId.current;

    const validation = validateYoutubeInput(input);

    if (!validation.valid || !validation.videoId) {
      setState("error");
      setError(validation.error ?? "Something about that link isn't right.");
      setResult(null);
      return;
    }

    setState("loading");
    setError(null);

    try {
      const thumbnail = await resolveBestThumbnail(validation.videoId);

      // A newer request has started since — discard this stale result.
      if (currentRequestId !== requestId.current) return;

      if (!thumbnail) {
        setState("error");
        setError("No thumbnail is available for that video. It may be private or deleted.");
        setResult(null);
        return;
      }

      setResult(thumbnail);
      setState("success");
    } catch {
      if (currentRequestId !== requestId.current) return;
      setState("error");
      setError("Something went wrong while fetching the thumbnail. Please try again.");
      setResult(null);
    }
  }, []);

  const reset = useCallback(() => {
    requestId.current += 1;
    setState("idle");
    setResult(null);
    setError(null);
  }, []);

  return { state, result, error, process, reset };
}
