import { Coffee, Github } from "lucide-react";
import { BUY_ME_A_COFFEE_URL, GITHUB_URL } from "@/constants";

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center gap-5 px-6 py-10 text-center sm:py-14">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={BUY_ME_A_COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-925 transition-transform hover:scale-105 hover:text-coral-600 dark:text-slate-150 dark:hover:text-coral-400"
        >
          <Coffee className="h-4 w-4" aria-hidden />
          Support the Developer ☕
        </a>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-925 transition-transform hover:scale-105 dark:text-slate-150"
        >
          <Github className="h-4 w-4" aria-hidden />
          GitHub
        </a>
      </div>

      <div className="flex flex-col items-center gap-1.5 text-xs text-slate-925/45 dark:text-slate-150/40">
        <p>
          Made with <span className="text-coral-500">❤</span> by CoderHarlow
        </p>
        <a href="/privacy" className="underline decoration-dotted underline-offset-2 hover:text-coral-600 dark:hover:text-coral-400">
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}
