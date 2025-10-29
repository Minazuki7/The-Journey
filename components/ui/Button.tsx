"use client";
import { ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost" | "accent";
};

export function Button({
  className = "",
  variant = "default",
  ...props
}: Props) {
  const styles = {
    default:
      "bg-foreground/10 hover:bg-foreground/15 text-foreground border border-foreground/10",
    ghost: "bg-transparent hover:bg-foreground/10 text-foreground",
    accent: "bg-[hsl(var(--accent))] hover:brightness-110 text-white",
  }[variant];

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent))] ${styles} ${className}`}
      {...props}
    />
  );
}
