"use client";

import { Activity, CheckCircle, Clock, Shield, ArrowUp, ArrowDown } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { MiniSparkline } from "@/components/cmo/MiniSparkline";
import { cn } from "@/lib/utils";
import type { TelemetryStat } from "@/data/mock-telemetry";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Activity,
  CheckCircle,
  Clock,
  Shield,
};

interface TelemetryCardProps {
  stat: TelemetryStat;
  index?: number;
}

export function TelemetryCard({ stat, index = 0 }: TelemetryCardProps) {
  const Icon = iconMap[stat.icon] || Activity;

  // For "Avg Resolution" and "Resolved Today", a negative delta means improvement (good)
  const isPositiveMetric =
    stat.icon === "Clock" ? stat.delta < 0 : stat.delta > 0;
  const deltaColor = isPositiveMetric ? "text-[#00ff88]" : "text-[#ff4444]";
  const glowColor = isPositiveMetric
    ? "rgba(0, 255, 136, 0.12)"
    : "rgba(255, 68, 68, 0.08)";
  const sparkColor = isPositiveMetric ? "#00ff88" : "#ff4444";

  return (
    <GlassCard
      className="relative overflow-hidden"
      glow
      glowColor={glowColor}
      delay={index * 0.1}
    >
      {/* Subtle top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: isPositiveMetric
            ? "linear-gradient(90deg, transparent, #00ff88, transparent)"
            : "linear-gradient(90deg, transparent, #ff4444, transparent)",
          opacity: 0.4,
        }}
      />

      {/* Header: Icon + Label */}
      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 rounded-lg bg-white/5">
          <Icon className="w-4 h-4 text-[#00f0ff]" />
        </div>
        <span className="text-sm text-[#a0a0a0] font-medium tracking-wide uppercase">
          {stat.label}
        </span>
      </div>

      {/* Value */}
      <div className="flex items-baseline gap-1.5 mb-1">
        <span className="text-3xl font-bold text-white tabular-nums tracking-tight">
          {stat.value.toLocaleString()}
        </span>
        {stat.unit && (
          <span className="text-lg text-[#a0a0a0] font-medium">
            {stat.unit}
          </span>
        )}
      </div>

      {/* Delta */}
      <div className={cn("flex items-center gap-1 mb-3", deltaColor)}>
        {stat.delta > 0 ? (
          <ArrowUp className="w-3.5 h-3.5" />
        ) : (
          <ArrowDown className="w-3.5 h-3.5" />
        )}
        <span className="text-sm font-medium tabular-nums">
          {Math.abs(stat.delta).toFixed(1)}%
        </span>
        <span className="text-xs text-[#666666] ml-1">vs last week</span>
      </div>

      {/* Sparkline */}
      <MiniSparkline data={stat.trend} color={sparkColor} height={36} />
    </GlassCard>
  );
}
