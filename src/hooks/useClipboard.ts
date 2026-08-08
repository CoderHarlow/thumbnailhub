"use client";

import { useCallback, useRef, useState } from "react";
import { copyToClipboard } from "@/utils/clipboard";

export function useClipboard(resetAfterMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(
    async (text: string) => {
      const succeeded = await copyToClipboard(text);
      if (succeeded) {
        setCopied(true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setCopied(false), resetAfterMs);
      }
      return succeeded;
    },
    [resetAfterMs]
  );

  return { copied, copy };
}
