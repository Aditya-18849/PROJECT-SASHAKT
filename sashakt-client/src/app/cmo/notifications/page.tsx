'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useLiveData } from '@/hooks/useLiveData';
import {
  AlertTriangle,
  ShieldAlert,
  Inbox,
  RefreshCw,
  Activity,
  Clock,
  MapPin,
  Building2,
  FileWarning,
  Siren,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────
interface SlaAlert {
  id: string;
  description: string;
  location: string;
  department: string;
  status: string;
  created_at: string;
}

interface AlertsResponse {
  success: boolean;
  count: number;
  data: SlaAlert[];
}

// ─── Framer Motion Variants ──────────────────────────────────

/** Slow breathing for the crimson/orange background orbs */
const orbBreathe = (baseScale: number, duration: number) => ({
  scale: [baseScale, baseScale * 1.15, baseScale],
  opacity: [0.04, 0.07, 0.04],
  transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
});

/** Stagger container for alert cards */
const listContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const listItem = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Ultra-slow vertical levitation per card */
const levitate = (index: number) => ({
  y: [0, -5, 0],
  transition: {
    duration: 4 + (index % 3) * 1,
    repeat: Infinity,
    ease: 'easeInOut' as const,
  },
});

/** Loading orb */
const loadingOrb = {
  scale: [1, 1.3, 1],
  opacity: [0.4, 0.8, 0.4],
  boxShadow: [
    '0 0 40px rgba(239,68,68,0.3)',
    '0 0 80px rgba(239,68,68,0.6)',
    '0 0 40px rgba(239,68,68,0.3)',
  ],
  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
};

// ─── Helpers ─────────────────────────────────────────────────

function formatBreachTime(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHrs / 24);

  if (diffDays > 0) return `${diffDays}d ${diffHrs % 24}h ago`;
  if (diffHrs > 0) return `${diffHrs}h ago`;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  return `${diffMins}m ago`;
}

function statusLabel(status: string): string {
  switch (status.toUpperCase()) {
    case 'ESCALATED_L2':
      return 'ESCALATED L2';
    case 'CRITICAL':
      return 'CRITICAL';
    case 'ESCALATED':
      return 'ESCALATED';
    default:
      return status.toUpperCase();
  }
}

