import { THUMBNAIL_QUALITIES } from "@/constants";
import type { ThumbnailQualityLabel } from "@/types";

interface QualityLadderProps {
  achieved: ThumbnailQualityLabel;
}

/**
 * Visualizes the order in which qualities were attempted against YouTube's
 * CDN, so the "why" behind the result is transparent rather than a black box.
 */
export function QualityLadder({ achieved }: QualityLadderProps) {
  const achievedIndex = THUMBNAIL_QUALITIES.findIndex((tier) => tier.label === achieved);

  return (
    <ol className="flex flex-wrap items-center gap-1.5" aria-label="Thumbnail quality fallback chain">
      {THUMBNAIL_QUALITIES.map((tier, index) => {
        const isAchieved = index === achievedIndex;
        const wasSkipped = index < achievedIndex;

        return (
          <li key={tier.file} className="flex items-center gap-1.5">
            <span
              className={[
                "rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors",
                isAchieved
                  ? "bg-coral-500 text-white shadow-glow-coral"
                  : wasSkipped
                    ? "bg-slate-925/[0.06] text-slate-925/30 line-through dark:bg-white/[0.06] dark:text-slate-150/25"
                    : "bg-slate-925/[0.06] text-slate-925/40 dark:bg-white/[0.06] dark:text-slate-150/35",
              ].join(" ")}
            >
              {tier.width}×{tier.height}
            </span>
            {index < THUMBNAIL_QUALITIES.length - 1 && (
              <span className="text-slate-925/15 dark:text-slate-150/15" aria-hidden>
                /
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
