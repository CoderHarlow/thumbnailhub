"use client";

import { useState, useEffect } from "react";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SupportModal({ isOpen, onClose }: SupportModalProps) {
  const [copied, setCopied] = useState(false);
  const upiId = "coderharlow@axl";

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-coral-500/10 text-coral-500">
            ❤️
          </div>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Support My Work
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            If you find this website helpful, feel free to support my work with a small donation. Every bit helps!
          </p>
        </div>

        {/* UPI Details Card */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Direct UPI Payment
          </span>
          <div className="mt-2 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
              {upiId}
            </span>
            <button
              onClick={handleCopy}
              className="rounded-lg bg-coral-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-coral-600"
            >
              {copied ? "Copied!" : "Copy ID"}
            </button>
          </div>
        </div>

        {/* Quick UPI App Deep Links for Mobile Users */}
        <div className="mt-4 flex gap-2">
          <a
            href={`upi://pay?pa=${upiId}&pn=CoderHarlow&cu=INR`}
            className="flex-1 rounded-xl bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            Pay via UPI App
          </a>
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full text-center text-xs text-slate-400 hover:underline"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}