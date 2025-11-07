"use client";

import React from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  fullWidth?: boolean;
};

const baseClass =
  "inline-flex items-center justify-center h-10 px-4 rounded-[var(--radius-md)] text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[--color-border] disabled:opacity-60 disabled:cursor-not-allowed";

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "bg-[--color-brand] text-[--bg-1] hover:bg-black/90 dark:hover:bg-white/80",
  outline:
    "border border-[--color-border] text-[--color-foreground] hover:bg-black/[.04] dark:hover:bg-white/[.06]",
  ghost: "text-[--color-foreground] hover:bg-black/[.04] dark:hover:bg-white/[.06]",
};

export function Button({ variant = "primary", fullWidth, className, ...props }: ButtonProps) {
  return (
    <button
      className={`${baseClass} ${variantClass[variant]} ${fullWidth ? "w-full" : ""} ${className ?? ""}`}
      {...props}
    />
  );
}

export default Button;




