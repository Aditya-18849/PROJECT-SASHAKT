"use client";

import { useState } from "react";
import { mockComplaints } from "@/data/mock-complaints";
import { Search, Calendar, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/shared/GlassCard";
import { formatDate } from "@/lib/utils";
import { motion } from "framer-motion";

export default function OfficerHistory() {
  const [search, setSearch] = useState("");
  
  const resolvedTasks = mockComplaints.filter(c => c.status === 'RESOLVED');
  
  const filteredTasks = resolvedTasks.filter(c => 
    c.id.toLowerCase().includes(search.toLowerCase()) || 
    c.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">Completed Tasks</h1>
            <span className="px-2.5 py-0.5 rounded text-xs font-mono border border-green-500/50 bg-green-500/10 text-green-400">
              {resolvedTasks.length} Archived
            </span>
          </div>
          <p className="text-gray-400">View your resolution history and performance logs.</p>
        </div>
      </div>

      <GlassCard className="flex flex-col md:flex-row gap-4 p-4 !bg-black/40">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input 
            placeholder="Search by ID or keywords..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-white/5 border-white/10 focus-visible:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-md border border-white/10 bg-white/5 text-sm text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>Last 30 Days</span>
        </div>
      </GlassCard>

      <div className="space-y-3">
        {filteredTasks.map((task, i) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-black/40 hover:bg-white/[0.02] transition-colors"
          >
            <div className="flex flex-col items-center justify-center w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 shrink-0">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-sm font-mono text-gray-300">{task.id}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-gray-300">{task.category}</span>
              </div>
              <p className="text-sm text-gray-400 truncate">{task.description}</p>
            </div>
            
            <div className="text-right shrink-0">
              <div className="text-sm text-white mb-1">Resolved</div>
              <div className="text-xs text-gray-500 font-mono">{formatDate(task.updatedAt)}</div>
            </div>
          </motion.div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No resolved tasks match your search.
          </div>
        )}
      </div>
    </div>
  );
}
