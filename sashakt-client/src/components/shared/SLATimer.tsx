"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Clock, AlertTriangle } from "lucide-react";

interface SLATimerProps {
  deadline: string;
  compact?: boolean;
  className?: string;
}

export function SLATimer({ deadline, compact = false, className }: SLATimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    text: string;
    urgency: "safe" | "warning" | "critical" | "expired";
  }>({ text: "", urgency: "safe" });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const dl = new Date(deadline);
      const diff = dl.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ text: "SLA BREACHED", urgency: "expired" });
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      let urgency: "safe" | "warning" | "critical" | "expired" = "safe";
      if (hours < 2) urgency = "critical";
      else if (hours < 6) urgency = "warning";

      setTimeLeft({
        text: compact
          ? `${hours}h ${minutes}m`
          : `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`,
        urgency,
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [deadline, compact]);

  const colors = {
    safe: "text-[#00ff88] border-[#00ff88]/30 bg-[#00ff88]/5",
    warning: "text-[#ffaa00] border-[#ffaa00]/30 bg-[#ffaa00]/5",
    critical: "text-[#ff4444] border-[#ff4444]/30 bg-[#ff4444]/5 animate-pulse",
    expired: "text-[#ff4444] border-[#ff4444]/50 bg-[#ff4444]/10",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono",
        colors[timeLeft.urgency],
        compact ? "text-xs" : "text-sm",
        className
      )}
    >
      {timeLeft.urgency === "expired" ? (
        <AlertTriangle className="w-3.5 h-3.5" />
      ) : (
        <Clock className="w-3.5 h-3.5" />
      )}
      <span className="font-semibold tracking-wider">{timeLeft.text}</span>
    </div>
  );
}