// ─── Component ───────────────────────────────────────────────
export default function SlaAlertsPage() {
  const { data: alertsResponse, loading, error, refetch } = useLiveData<AlertsResponse>('/grievance/alerts');
  const alerts = alertsResponse?.data ?? [];

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {/* ── Crimson / Deep Orange Background Orbs ── */}
      <motion.div
        className="fixed top-[-250px] left-[-200px] w-[900px] h-[900px] rounded-full bg-red-600 mix-blend-screen filter blur-[300px] pointer-events-none z-0"
        animate={orbBreathe(1, 10)}
      />
      <motion.div
        className="fixed bottom-[-250px] right-[-200px] w-[750px] h-[750px] rounded-full bg-orange-500 mix-blend-screen filter blur-[280px] pointer-events-none z-0"
        animate={orbBreathe(1.05, 13)}
      />

      {/* ── Content Layer ── */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-2">
        {/* ── Page Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
              <Siren className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase bg-gradient-to-r from-red-400 via-white to-orange-300 bg-clip-text text-transparent">
                Active SLA Breaches
              </h1>
              <p className="text-sm text-zinc-500 font-mono tracking-wider mt-0.5">
                REAL-TIME ESCALATION MONITORING
              </p>
            </div>
          </div>

          {/* Controls bar */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-600 font-mono">
                <Activity className="w-3.5 h-3.5 text-red-500/60" />
                <span>SLA BREACH DETECTION ENGINE</span>
              </div>

              {!loading && !error && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/[0.06] border border-red-500/20">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                  <span className="text-xs font-mono font-bold text-red-400">
                    {alerts.length} ACTIVE {alerts.length === 1 ? 'BREACH' : 'BREACHES'}
                  </span>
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
                         text-zinc-400 hover:text-white hover:border-red-500/30
                         transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              REFRESH
            </motion.button>
          </div>
        </motion.div>

        {/* ── States ── */}
        <AnimatePresence mode="wait">
          {/* Loading */}
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-6"
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-orange-500"
                animate={loadingOrb}
              />
              <motion.p
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-sm font-mono text-zinc-500 tracking-[0.3em] uppercase"
              >
                Scanning for breaches…
              </motion.p>
            </motion.div>
          )}

          {/* Error */}
          {!loading && error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto"
            >
              <div
                className="bg-rose-500/[0.04] backdrop-blur-3xl border border-rose-500/20 rounded-2xl p-8
                           shadow-[0_0_60px_rgba(244,63,94,0.08)]"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 shrink-0">
                    <AlertTriangle className="w-6 h-6 text-rose-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-rose-300 mb-1">Alert Feed Disrupted</h2>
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

          {/* Empty */}
          {!loading && !error && alerts.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-5"
            >
              <div className="p-5 rounded-2xl bg-emerald-500/[0.04] backdrop-blur-3xl border border-emerald-500/20">
                <Inbox className="w-10 h-10 text-emerald-500" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-emerald-400">All Clear — No Active Breaches</p>
                <p className="text-sm text-zinc-600 font-mono mt-1">
                  The SLA escalation engine has not flagged any grievances.
                </p>
              </div>
            </motion.div>
          )}

          {/* Success — Alert Cards */}
          {!loading && !error && alerts.length > 0 && (
            <motion.div
              key="success"
              variants={listContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 pb-8"
            >
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  variants={listItem}
                  animate={levitate(index)}
                  className="group relative rounded-2xl p-6 overflow-hidden cursor-default
                             bg-red-500/[0.02] backdrop-blur-3xl
                             border border-red-500/20
                             shadow-[0_8px_32px_0_rgba(255,0,0,0.1)]
                             hover:border-red-400/40 hover:shadow-[0_8px_40px_0_rgba(255,0,0,0.2)]
                             hover:bg-red-500/[0.04]
                             transition-all duration-500"
                >
                  {/* Corner danger accent */}
                  <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-red-500/[0.06] to-transparent rounded-bl-full pointer-events-none" />

                  {/* Header row: ID + CRITICAL badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <FileWarning className="w-4 h-4 text-red-400/70" />
                      <span className="text-sm font-mono font-bold text-white/80 tracking-wider">
                        {alert.id}
                      </span>
                    </div>

                    {/* Glowing CRITICAL badge */}
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 8px rgba(239,68,68,0.3)',
                          '0 0 16px rgba(239,68,68,0.6)',
                          '0 0 8px rgba(239,68,68,0.3)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                                 bg-red-500/15 border border-red-500/30"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                      <span className="text-[10px] font-mono font-black tracking-[0.15em] text-red-400">
                        {statusLabel(alert.status)}
                      </span>
                    </motion.div>
                  </div>

                  {/* Description preview */}
                  {alert.description && (
                    <p className="text-sm text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                      {alert.description}
                    </p>
                  )}

                  {/* Metadata grid */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-400/60 shrink-0" />
                      <span className="text-xs font-mono text-zinc-400 truncate">{alert.location}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Building2 className="w-3.5 h-3.5 text-orange-400/60 shrink-0" />
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                        {alert.department}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-3.5 h-3.5 text-red-400/60 shrink-0" />
                      <span className="text-xs font-mono text-red-400/80">
                        Breached {formatBreachTime(alert.created_at)}
                      </span>
                    </div>
                  </div>

                  {/* Bottom severity bar */}
                  <div className="mt-5 h-1 w-full rounded-full bg-white/[0.04] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-red-500/80 to-orange-500/60"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.5, delay: 0.2 + index * 0.05, ease: [0.16, 1, 0.3, 1] as const }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
