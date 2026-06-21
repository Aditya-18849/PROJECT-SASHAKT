"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileEdit, Search, Activity, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/shared/GlassCard";
import { SLATimer } from "@/components/shared/SLATimer";
import { Badge } from "@/components/ui/badge";
import { mockComplaints } from "@/data/mock-complaints";
import { formatDate } from "@/lib/utils";

const statusColors: Record<string, string> = {
  REGISTERED: "bg-[#ffaa00]",
  ASSIGNED: "bg-[#00f0ff]",
  IN_PROGRESS: "bg-indigo-500",
  RESOLVED: "bg-[#00ff88]",
};

export default function CitizenDashboard() {
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Trigger typing animation on mount
    const timer = setTimeout(() => setShowWelcome(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const recentComplaints = mockComplaints.slice(0, 3);
  const activeCount = mockComplaints.filter((c) => c.status !== "RESOLVED").length;

  return (
    <div className="max-w-lg mx-auto space-y-6 sm:space-y-8">
      {/* ─── Welcome Header ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-2"
      >
        <div className="flex items-center gap-2 text-gray-500">
          <Activity className="w-3.5 h-3.5" />
          <span className="text-xs font-mono uppercase tracking-widest">
            Dashboard
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          {showWelcome && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              Welcome back,{" "}
              <span className="text-glow text-[#00f0ff]">Citizen</span>
            </motion.span>
          )}
        </h1>
        <p className="text-sm text-gray-500">
          {activeCount} active grievance{activeCount !== 1 && "s"} being tracked
        </p>
      </motion.div>

      {/* ─── Quick Action Cards ─── */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <Link href="/citizen/register" className="block">
          <GlassCard
            glow
            className="group h-full !p-5 hover:!border-[#00f0ff]/30 transition-all"
            delay={0.1}
          >
            <div className="space-y-4">
              <div className="p-2.5 rounded-xl bg-[#00f0ff]/10 border border-[#00f0ff]/20 w-fit">
                <FileEdit className="w-5 h-5 text-[#00f0ff]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  Register Grievance
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Report a new civic issue
                </p>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#00f0ff] font-mono uppercase tracking-wider group-hover:gap-2 transition-all">
                <span>Start</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </GlassCard>
        </Link>

        <Link href="/citizen/complaints" className="block">
          <GlassCard
            className="group h-full !p-5 hover:!border-white/20 transition-all"
            delay={0.2}
          >
            <div className="space-y-4">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 w-fit">
                <Search className="w-5 h-5 text-gray-300" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  Track Complaints
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  View & monitor status
                </p>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono uppercase tracking-wider group-hover:gap-2 transition-all">
                <span>View</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </GlassCard>
        </Link>
      </div>

      {/* ─── Recent Activity Feed ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-widest text-gray-500">
            Recent Activity
          </h2>
          <Link
            href="/citizen/complaints"
            className="text-xs text-[#00f0ff] hover:underline underline-offset-2 font-mono"
          >
            View All →
          </Link>
        </div>

        <div className="space-y-2">
          {recentComplaints.map((complaint, index) => (
            <motion.div
              key={complaint.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
            >
              <GlassCard
                className="!p-4 hover:!border-white/15"
                animate={false}
              >
                <div className="flex items-start gap-3">
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center mt-1 flex-shrink-0">
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${statusColors[complaint.status]}`}
                    />
                    {index < recentComplaints.length - 1 && (
                      <div className="w-px h-8 bg-white/10 mt-1" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-white">
                        {complaint.id}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-[10px] border-white/10 text-gray-400 bg-white/[0.03]"
                      >
                        {complaint.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-400 truncate">
                      {complaint.title}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-gray-600 font-mono">
                        {formatDate(complaint.createdAt)}
                      </span>
                      <SLATimer deadline={complaint.slaDeadline} compact className="scale-[0.85] origin-left" />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}