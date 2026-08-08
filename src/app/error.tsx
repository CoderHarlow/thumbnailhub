"use client";

import { useEffect } from "react";
import { RippleButton } from "@/components/RippleButton";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="font-display text-2xl font-semibold">Something went sideways.</h2>
      <p className="max-w-sm text-sm text-slate-925/60 dark:text-slate-150/55">
        That wasn&apos;t supposed to happen. Try again — if it keeps failing, the video link
        itself may be the problem.
      </p>
      <RippleButton onClick={reset} className="h-11 px-5 text-sm">
        Try again
      </RippleButton>
    </div>
  );
}
