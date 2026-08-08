"use client";

import { useState } from "react";

interface TagExtractorProps {
  videoUrl: string;
}

export function TagExtractor({ videoUrl }: TagExtractorProps) {
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const extractVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match?.[2] && match[2].length === 11 ? match[2] : null;
  };

  const handleFetchTags = async () => {
    setError("");
    setCopied(false);
    const videoId = extractVideoId(videoUrl);

    if (!videoId) {
      setError("Please paste a valid YouTube video URL first.");
      return;
    }

    setLoading(true);
    const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=${apiKey}`
      );
      const data = await response.json();

      if (data.items && data.items.length > 0) {
        const fetchedTags = data.items[0].snippet.tags || [];
        setTags(fetchedTags);
        if (fetchedTags.length === 0) {
          setError("No hidden tags found for this video.");
        }
      } else {
        setError("Could not retrieve video tags.");
      }
    } catch {
      setError("Failed to fetch tags. Check your connection or API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyTags = () => {
    if (tags.length === 0) return;
    navigator.clipboard.writeText(tags.join(", "));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white/50 p-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/50">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Tag & Keyword Extractor
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Extract hidden SEO tags and keywords from any YouTube video.
          </p>
        </div>
        <button
          onClick={handleFetchTags}
          disabled={loading}
          className="rounded-full bg-coral-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-coral-600 disabled:opacity-50"
        >
          {loading ? "Extracting..." : "Extract Tags"}
        </button>
      </div>

      {error && (
        <p className="mt-4 text-sm font-medium text-red-500 dark:text-red-400">
          {error}
        </p>
      )}

      {tags.length > 0 && (
        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Found {tags.length} Tags
            </span>
            <button
              onClick={handleCopyTags}
              className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {copied ? "Copied All!" : "Copy All Tags"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}