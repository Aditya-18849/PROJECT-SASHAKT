"use client";

import { useState } from "react";
import { MapPin, Clock, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, formatDate } from "@/lib/utils";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusPipeline } from "@/components/shared/StatusPipeline";
import { SLATimer } from "@/components/shared/SLATimer";
import { Badge } from "@/components/ui/badge";
import type { MockComplaint } from "@/data/mock-complaints";

interface ComplaintCardProps {
  complaint: MockComplaint;
}

const statusBorderColors: Record<string, string> = {
  REGISTERED: "border-l-amber-500",
  ASSIGNED: "border-l-[#00f0ff]",
  IN_PROGRESS: "border-l-indigo-500",
  RESOLVED: "border-l-green-500",
};

const priorityColors: Record<string, string> = {
  LOW: "bg-gray-400",
  MEDIUM: "bg-[#ffaa00]",
  HIGH: "bg-orange-500",
  CRITICAL: "bg-[#ff4444]",
};

const priorityBadgeStyles: Record<string, string> = {
  LOW: "bg-gray-400/10 text-gray-400 border-gray-400/20",
  MEDIUM: "bg-[#ffaa00]/10 text-[#ffaa00] border-[#ffaa00]/20",
  HIGH: "bg-orange-500/10 text-orange-400 border-orange-400/20",
  CRITICAL: "bg-[#ff4444]/10 text-[#ff4444] border-[#ff4444]/20",
};

export function ComplaintCard({ complaint }: ComplaintCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <GlassCard
      className={cn(
        "!p-0 overflow-hidden border-l-[3px] cursor-pointer",
        statusBorderColors[complaint.status] || "border-l-gray-500"
      )}
      hover={false}
      animate={false}
    >
      <div
        className="p-4 sm:p-5"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Top row: ID, Category, Priority */}
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className="text-sm font-mono font-bold text-white tracking-wide">
            {complaint.id}
          </span>
          <Badge
            variant="outline"
            className="text-[10px] border-white/15 text-gray-300 bg-white/5"
          >
            {complaint.category}
          </Badge>
          <div className="flex items-center gap-1.5 ml-auto">
            <div
              className={cn(
                "w-2 h-2 rounded-full",
                priorityColors[complaint.priority]
              )}
            />
            <span
              className={cn(
                "text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border",
                priorityBadgeStyles[complaint.priority]
              )}
            >
              {complaint.priority}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-300 leading-relaxed mb-3 line-clamp-2">
          {complaint.description}
        </p>

        {/* Bottom row: Location, Date, Expand */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1 font-mono">
            <MapPin className="w-3 h-3 text-gray-600" />
            {complaint.location.area}
          </span>
          <span className="flex items-center gap-1 font-mono">
            <Clock className="w-3 h-3 text-gray-600" />
            {formatDate(complaint.createdAt)}
          </span>
          <motion.div
            className="ml-auto"
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </motion.div>
        </div>
      </div>

      {/* Expandable section */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-white/5 space-y-4">
              {/* Full description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {complaint.description}
              </p>

              {/* Status Pipeline */}
              <div className="flex justify-center py-2">
                <StatusPipeline currentStatus={complaint.status} />
              </div>

              {/* SLA Timer + Metadata */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <SLATimer deadline={complaint.slaDeadline} compact />
                <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                  <span>{complaint.department}</span>
                  <span className="text-white/10">•</span>
                  <span>{complaint.location.district}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
