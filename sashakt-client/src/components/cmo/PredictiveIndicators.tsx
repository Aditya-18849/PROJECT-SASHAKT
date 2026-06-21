"use client";

import {
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  BarChart3,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PredictiveRisk } from "@/data/mock-telemetry";

interface PredictiveIndicatorsProps {
  risks: PredictiveRisk[];
}

const riskConfig: Record<
  string,
  { color: string; bg: string; border: string; glow: string; label: string }
> = {
  high: {
    color: "text-[#ff4444]",
    bg: "bg-[#ff4444]",
    border: "border-[#ff4444]/30",
    glow: "shadow-[0_0_20px_rgba(255,68,68,0.15)]",
    label: "HIGH",
  },
  medium: {
    color: "text-[#ffaa00]",
    bg: "bg-[#ffaa00]",
    border: "border-[#ffaa00]/30",
    glow: "",
    label: "MEDIUM",
  },
  low: {
    color: "text-[#00ff88]",
    bg: "bg-[#00ff88]",
    border: "border-[#00ff88]/30",
    glow: "",
    label: "LOW",
  },
};

const trendConfig: Record<
  string,
  { icon: typeof TrendingUp; color: string; label: string }
> = {
  up: { icon: TrendingUp, color: "text-[#ff4444]", label: "Rising" },
  down: { icon: TrendingDown, color: "text-[#00ff88]", label: "Declining" },
  stable: { icon: Minus, color: "text-[#666666]", label: "Stable" },
};

export function PredictiveIndicators({ risks }: PredictiveIndicatorsProps) {
  // Sort: high risk first
  const sorted = [...risks].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return (order[a.riskLevel] ?? 2) - (order[b.riskLevel] ?? 2);
  });

  return (
    <GlassCard className="h-full" delay={0.4}>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-white tracking-tight">
          Predictive Risk Analysis
        </h3>
        <AlertTriangle className="w-4 h-4 text-[#ffaa00]" />
      </div>

      <div className="space-y-3">
        {sorted.map((risk) => {
          const riskStyle = riskConfig[risk.riskLevel];
          const trendStyle = trendConfig[risk.trendDirection];
          const TrendIcon = trendStyle.icon;

          return (
            <div
              key={risk.departmentCode}
              className={cn(
                "relative rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:bg-white/[0.04]",
                risk.riskLevel === "high" && riskStyle.glow
              )}
            >
              {/* Risk level accent bar */}
              <div
                className={cn(
                  "absolute top-0 left-4 right-4 h-px",
                  risk.riskLevel === "high" && "animate-pulse"
                )}
                style={{
                  background:
                    risk.riskLevel === "high"
                      ? "linear-gradient(90deg, transparent, #ff4444, transparent)"
                      : risk.riskLevel === "medium"
                        ? "linear-gradient(90deg, transparent, #ffaa00, transparent)"
                        : "linear-gradient(90deg, transparent, #00ff88, transparent)",
                  opacity: 0.6,
                }}
              />

              {/* Header row */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-white font-semibold text-sm">
                    {risk.departmentCode}
                  </span>
                  <span className="text-[#666666] text-xs ml-2">
                    {risk.department}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px] font-bold tracking-widest border",
                      riskStyle.color,
                      riskStyle.border,
                      `${riskStyle.bg}/10`
                    )}
                  >
                    {riskStyle.label}
                  </Badge>
                  <div className={cn("flex items-center gap-1", trendStyle.color)}>
                    <TrendIcon className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-medium uppercase">
                      {trendStyle.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 mb-0.5">
                    <BarChart3 className="w-3 h-3 text-[#666666]" />
                    <span className="text-[10px] text-[#666666] uppercase tracking-wider">
                      Backlog
                    </span>
                  </div>
                  <span className="text-lg font-bold text-white tabular-nums">
                    {risk.backlogCount}
                  </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 mb-0.5">
                    <AlertTriangle className="w-3 h-3 text-[#666666]" />
                    <span className="text-[10px] text-[#666666] uppercase tracking-wider">
                      Breaches
                    </span>
                  </div>
                  <span
                    className={cn(
                      "text-lg font-bold tabular-nums",
                      risk.projectedBreachCount > 20
                        ? "text-[#ff4444]"
                        : "text-white"
                    )}
                  >
                    {risk.projectedBreachCount}
                  </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Target className="w-3 h-3 text-[#666666]" />
                    <span className="text-[10px] text-[#666666] uppercase tracking-wider">
                      Confidence
                    </span>
                  </div>
                  <span className="text-lg font-bold text-[#00f0ff] tabular-nums">
                    {risk.confidence.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
