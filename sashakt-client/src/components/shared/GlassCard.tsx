"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  glowColor?: string;
  hover?: boolean;
  animate?: boolean;
  delay?: number;
}

export function GlassCard({
  children,
  className,
  glow = false,
  glowColor = "rgba(0, 240, 255, 0.15)",
  hover = true,
  animate = true,
  delay = 0,
}: GlassCardProps) {
  const Component = animate ? motion.div : "div";

  const animateProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] as const },
      }
    : {};

  return (
    <Component
      className={cn(
        "glass-card p-6",
        glow && "glow-cyan",
        hover &&
          "hover:border-white/15 hover:shadow-[0_0_30px_rgba(0,240,255,0.05)]",
        className
      )}
      style={glow ? { boxShadow: `0 0 20px ${glowColor}` } : undefined}
      {...animateProps}
    >
      {children}
    </Component>
  );
}
