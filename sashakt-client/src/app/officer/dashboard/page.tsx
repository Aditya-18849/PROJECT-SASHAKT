'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLiveData } from '@/hooks/useLiveData';
import { api } from '@/lib/api';
import {
  MapPin,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Navigation,
  RefreshCw,
  Activity,
  Inbox,
  Building2,
  Radio,
  Shield,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────
interface Grievance {
  id: string;
  description?: string;
  department: string;
  status: string;
  location: string;
  confidence_score?: number;
  created_at?: string;
  sla_breach?: boolean;
}

interface OfficerFeedResponse {
  success: boolean;
  data: Grievance[];
}

// ─── Framer Motion Variants ──────────────────────────────────

/** Breathing animation for the background orbs */
const orbBreathe = (baseScale: number, duration: number) => ({
  scale: [baseScale, baseScale * 1.15, baseScale],
  opacity: [0.035, 0.06, 0.035],
  transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
});

/** Loading orb animation */
const loadingOrb = {
  scale: [1, 1.3, 1],
  opacity: [0.4, 0.8, 0.4],
  boxShadow: [
    '0 0 40px rgba(6,182,212,0.3)',
    '0 0 80px rgba(6,182,212,0.6)',
    '0 0 40px rgba(6,182,212,0.3)',
  ],
  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
};

/** Stagger container for list items */
const listContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const listItem = {
  hidden: { opacity: 0, x: -16, scale: 0.98 },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

// ─── Helpers ─────────────────────────────────────────────────

function statusColor(status: string): string {
  const s = status.toUpperCase();
  if (s.includes('ESCALATED') || s.includes('CRITICAL')) return 'text-red-400';
  if (s.includes('IN_PROGRESS')) return 'text-amber-400';
  if (s.includes('TRIAGED') || s.includes('ASSIGNED')) return 'text-cyan-400';
  if (s.includes('RESOLVED')) return 'text-emerald-400';
  return 'text-fuchsia-400';
}

function statusBadgeClasses(status: string): string {
  const s = status.toUpperCase();
  if (s.includes('ESCALATED') || s.includes('CRITICAL'))
    return 'bg-red-500/10 text-red-400 border border-red-500/20';
  if (s.includes('IN_PROGRESS'))
    return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
  if (s.includes('TRIAGED') || s.includes('ASSIGNED'))
    return 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
  if (s.includes('RESOLVED'))
    return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
  return 'bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20';
}

function isBreach(status: string): boolean {
  const s = status.toUpperCase();
  return s.includes('ESCALATED') || s.includes('CRITICAL');
}

// ─── Component ───────────────────────────────────────────────
export default function OfficerDashboard() {
  const { data: feedResponse, loading, error, refetch } = useLiveData<OfficerFeedResponse>('/grievance/map-data');
  const grievances = useMemo(() => feedResponse?.data ?? [], [feedResponse]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedTicket = useMemo(
    () => grievances.find((g) => g.id === selectedId) ?? grievances[0] ?? null,
    [grievances, selectedId]
  );

  // ── Action: Update status via backend ──
  const handleStatusUpdate = async (ticketId: string, newStatus: string) => {
    try {
      await api.patch(`/grievance/${ticketId}/status`, { status: newStatus });
      // Immediately re-fetch to reflect changes
      await refetch();
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  // ── Aggregate stats ──
  const totalActive = grievances.length;
  const breachCount = grievances.filter((g) => isBreach(g.status)).length;

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {/* ── Deep Space Background Orbs ── */}
      <motion.div
        className="fixed top-[-200px] left-[-200px] w-[800px] h-[800px] rounded-full bg-fuchsia-600 mix-blend-screen filter blur-[280px] pointer-events-none z-0"
        animate={orbBreathe(1, 12)}
      />
      <motion.div
        className="fixed bottom-[-200px] right-[-150px] w-[700px] h-[700px] rounded-full bg-cyan-500 mix-blend-screen filter blur-[280px] pointer-events-none z-0"
        animate={orbBreathe(1.05, 15)}
      />
      <motion.div
        className="fixed top-[30%] right-[-100px] w-[500px] h-[500px] rounded-full bg-rose-600 mix-blend-screen filter blur-[300px] pointer-events-none z-0"
        animate={orbBreathe(0.95, 18)}
      />

      {/* ── Content Layer ── */}
      <div className="relative z-10 max-w-[1800px] mx-auto px-2 flex flex-col h-[calc(100vh-4rem)]">
        {/* ── Page Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-6 shrink-0"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
              <Shield className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
                Officer Command Center
              </h1>
              <p className="text-sm text-zinc-500 font-mono tracking-wider mt-0.5">
                LIVE GRIEVANCE FEED — YOUR JURISDICTION
              </p>
            </div>
          </div>

          {/* Controls bar */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-600 font-mono">
                <Activity className="w-3.5 h-3.5 text-cyan-500/60" />
                <span>ACTIVE FIELD OPERATIONS</span>
              </div>

              {!loading && !error && (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/10">
                    <Radio className="w-3 h-3 text-cyan-400" />
                    <span className="text-xs font-mono text-zinc-400">
                      <span className="text-white font-bold">{totalActive}</span> active
                    </span>
                  </div>
                  {breachCount > 0 && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-500/[0.06] border border-red-500/20">
                      <AlertCircle className="w-3 h-3 text-red-400" />
                      <span className="text-xs font-mono text-red-400">
                        {breachCount} SLA {breachCount === 1 ? 'breach' : 'breaches'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={refetch}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold font-mono tracking-widest
                         bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl
                         text-zinc-400 hover:text-white hover:border-cyan-500/30
                         transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              REFRESH
            </motion.button>
          </div>
        </motion.div>

        {/* ── Main Content Area ── */}
        <AnimatePresence mode="wait">
          {/* Loading State */}
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-6"
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-fuchsia-500"
                animate={loadingOrb}
              />
              <motion.p
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-sm font-mono text-zinc-500 tracking-[0.3em] uppercase"
              >
                Acquiring field data…
              </motion.p>
            </motion.div>
          )}

          {/* Error State */}
          {!loading && error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex items-center justify-center"
            >
              <div
                className="max-w-xl bg-rose-500/[0.04] backdrop-blur-3xl border border-rose-500/20 rounded-2xl p-8
                           shadow-[0_0_60px_rgba(244,63,94,0.08)]"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 shrink-0">
                    <AlertTriangle className="w-6 h-6 text-rose-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-rose-300 mb-1">Feed Connection Lost</h2>
                    <p className="text-sm text-rose-400/70 leading-relaxed font-mono">{error}</p>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={refetch}
                      className="mt-5 px-5 py-2 text-xs font-bold font-mono tracking-widest
                                 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300
                                 hover:bg-rose-500/20 transition-all duration-300"
                    >
                      RETRY CONNECTION
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Empty State */}
          {!loading && !error && grievances.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-5"
            >
              <div className="p-5 rounded-2xl bg-emerald-500/[0.04] backdrop-blur-3xl border border-emerald-500/20">
                <Inbox className="w-10 h-10 text-emerald-500" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-emerald-400">All Clear — No Active Grievances</p>
                <p className="text-sm text-zinc-600 font-mono mt-1">
                  Your jurisdiction has no pending cases right now.
                </p>
              </div>
            </motion.div>
          )}

          {/* Success — Split Panel */}
          {!loading && !error && grievances.length > 0 && (
            <motion.div
              key="success"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 min-h-0 grid grid-cols-4 gap-4 mb-4 overflow-hidden"
            >
              {/* ── COLUMN 1: Grievance Queue (1fr) ── */}
              <motion.div
                className="col-span-1 rounded-2xl overflow-hidden
                           bg-white/[0.02] backdrop-blur-3xl
                           border border-white/10
                           shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                {/* Queue header */}
                <div className="px-4 py-3 border-b border-white/[0.06]">
                  <p className="text-[10px] font-mono text-zinc-500 tracking-[0.2em] uppercase">
                    Grievance Queue
                  </p>
                </div>

                <motion.div
                  variants={listContainer}
                  initial="hidden"
                  animate="show"
                  className="overflow-y-auto max-h-[calc(100vh-14rem)]"
                >
                  {grievances.map((ticket) => (
                    <motion.div
                      key={ticket.id}
                      variants={listItem}
                      onClick={() => setSelectedId(ticket.id)}
                      className={`p-4 border-b border-white/[0.04] cursor-pointer transition-all duration-300
                        ${
                          selectedTicket?.id === ticket.id
                            ? 'bg-cyan-500/[0.06] border-l-2 border-l-cyan-500'
                            : 'hover:bg-white/[0.03]'
                        }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono font-bold text-zinc-300">{ticket.id}</span>
                        {isBreach(ticket.status) && (
                          <AlertCircle className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                        )}
                      </div>
                      {ticket.description && (
                        <p className="text-sm text-zinc-500 line-clamp-2 mb-3">{ticket.description}</p>
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-bold font-mono px-2 py-1 rounded-lg ${statusBadgeClasses(
                            ticket.status
                          )}`}
                        >
                          {ticket.status}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-600 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span className="truncate">{ticket.location}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* ── COLUMN 2: Detail Panel (3fr) ── */}
              <motion.div
                className="col-span-3 rounded-2xl overflow-y-auto
                           bg-white/[0.02] backdrop-blur-3xl
                           border border-white/10
                           shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                }}
              >
                {selectedTicket ? (
                  <motion.div
                    key={selectedTicket.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="p-8 max-w-4xl"
                  >
                    {/* Detail Header */}
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <h3 className="text-3xl font-black mb-2 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                          {selectedTicket.id}
                        </h3>
                        <div className="flex items-center gap-4 text-sm font-mono text-zinc-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-cyan-500" /> {selectedTicket.location}
                          </span>
                          <span className="text-zinc-700">|</span>
                          <span className={statusColor(selectedTicket.status)}>
                            {selectedTicket.status}
                          </span>
                          {selectedTicket.confidence_score && (
                            <>
                              <span className="text-zinc-700">|</span>
                              <span>
                                Confidence:{' '}
                                <span className="text-emerald-400">
                                  {(selectedTicket.confidence_score * 100).toFixed(0)}%
                                </span>
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      <button
                        className="bg-cyan-500/[0.06] text-cyan-400 border border-cyan-500/20 px-4 py-2
                                   rounded-xl font-mono text-sm hover:bg-cyan-500/[0.12] hover:border-cyan-500/30
                                   transition-all duration-300 flex items-center gap-2"
                      >
                        <Navigation className="w-4 h-4" /> Navigate to site
                      </button>
                    </div>

                    {/* Detail Content Card */}
                    <div
                      className="bg-white/[0.02] backdrop-blur-3xl border border-white/[0.06] rounded-2xl p-6 mb-8
                                 shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
                    >
                      <h4 className="text-[10px] font-mono text-zinc-600 mb-2 uppercase tracking-[0.2em]">
                        Issue Description
                      </h4>
                      <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                        {selectedTicket.description
                          ? `"${selectedTicket.description}"`
                          : 'No description available for this grievance.'}
                      </p>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.06]">
                          <div className="flex items-center gap-2 mb-1">
                            <Building2 className="w-3.5 h-3.5 text-fuchsia-400/60" />
                            <span className="text-[10px] font-mono text-zinc-600 tracking-[0.15em]">
                              DEPARTMENT
                            </span>
                          </div>
                          <div className="text-sm font-bold text-white">{selectedTicket.department}</div>
                        </div>
                        <div className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.06]">
                          <div className="flex items-center gap-2 mb-1">
                            <Activity className="w-3.5 h-3.5 text-cyan-400/60" />
                            <span className="text-[10px] font-mono text-zinc-600 tracking-[0.15em]">
                              CURRENT STATUS
                            </span>
                          </div>
                          <div className={`text-sm font-bold ${statusColor(selectedTicket.status)}`}>
                            {selectedTicket.status}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Board */}
                    <h4 className="text-[10px] font-mono text-zinc-600 mb-4 uppercase tracking-[0.2em]">
                      Update Triaging Status
                    </h4>
                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleStatusUpdate(selectedTicket.id, 'IN_PROGRESS')}
                        className="flex-1 bg-amber-500/[0.06] text-amber-400 border border-amber-500/20
                                   hover:bg-amber-500/[0.12] hover:border-amber-500/30
                                   font-bold py-3 rounded-xl transition-all duration-300 font-mono text-sm"
                      >
                        Mark In-Progress
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleStatusUpdate(selectedTicket.id, 'RESOLVED')}
                        className="flex-1 bg-emerald-500/[0.06] text-emerald-400 border border-emerald-500/20
                                   hover:bg-emerald-500/[0.12] hover:border-emerald-500/30
                                   font-bold py-3 rounded-xl transition-all duration-300 flex items-center
                                   justify-center gap-2 font-mono text-sm"
                      >
                        <CheckCircle2 className="w-5 h-5" /> Resolve Issue
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleStatusUpdate(selectedTicket.id, 'ESCALATED_L2')}
                        className="flex-1 bg-red-500/[0.06] text-red-400 border border-red-500/20
                                   hover:bg-red-500/[0.12] hover:border-red-500/30
                                   font-bold py-3 rounded-xl transition-all duration-300 font-mono text-sm"
                      >
                        Escalate to L2
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <p className="text-zinc-600 font-mono text-sm tracking-wider">
                      Select a grievance from the queue to view details.
                    </p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}