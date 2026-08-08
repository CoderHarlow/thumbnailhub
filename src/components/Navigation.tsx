"use client";

import { useState } from "react";

export type TabType = "media" | "downloader" | "tags" | "optimizer" | "inspector";

interface NavigationProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const EMAIL = "dexharlow@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EMAIL).catch(() => {});
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <nav className="mx-auto flex w-fit items-center gap-2 rounded-full bg-[#17181a] p-2 shadow-[0_20px_40px_rgba(0,0,0,0.18)] max-sm:flex-wrap max-sm:justify-center">
      {/* Spinning Coin Youtube Logo */}
      <div
        onClick={() => setActiveTab("media")}
        className="group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white transition hover:opacity-90"
        title="Home / MP3 MP4 Downloader"
        style={{ perspective: "300px" }}
      >
        <svg
          className="h-5 w-5 shrink-0 text-[#17181a] transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(360deg)]"
          style={{ width: "20px", height: "20px", transformStyle: "preserve-3d" }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M21.58 7.19a2.88 2.88 0 0 0-2.03-2.04C17.75 4.6 12 4.6 12 4.6s-5.75 0-7.55.55a2.88 2.88 0 0 0-2.03 2.04A30.2 30.2 0 0 0 2 12c0 1.63.14 3.25.42 4.81a2.88 2.88 0 0 0 2.03 2.04c1.8.55 7.55.55 7.55.55s5.75 0 7.55-.55a2.88 2.88 0 0 0 2.03-2.04c.28-1.56.42-3.18.42-4.81s-.14-3.25-.42-4.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
        </svg>
      </div>

      {/* Nav Tabs with 3D Text Flip on Hover */}
      <div className="flex items-center gap-1 max-sm:gap-0.5">
        {[
          { id: "media", label: "MP3/MP4" },
          { id: "downloader", label: "Thumbnail" },
          { id: "tags", label: "Tag Extractor" },
          { id: "optimizer", label: "Title Optimizer" },
          { id: "inspector", label: "A/B Inspector" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`group relative inline-block whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition max-sm:px-2.5 max-sm:py-2 max-sm:text-xs ${
              activeTab === tab.id
                ? "bg-white/15 text-white"
                : "text-[#f2f2f2] hover:bg-white/10"
            }`}
            style={{ perspective: "200px" }}
          >
            <span
              className="inline-block transition-transform duration-500 ease-in-out group-hover:[transform:rotateX(360deg)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Interactive Email Pill */}
      <button
        onClick={handleCopyEmail}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="ml-1 flex min-w-[190px] items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#17181a] transition active:scale-95 max-sm:min-w-0 max-sm:px-3.5 max-sm:py-2 max-sm:text-xs"
      >
        {copied && (
          <svg
            className="h-4 w-4 shrink-0 text-green-600"
            style={{ width: "16px", height: "16px" }}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        <span>{copied ? "Copied" : hovered ? "Copy this email" : EMAIL}</span>
      </button>
    </nav>
  );
}