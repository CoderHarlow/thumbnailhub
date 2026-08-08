"use client";

import { useState } from "react";
import { Check, Copy, Download, Hash } from "lucide-react";
import { RippleButton } from "./RippleButton";
import { QualityLadder } from "./QualityLadder";
import { useClipboard } from "@/hooks/useClipboard";
import { downloadThumbnail } from "@/utils/download";
import type { ThumbnailResult } from "@/types";

interface ThumbnailPreviewCardProps {
  result: ThumbnailResult;
}

export function ThumbnailPreviewCard({ result }: ThumbnailPreviewCardProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const urlClipboard = useClipboard();
  const idClipboard = useClipboard();

  const handleDownload = async () => {
    setIsDownloading(true);
    await downloadThumbnail(result.url, result.videoId);
    setIsDownloading(false);
  };

  return (
    <div className="glass-panel w-full animate-fade-up rounded-4xl p-4 sm:p-6">
      <div className="overflow-hidden rounded-3xl bg-slate-925/[0.03] dark:bg-white/[0.03]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={result.url}
          alt={`Thumbnail for YouTube video ${result.videoId}`}
          width={result.width}
          height={result.height}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
        />
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-925/50 dark:text-slate-150/45">
            <Hash className="h-3.5 w-3.5" aria-hidden />
            {result.videoId}
          </div>
          <QualityLadder achieved={result.quality} />
        </div>

        <div className="flex flex-wrap gap-2 sm:flex-nowrap">
          <RippleButton
            type="button"
            variant="secondary"
            onClick={() => urlClipboard.copy(result.url)}
            className="h-10 px-3.5 text-xs"
            aria-label="Copy image URL"
          >
            {urlClipboard.copied ? (
              <Check className="h-3.5 w-3.5 text-teal-500" aria-hidden />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden />
            )}
            {urlClipboard.copied ? "Copied" : "Copy URL"}
          </RippleButton>

          <RippleButton
            type="button"
            variant="secondary"
            onClick={() => idClipboard.copy(result.videoId)}
            className="h-10 px-3.5 text-xs"
            aria-label="Copy video ID"
          >
            {idClipboard.copied ? (
              <Check className="h-3.5 w-3.5 text-teal-500" aria-hidden />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden />
            )}
            {idClipboard.copied ? "Copied" : "Copy ID"}
          </RippleButton>

          <RippleButton
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="h-10 px-4 text-xs"
          >
            <Download className="h-3.5 w-3.5" aria-hidden />
            {isDownloading ? "Downloading…" : "Download"}
          </RippleButton>
        </div>
      </div>
    </div>
  );
}
