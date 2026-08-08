"use client";

import { useState, useEffect } from "react";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { UrlInputForm } from "@/components/UrlInputForm";
import { ThumbnailPreviewCard } from "@/components/ThumbnailPreviewCard";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { ErrorMessage } from "@/components/ErrorMessage";
import { useThumbnail } from "@/hooks/useThumbnail";
import { PerformanceTracker } from "@/components/PerformanceTracker";
import { TitleOptimizer } from "@/components/TitleOptimizer";
import { TagExtractor } from "@/components/TagExtractor";
import { MediaDownloader } from "@/components/MediaDownloader";
import { Navigation, TabType } from "@/components/Navigation";
import { SupportModal } from "@/components/SupportModal";

export default function HomePage() {
  const { state, result, error, process } = useThumbnail();
  const [currentUrl, setCurrentUrl] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("media");
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  // Open support modal on first land
  useEffect(() => {
    const hasSeenModal = localStorage.getItem("hasSeenSupportModal");
    if (!hasSeenModal) {
      setIsSupportOpen(true);
      localStorage.setItem("hasSeenSupportModal", "true");
    }
  }, []);

  const handleSubmit = (url: string) => {
    setCurrentUrl(url);
    process(url);
  };

  const getButtonLabel = () => {
    switch (activeTab) {
      case "media":
        return "Fetch Media";
      case "downloader":
        return "Download Thumbnail";
      case "tags":
        return "Extract Tags";
      case "optimizer":
        return "Optimize Title";
      case "inspector":
        return "Inspect Stats";
      default:
        return "Fetch Media";
    }
  };

  return (
    <>
      <AmbientBackground />

      <header className="w-full px-6 pt-6">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </header>

      {/* Persistent Floating Support Button */}
      <button
        onClick={() => setIsSupportOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-coral-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-coral-600"
      >
        ❤️ Support
      </button>

      {/* Support Pop-up Modal */}
      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center px-6 pb-16 pt-8 sm:pt-12">
        <div className="flex flex-col items-center text-center">
          <h1 className="animate-fade-up font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            YouTube Suite
            <br />
            <span className="text-coral-500">
              {activeTab === "media" && "MP3/MP4 Downloader"}
              {activeTab === "downloader" && "Thumbnail Downloader"}
              {activeTab === "tags" && "Tag Extractor"}
              {activeTab === "optimizer" && "Title Optimizer"}
              {activeTab === "inspector" && "A/B Inspector"}
            </span>
          </h1>
          <p
            className="mt-4 max-w-md animate-fade-up text-balance text-base text-slate-925/60 dark:text-slate-150/55 sm:text-lg"
            style={{ animationDelay: "80ms" }}
          >
            {activeTab === "media" && "Convert and download YouTube videos in MP3 or MP4 format."}
            {activeTab === "downloader" && "Download high-resolution YouTube thumbnails."}
            {activeTab === "tags" && "Extract hidden video tags and keywords instantly."}
            {activeTab === "optimizer" && "Generate high-CTR title hooks and mobile previews."}
            {activeTab === "inspector" && "Track live view performance and baseline snapshots."}
          </p>
        </div>

        <div className="mt-10 w-full animate-fade-up" style={{ animationDelay: "160ms" }}>
          <UrlInputForm
            state={state}
            onSubmit={handleSubmit}
            buttonLabel={getButtonLabel()}
          />
        </div>

        <div className="mt-8 w-full">
          {state === "loading" && <SkeletonLoader />}
          {state === "error" && error && <ErrorMessage message={error} />}

          {activeTab === "media" && (
            <MediaDownloader videoUrl={currentUrl} />
          )}

          {activeTab === "downloader" && state === "success" && result && (
            <ThumbnailPreviewCard result={result} />
          )}

          {activeTab === "tags" && (
            <TagExtractor videoUrl={currentUrl} />
          )}

          {activeTab === "optimizer" && (
            <TitleOptimizer
              currentTitle=""
              thumbnailUrl={result?.url || ""}
            />
          )}

          {activeTab === "inspector" && (
            <PerformanceTracker videoUrl={currentUrl} />
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
