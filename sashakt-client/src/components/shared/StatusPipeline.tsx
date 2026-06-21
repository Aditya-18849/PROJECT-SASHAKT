"use client";

import { cn } from "@/lib/utils";

const STEPS = ["REGISTERED", "ASSIGNED", "IN_PROGRESS", "RESOLVED"] as const;
const LABELS = ["Registered", "Assigned", "In Progress", "Resolved"];

interface StatusPipelineProps {
  currentStatus: string;
  className?: string;
}

export function StatusPipeline({ currentStatus, className }: StatusPipelineProps) {
  const currentIndex = STEPS.indexOf(currentStatus as (typeof STEPS)[number]);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {STEPS.map((step, i) => {
        const isActive = i === currentIndex;
        const isPast = i < currentIndex;
        const isFuture = i > currentIndex;

        return (
          <div key={step} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "w-3 h-3 rounded-full border-2 transition-all",
                  isActive &&
                    "bg-[#00f0ff] border-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.5)] scale-125",
                  isPast && "bg-[#00ff88] border-[#00ff88]/50",
                  isFuture && "bg-transparent border-white/20"
                )}
              />
              <span
                className={cn(
                  "text-[10px] font-mono uppercase tracking-wider whitespace-nowrap",
                  isActive && "text-[#00f0ff]",
                  isPast && "text-[#00ff88]/60",
                  isFuture && "text-white/20"
                )}
              >
                {LABELS[i]}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "w-8 h-px mb-4",
                  i < currentIndex ? "bg-[#00ff88]/40" : "bg-white/10"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
