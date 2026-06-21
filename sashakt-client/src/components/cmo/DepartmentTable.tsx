"use client";

import { GlassCard } from "@/components/shared/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { DepartmentPerformance } from "@/data/mock-telemetry";

interface DepartmentTableProps {
  departments: DepartmentPerformance[];
}

const statusOrder: Record<string, number> = {
  critical: 0,
  warning: 1,
  healthy: 2,
};

const statusStyles: Record<
  string,
  { badge: string; dot: string; label: string }
> = {
  healthy: {
    badge: "bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/30",
    dot: "bg-[#00ff88]",
    label: "Healthy",
  },
  warning: {
    badge: "bg-[#ffaa00]/10 text-[#ffaa00] border-[#ffaa00]/30",
    dot: "bg-[#ffaa00]",
    label: "Warning",
  },
  critical: {
    badge: "bg-[#ff4444]/10 text-[#ff4444] border-[#ff4444]/30",
    dot: "bg-[#ff4444] animate-pulse",
    label: "Critical",
  },
};

function getSLAColor(compliance: number): string {
  if (compliance >= 90) return "text-[#00ff88]";
  if (compliance >= 70) return "text-[#ffaa00]";
  return "text-[#ff4444]";
}

function getProgressColor(rate: number): string {
  if (rate >= 85) return "[&_[data-slot=progress-indicator]]:bg-[#00ff88]";
  if (rate >= 70) return "[&_[data-slot=progress-indicator]]:bg-[#ffaa00]";
  return "[&_[data-slot=progress-indicator]]:bg-[#ff4444]";
}

export function DepartmentTable({ departments }: DepartmentTableProps) {
  const sorted = [...departments].sort(
    (a, b) => (statusOrder[a.status] ?? 2) - (statusOrder[b.status] ?? 2)
  );

  return (
    <GlassCard className="h-full" delay={0.3}>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-white tracking-tight">
          Department Performance
        </h3>
        <span className="text-xs text-[#666666] tabular-nums">
          {departments.length} departments
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left text-[#666666] font-medium py-2.5 pr-4 text-xs uppercase tracking-wider">
                Department
              </th>
              <th className="text-right text-[#666666] font-medium py-2.5 px-3 text-xs uppercase tracking-wider">
                SLA %
              </th>
              <th className="text-left text-[#666666] font-medium py-2.5 px-3 text-xs uppercase tracking-wider min-w-[120px]">
                Resolution
              </th>
              <th className="text-right text-[#666666] font-medium py-2.5 px-3 text-xs uppercase tracking-wider">
                Active
              </th>
              <th className="text-center text-[#666666] font-medium py-2.5 pl-3 text-xs uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((dept) => {
              const style = statusStyles[dept.status];
              return (
                <tr
                  key={dept.code}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                >
                  {/* Department */}
                  <td className="py-3 pr-4">
                    <div className="flex flex-col">
                      <span className="text-white font-medium">
                        {dept.code}
                      </span>
                      <span className="text-xs text-[#666666] truncate max-w-[160px]">
                        {dept.name}
                      </span>
                    </div>
                  </td>

                  {/* SLA Compliance */}
                  <td
                    className={cn(
                      "text-right py-3 px-3 font-semibold tabular-nums",
                      getSLAColor(dept.slaCompliance)
                    )}
                  >
                    {dept.slaCompliance.toFixed(1)}%
                  </td>

                  {/* Resolution Rate */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <Progress
                        value={dept.resolutionRate}
                        className={cn(
                          "h-1.5 flex-1 bg-white/5",
                          getProgressColor(dept.resolutionRate)
                        )}
                      />
                      <span className="text-xs text-[#a0a0a0] tabular-nums w-10 text-right">
                        {dept.resolutionRate.toFixed(0)}%
                      </span>
                    </div>
                  </td>

                  {/* Active Grievances */}
                  <td className="text-right py-3 px-3 text-white tabular-nums font-medium">
                    {dept.activeGrievances.toLocaleString()}
                  </td>

                  {/* Status */}
                  <td className="text-center py-3 pl-3">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] font-semibold uppercase tracking-wider border",
                        style.badge
                      )}
                    >
                      <span
                        className={cn("inline-block w-1.5 h-1.5 rounded-full mr-1", style.dot)}
                      />
                      {style.label}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
