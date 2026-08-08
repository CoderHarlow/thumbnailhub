"use client";

import { useState, useEffect } from "react";
import { fetchYouTubeData, YouTubeVideoData } from "@/utils/youtube";

interface Snapshot extends YouTubeVideoData {
  savedAt: string;
}

export function PerformanceTracker({ videoUrl }: { videoUrl: string }) {
  const [data, setData] = useState<YouTubeVideoData | null>(null);
  const [loading, setLoading] = useState(false);
  const [snapshotA, setSnapshotA] = useState<Snapshot | null>(null);
  const [snapshotB, setSnapshotB] = useState<Snapshot | null>(null);

  // Load saved snapshots from localStorage when the URL changes
  useEffect(() => {
    if (!videoUrl) return;
    const storedA = localStorage.getItem(`thumb_a_${videoUrl}`);
    const storedB = localStorage.getItem(`thumb_b_${videoUrl}`);

    if (storedA) setSnapshotA(JSON.parse(storedA));
    else setSnapshotA(null);

    if (storedB) setSnapshotB(JSON.parse(storedB));
    else setSnapshotB(null);

    setData(null);
  }, [videoUrl]);

  const handleFetchStats = async () => {
    setLoading(true);
    const result = await fetchYouTubeData(videoUrl);
    setData(result);
    setLoading(false);
  };

  const handleSaveVersionA = () => {
    if (!data) return;
    const newSnapshot: Snapshot = {
      ...data,
      savedAt: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
    };
    setSnapshotA(newSnapshot);
    localStorage.setItem(`thumb_a_${videoUrl}`, JSON.stringify(newSnapshot));
  };

  const handleSaveVersionB = () => {
    if (!data) return;
    const newSnapshot: Snapshot = {
      ...data,
      savedAt: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
    };
    setSnapshotB(newSnapshot);
    localStorage.setItem(`thumb_b_${videoUrl}`, JSON.stringify(newSnapshot));
  };

  const handleClearHistory = () => {
    localStorage.removeItem(`thumb_a_${videoUrl}`);
    localStorage.removeItem(`thumb_b_${videoUrl}`);
    setSnapshotA(null);
    setSnapshotB(null);
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white/50 p-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/50">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Performance & A/B Inspector
        </h3>
        <button
          onClick={handleFetchStats}
          disabled={loading}
          className="rounded-lg bg-coral-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-coral-600 disabled:opacity-50"
        >
          {loading ? "Fetching..." : "Fetch Live Stats"}
        </button>
      </div>

      {data && (
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-slate-100 p-4 dark:bg-slate-800/60">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Current Live View Count</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                {data.viewCount.toLocaleString()} views
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSaveVersionA}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Log Version A
              </button>
              {snapshotA && (
                <button
                  onClick={handleSaveVersionB}
                  className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
                >
                  Log Version B
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Side-by-side A/B Comparison Cards */}
      {(snapshotA || snapshotB) && (
        <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Saved History
            </p>
            <button
              onClick={handleClearHistory}
              className="text-xs text-red-500 hover:underline"
            >
              Clear Saved Logs
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Version A Display */}
            {snapshotA && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                  Version A
                </span>
                <p className="mt-2 text-xs text-slate-500">Saved: {snapshotA.savedAt}</p>
                <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {snapshotA.viewCount.toLocaleString()} views
                </p>
              </div>
            )}

            {/* Version B Display */}
            {snapshotB && snapshotA && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-50/30 p-4 shadow-sm dark:bg-emerald-950/20">
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                  Version B
                </span>
                <p className="mt-2 text-xs text-slate-500">Saved: {snapshotB.savedAt}</p>
                <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {snapshotB.viewCount.toLocaleString()} views
                </p>

                {/* View Difference Calculation */}
                <div className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Difference: +{(snapshotB.viewCount - snapshotA.viewCount).toLocaleString()} views
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}