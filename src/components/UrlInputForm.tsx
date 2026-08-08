"use client";

import { useState } from "react";

interface UrlInputFormProps {
  state: "idle" | "loading" | "success" | "error";
  onSubmit: (url: string) => void;
  buttonLabel?: string;
}

export function UrlInputForm({ state, onSubmit, buttonLabel = "Download Thumbnail" }: UrlInputFormProps) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onSubmit(url.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative flex w-full items-center rounded-full border border-slate-800 bg-slate-900/80 p-2 pl-6 backdrop-blur-md transition focus-within:border-slate-700">
        <svg
          className="h-5 w-5 shrink-0 text-slate-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a YouTube link..."
          className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="shrink-0 rounded-full bg-slate-800 px-6 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white disabled:opacity-50"
        >
          {state === "loading" ? "Processing..." : buttonLabel}
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">
        e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ
      </p>
    </form>
  );
}