export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute left-1/2 top-[-10%] h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-coral-500/[0.14] blur-[120px] dark:bg-coral-500/[0.12]" />
      <div className="absolute right-[-10%] top-[30%] h-[360px] w-[360px] rounded-full bg-teal-500/[0.10] blur-[110px]" />
      <div
        className="absolute left-[8%] top-[55%] h-0 w-0 opacity-[0.05] blur-[60px] dark:opacity-[0.08]"
        style={{
          borderTop: "70px solid transparent",
          borderBottom: "70px solid transparent",
          borderLeft: "110px solid #FF4D5E",
        }}
      />
    </div>
  );
}
