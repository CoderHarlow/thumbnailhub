"use client";

import { useState } from "react";

interface MediaDownloaderProps {
  videoUrl: string;
}

export function MediaDownloader({ videoUrl }: MediaDownloaderProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const formatOptions = [
    { id: "mp4", label: "MP4 Video", type: "Video" },
    { id: "mp3", label: "MP3 Audio", type: "Audio" },
  ];

  const handleDownload = (format: string) => {
    if (!videoUrl) return;
    setLoadingId(format);

    // Trigger direct stream download link from local API
    const downloadEndpoint = `/api/download?url=${encodeURIComponent(videoUrl)}&format=${format}`;
    
    const a = document.createElement("a");
    a.href = downloadEndpoint;
    a.setAttribute("download", "");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => setLoadingId(null), 3000);
  };

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white/50 p-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/50">
      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
        In-House Media Downloader
      </h3>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Directly process and download files on-site without third-party redirects.
      </p>

      {!videoUrl ? (
        <p className="mt-4 text-sm text-slate-500">
          Paste a YouTube link in the search bar above to generate download options.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {formatOptions.map((opt) => (
            <div
              key={opt.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {opt.label}
                </p>
                <span className="text-[10px] font-bold uppercase text-slate-400">
                  {opt.type} Direct
                </span>
              </div>
              <button
                onClick={() => handleDownload(opt.id)}
                disabled={loadingId === opt.id}
                className="rounded-lg bg-coral-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-coral-600 disabled:opacity-50"
              >
                {loadingId === opt.id ? "Downloading..." : "Download"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}