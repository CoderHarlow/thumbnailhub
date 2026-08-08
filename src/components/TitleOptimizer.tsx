"use client";

import { useState } from "react";

export function TitleOptimizer({
  currentTitle = "",
  thumbnailUrl = "",
}: {
  currentTitle?: string;
  thumbnailUrl?: string;
}) {
  const [userTitle, setUserTitle] = useState(currentTitle);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const cleanTitle = userTitle.trim();

  // Dynamic hook generator templates
  const variants = [
    { label: "Original", text: cleanTitle || "Your Video Title Here" },
    { label: "Curiosity Hook", text: `I Tried ${cleanTitle || "This"} For 30 Days (Here's What Happened)` },
    { label: "Urgency / FOMO", text: `Stop Doing This Before It's Too Late: ${cleanTitle || "This"}` },
    { label: "Listicle / Value", text: `5 Critical Mistakes to Avoid in ${cleanTitle || "This"}` },
    { label: "Negative Hook", text: `Why Most People Fail at ${cleanTitle || "This"}` },
  ];

  // Safely fallback to cleanTitle or default string if variants[0] is undefined
  const [selectedTitle, setSelectedTitle] = useState(variants[0]?.text ?? "Your Video Title Here");

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white/50 p-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/50">
      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
        Creator Optimization Suite
      </h3>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Enter your draft video title to generate high-CTR hooks and preview mobile placement.
      </p>

      {/* Title Input Field */}
      <div className="mt-4">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Video Title / Topic
        </label>
        <input
          type="text"
          value={userTitle}
          onChange={(e) => {
            setUserTitle(e.target.value);
            setSelectedTitle(e.target.value);
          }}
          placeholder="e.g. Master Next.js in 10 Minutes"
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-coral-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        />
      </div>

      {/* Title Variants */}
      <div className="mt-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Generated High-CTR Hooks
        </p>
        <div className="grid gap-2">
          {variants.map((v, i) => (
            <div
              key={i}
              onClick={() => setSelectedTitle(v.text)}
              className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 transition ${
                selectedTitle === v.text
                  ? "border-coral-500 bg-coral-50/20 dark:border-coral-500 dark:bg-coral-950/20"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div>
                <span className="mr-2 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {v.label}
                </span>
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {v.text}
                </span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy(v.text, i);
                }}
                className="ml-2 text-xs font-semibold text-coral-500 hover:underline"
              >
                {copiedIndex === i ? "Copied!" : "Copy"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* YouTube Mobile Feed Simulator */}
      <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Live Mobile Feed Preview
        </p>
        <div className="mx-auto max-w-sm rounded-2xl border border-slate-300 bg-black p-3 shadow-xl dark:border-slate-800">
          {thumbnailUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={thumbnailUrl}
              alt="Thumbnail preview"
              className="aspect-video w-full rounded-lg object-cover"
            />
          ) : (
            <div className="aspect-video w-full rounded-lg bg-slate-800" />
          )}
          <div className="mt-3 flex gap-3">
            <div className="h-9 w-9 shrink-0 rounded-full bg-slate-700" />
            <div className="flex-1">
              <p className="line-clamp-2 text-sm font-semibold text-white">
                {selectedTitle || "Your Video Title Here"}
              </p>
              <p className="mt-1 text-xs text-slate-400">Your Channel • 12K views • 2 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}