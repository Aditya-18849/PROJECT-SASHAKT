"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SLATimer } from "@/components/shared/SLATimer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ActionDialog } from "@/components/officer/ActionDialog";
import {
  Sparkles,
  MapPin,
  Camera,
  CheckCircle2,
  Upload,
  RotateCcw,
} from "lucide-react";

// Updated Interface: Location can be a string or an object
interface Grievance {
  id: string;
  description: string;
  location: string | { area: string };
  department: string;
  status: string;
  created_at: string;
}

interface TaskCardProps {
  complaint: Grievance;
  index: number;
}

const STATUS_CONFIG = {
  REGISTERED: { color: "text-[#00ff88]", dot: "bg-[#00ff88]", border: "border-l-[#00ff88]", glow: "shadow-[inset_4px_0_12px_-4px_rgba(0,255,136,0.2)]" },
  TRIAGED: { color: "text-[#ffcc00]", dot: "bg-[#ffcc00]", border: "border-l-[#ffcc00]", glow: "shadow-[inset_4px_0_12px_-4px_rgba(255,204,0,0.2)]" },
  ASSIGNED: { color: "text-[#ff8800]", dot: "bg-[#ff8800]", border: "border-l-[#ff8800]", glow: "shadow-[inset_4px_0_12px_-4px_rgba(255,136,0,0.3)]" },
  ESCALATED_L2: { color: "text-[#ff4444]", dot: "bg-[#ff4444]", border: "border-l-[#ff4444]", glow: "shadow-[inset_4px_0_12px_-4px_rgba(255,68,68,0.3)]" },
  IN_PROGRESS: { color: "text-[#00f0ff]", dot: "bg-[#00f0ff]", border: "border-l-[#00f0ff]", glow: "shadow-[inset_4px_0_12px_-4px_rgba(0,240,255,0.2)]" },
};

export function TaskCard({ complaint, index }: TaskCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"progress" | "upload" | "reroute">("progress");

  const statusConfig = (STATUS_CONFIG as any)[complaint.status] || STATUS_CONFIG.REGISTERED;

  const openDialog = (mode: "progress" | "upload" | "reroute") => {
    setDialogMode(mode);
    setDialogOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          "glass-card p-0 overflow-hidden border-l-[3px]",
          statusConfig.border,
          statusConfig.glow,
          "hover:border-white/15 hover:shadow-[0_0_30px_rgba(0,240,255,0.05)]"
        )}
      >
        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <Badge className="bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20 gap-1.5 h-6 text-[11px]">
              <Sparkles className="w-3 h-3" />
              {complaint.department}
            </Badge>
            <span className="font-mono text-xs text-white/30 shrink-0">{complaint.id}</span>
          </div>

          <div className="relative h-28 rounded-xl bg-gradient-to-br from-gray-600/40 to-gray-600/20 overflow-hidden flex items-center justify-center">
             <Camera className="w-5 h-5 text-white/40" />
             <span className="ml-2 text-xs text-white/40 font-medium">Evidence Media</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-3.5 h-3.5 text-[#00f0ff]/60 shrink-0" />
            <span className="text-white/70 truncate">
              {typeof complaint.location === 'object' && complaint.location !== null
                ? complaint.location.area
                : complaint.location}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full", statusConfig.dot)} />
            <span className={cn("text-xs font-semibold uppercase tracking-wider", statusConfig.color)}>
              {complaint.status}
            </span>
          </div>

          <p className="text-sm text-white/50 line-clamp-2 leading-relaxed">
            {complaint.description}
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <Button variant="ghost" size="sm" onClick={() => openDialog("progress")} className="bg-[#00ff88]/5 text-[#00ff88]/80 text-[11px] h-8 rounded-lg">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Progress
            </Button>
            <Button variant="ghost" size="sm" onClick={() => openDialog("upload")} className="bg-[#00f0ff]/5 text-[#00f0ff]/80 text-[11px] h-8 rounded-lg">
              <Upload className="w-3.5 h-3.5 mr-1" /> Upload
            </Button>
            <Button variant="ghost" size="sm" onClick={() => openDialog("reroute")} className="bg-[#ffaa00]/5 text-[#ffaa00]/80 text-[11px] h-8 rounded-lg">
              <RotateCcw className="w-3.5 h-3.5 mr-1" /> Re-route
            </Button>
          </div>
        </div>
      </motion.div>

      <ActionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
        complaintId={complaint.id}
      />
    </>
  );
}