import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="glass-panel flex w-full animate-fade-up items-start gap-3 rounded-3xl border-coral-500/20 p-4 text-sm"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" aria-hidden />
      <p className="text-slate-925/75 dark:text-slate-150/75">{message}</p>
    </div>
  );
}
