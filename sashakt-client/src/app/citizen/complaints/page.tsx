"use client";

import { useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ComplaintCard } from "@/components/citizen/ComplaintCard";
import { mockComplaints } from "@/data/mock-complaints";

type FilterTab = "all" | "active" | "resolved";

export default function MyComplaintsPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredComplaints = mockComplaints.filter((c) => {
    if (activeTab === "active") return c.status !== "RESOLVED";
    if (activeTab === "resolved") return c.status === "RESOLVED";
    return true;
  });

  const activeCount = mockComplaints.filter((c) => c.status !== "RESOLVED").length;
  const resolvedCount = mockComplaints.filter((c) => c.status === "RESOLVED").length;

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1200);
  }, []);

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white">My Complaints</h1>
            <Badge
              variant="outline"
              className="text-xs border-[#00f0ff]/30 text-[#00f0ff] bg-[#00f0ff]/5 font-mono"
            >
              {mockComplaints.length}
            </Badge>
          </div>
          <p className="text-sm text-gray-500">
            Track the status of your reported issues
          </p>
        </div>

        {/* Refresh button */}
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className={cn(
            "p-2.5 rounded-xl border transition-all",
            isRefreshing
              ? "border-[#00f0ff]/30 bg-[#00f0ff]/5"
              : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/5"
          )}
        >
          <RefreshCw
            className={cn(
              "w-4 h-4 transition-colors",
              isRefreshing ? "text-[#00f0ff] animate-spin" : "text-gray-400"
            )}
          />
        </button>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Tabs
          defaultValue="all"
          onValueChange={(v) => setActiveTab(v as FilterTab)}
        >
          <TabsList className="w-full bg-white/[0.04] border border-white/10 backdrop-blur-sm p-1 rounded-xl">
            <TabsTrigger
              value="all"
              className="flex-1 data-active:bg-white/10 data-active:text-white rounded-lg text-xs font-mono uppercase tracking-wider"
            >
              All
              <span className="ml-1.5 text-gray-600">{mockComplaints.length}</span>
            </TabsTrigger>
            <TabsTrigger
              value="active"
              className="flex-1 data-active:bg-[#00f0ff]/10 data-active:text-[#00f0ff] rounded-lg text-xs font-mono uppercase tracking-wider"
            >
              Active
              <span className="ml-1.5 text-gray-600">{activeCount}</span>
            </TabsTrigger>
            <TabsTrigger
              value="resolved"
              className="flex-1 data-active:bg-[#00ff88]/10 data-active:text-[#00ff88] rounded-lg text-xs font-mono uppercase tracking-wider"
            >
              Resolved
              <span className="ml-1.5 text-gray-600">{resolvedCount}</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab content for all 3 tabs renders the same filtered list */}
          {(["all", "active", "resolved"] as const).map((tab) => (
            <TabsContent key={tab} value={tab} className="mt-4">
              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {filteredComplaints.map((complaint, index) => (
                    <motion.div
                      key={complaint.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.05,
                        layout: { duration: 0.3 },
                      }}
                    >
                      <ComplaintCard complaint={complaint} />
                    </motion.div>
                  ))}
                </AnimatePresence>

                {filteredComplaints.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16 text-gray-600 border border-dashed border-white/10 rounded-xl"
                  >
                    <p className="text-sm font-mono">No complaints found</p>
                  </motion.div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>

      {/* Refreshing overlay shimmer */}
      <AnimatePresence>
        {isRefreshing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 pointer-events-none flex items-start justify-center pt-20"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="px-4 py-2 rounded-full bg-black/80 border border-[#00f0ff]/20 backdrop-blur-sm flex items-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#00f0ff] animate-spin" />
              <span className="text-xs text-[#00f0ff] font-mono">
                Syncing data...
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}