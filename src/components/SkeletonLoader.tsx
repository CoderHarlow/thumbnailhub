export function SkeletonLoader() {
  return (
    <div
      className="glass-panel w-full animate-fade-in rounded-4xl p-4 sm:p-6"
      role="status"
      aria-label="Loading thumbnail"
    >
      <div className="skeleton-shimmer aspect-video w-full rounded-3xl" />
      <div className="mt-5 flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <div className="skeleton-shimmer h-3 w-24 rounded-full" />
          <div className="skeleton-shimmer h-5 w-40 rounded-full" />
        </div>
        <div className="flex gap-2">
          <div className="skeleton-shimmer h-10 w-20 rounded-2xl" />
          <div className="skeleton-shimmer h-10 w-24 rounded-2xl" />
        </div>
      </div>
      <span className="sr-only">Fetching the best available thumbnail…</span>
    </div>
  );
}
