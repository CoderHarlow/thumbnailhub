import { ThemeToggle } from "./ThemeToggle";
import { SITE_NAME } from "@/constants";

export function Header() {
  return (
    <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-coral-500/90 shadow-glow-coral">
          <div className="h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
        </div>
        <span className="font-display text-lg font-semibold tracking-tight">
          {SITE_NAME}
        </span>
      </div>
      <ThemeToggle />
    </header>
  );
}
