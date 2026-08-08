"use client";

import { ButtonHTMLAttributes, MouseEvent, ReactNode, useState } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

let rippleId = 0;

export function RippleButton({
  children,
  variant = "primary",
  className = "",
  onClick,
  disabled,
  ...rest
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      const rect = event.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const newRipple: Ripple = {
        id: rippleId++,
        x: event.clientX - rect.left - size / 2,
        y: event.clientY - rect.top - size / 2,
        size,
      };
      setRipples((prev) => [...prev, newRipple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    }
    onClick?.(event);
  };

  const variantClasses = {
    primary:
      "bg-coral-500 text-white shadow-glow-coral hover:bg-coral-600 active:bg-coral-700 disabled:bg-slate-150 disabled:text-slate-925/30 dark:disabled:bg-slate-850 dark:disabled:text-slate-150/25",
    secondary:
      "glass-pill text-slate-925 dark:text-slate-150 hover:bg-white/90 dark:hover:bg-slate-850/80",
    ghost:
      "text-slate-925/70 dark:text-slate-150/70 hover:text-coral-600 dark:hover:text-coral-400",
  };

  return (
    <button
      {...rest}
      disabled={disabled}
      onClick={handleClick}
      className={`btn-ripple relative inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition-all duration-200 ease-out disabled:cursor-not-allowed disabled:shadow-none ${variantClasses[variant]} ${className}`}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple-dot"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
    </button>
  );
}
