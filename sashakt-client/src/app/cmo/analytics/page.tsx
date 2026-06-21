'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useLiveData } from '@/hooks/useLiveData';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Inbox,
  RefreshCw,
  TrendingUp,
  Activity,
  Layers,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────
interface DepartmentAudit {
  department: string;
  total_grievances: number;
  resolved: number;
  resolution_rate: number;
}

interface AuditResponse {
  success: boolean;
  data: DepartmentAudit[];
}

// ─── Framer Motion Variants ──────────────────────────────────

/** Ultra-slow continuous levitation for each card */
const levitate = (delay: number) => ({
  y: [0, -6, 0, 4, 0],
  transition: {
    duration: 8 + delay * 0.5,
    repeat: Infinity,
    ease: 'easeInOut' as const,
  },
});

/** Stagger container for grid items */
const gridContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const gridItem = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

/** Breathing animation for the background orbs */
const orbBreathe = (baseScale: number, duration: number) => ({
  scale: [baseScale, baseScale * 1.15, baseScale],
  opacity: [0.035, 0.06, 0.035],
  transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
});

/** Floating loading orb animation */
const loadingOrb = {
  scale: [1, 1.3, 1],
  opacity: [0.4, 0.8, 0.4],
  boxShadow: [
    '0 0 40px rgba(217,70,239,0.3)',
    '0 0 80px rgba(217,70,239,0.6)',
    '0 0 40px rgba(217,70,239,0.3)',
  ],
  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
};

// ─── Helper: Resolution Rate Color ──────────────────────────
function rateColor(rate: number): string {
  if (rate >= 80) return 'text-emerald-400';
  if (rate >= 50) return 'text-amber-400';
  return 'text-rose-400';
}

function rateBarGradient(rate: number): string {
  if (rate >= 80) return 'from-emerald-500/80 to-emerald-400/40';
  if (rate >= 50) return 'from-amber-500/80 to-amber-400/40';
  return 'from-rose-500/80 to-rose-400/40';
}

function rateGlow(rate: number): string {
  if (rate >= 80) return 'shadow-[0_0_20px_rgba(52,211,153,0.25)]';
  if (rate >= 50) return 'shadow-[0_0_20px_rgba(251,191,36,0.25)]';
  return 'shadow-[0_0_20px_rgba(244,63,94,0.25)]';
}

// ─── Component ───────────────────────────────────────────────
export default function DepartmentAuditPage() {
  const { data: auditResponse, loading, error, refetch } = useLiveData<AuditResponse>('/grievance/audit');
  const departments = auditResponse?.data ?? [];

  // ── Aggregate Stats ──
  const totalVolume = departments.reduce((s, d) => s + Number(d.total_grievances), 0);
  const totalResolved = departments.reduce((s, d) => s + Number(d.resolved), 0);
  const avgRate =
    departments.length > 0
      ? Math.round(departments.reduce((s, d) => s + Number(d.resolution_rate), 0) / departments.length)
      : 0;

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

      {/* ── Content Layer ── */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-2">
        {/* ── Page Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20">
              <BarChart3 className="w-6 h-6 text-fuchsia-400" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
                Department Audit
              </h1>
              <p className="text-sm text-zinc-500 font-mono tracking-wider mt-0.5">
                REAL-TIME RESOLUTION TELEMETRY
              </p>
            </div>
          </div>

          {/* Refresh control */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-2 text-xs text-zinc-600 font-mono">
              <Activity className="w-3.5 h-3.5 text-fuchsia-500/60" />
              <span>LIVE DEPARTMENTAL PERFORMANCE MATRIX</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={refetch}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold font-mono tracking-widest
                         bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl
                         text-zinc-400 hover:text-white hover:border-fuchsia-500/30
                         transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              REFRESH
            </motion.button>
          </div>
        </motion.div>

        {/* ── Loading State ── */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-6"
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500"
                animate={loadingOrb}
              />
              <motion.p
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-sm font-mono text-zinc-500 tracking-[0.3em] uppercase"
              >
                Acquiring telemetry…
              </motion.p>
            </motion.div>
          )}

          {/* ── Error State ── */}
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
                    <h2 className="text-lg font-bold text-rose-300 mb-1">Connection Failed</h2>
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

          {/* ── Empty State ── */}
          {!loading && !error && departments.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-5"
            >
              <div className="p-5 rounded-2xl bg-white/[0.02] backdrop-blur-3xl border border-white/10">
                <Inbox className="w-10 h-10 text-zinc-600" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-zinc-400">No Departments Found</p>
                <p className="text-sm text-zinc-600 font-mono mt-1">
                  The audit database returned an empty dataset.
                </p>
              </div>
            </motion.div>
          )}

          {/* ── Success State ── */}
          {!loading && !error && departments.length > 0 && (
            <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* ── Summary Strip ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
              >
                {[
                  {
                    label: 'TOTAL VOLUME',
                    value: totalVolume.toLocaleString(),
                    icon: <Layers className="w-5 h-5 text-fuchsia-400" />,
                    accent: 'border-fuchsia-500/20',
                  },
                  {
                    label: 'RESOLVED',
                    value: totalResolved.toLocaleString(),
                    icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
                    accent: 'border-emerald-500/20',
                  },
                  {
                    label: 'AVG RESOLUTION',
                    value: `${avgRate}%`,
                    icon: <TrendingUp className="w-5 h-5 text-cyan-400" />,
                    accent: 'border-cyan-500/20',
                  },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    animate={levitate(i)}
                    className={`bg-white/[0.02] backdrop-blur-3xl border ${stat.accent} rounded-2xl p-5
                               flex items-center gap-4 shadow-[0_8px_32px_rgba(0,0,0,0.3)]`}
                  >
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
                      {stat.icon}
                    </div>
                    <div>
                      <p className="text-2xl font-black tracking-tight text-white">{stat.value}</p>
                      <p className="text-[10px] font-mono text-zinc-500 tracking-[0.2em] mt-0.5">
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* ── Department Performance Grid ── */}
              <motion.div
                variants={gridContainer}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {departments.map((dept, index) => {
                  const rate = Number(dept.resolution_rate) || 0;
                  const volume = Number(dept.total_grievances);
                  const resolved = Number(dept.resolved);

                  return (
                    <motion.div
                      key={dept.department}
                      variants={gridItem}
                      animate={levitate(index)}
                      className={`group relative bg-white/[0.02] backdrop-blur-3xl
                                 border border-white/[0.06] rounded-2xl p-6
                                 hover:border-white/[0.12] hover:bg-white/[0.035]
                                 transition-colors duration-500 overflow-hidden
                                 shadow-[0_8px_32px_rgba(0,0,0,0.4)] ${rateGlow(rate)}`}
                    >
                      {/* Subtle corner accent */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-fuchsia-500/[0.04] to-transparent rounded-bl-full pointer-events-none" />

                      {/* Department Name */}
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="text-base font-bold tracking-wide text-white/90 uppercase truncate pr-2">
                          {dept.department}
                        </h3>
                        <div className={`text-xs font-mono font-bold ${rateColor(rate)} px-2 py-1 rounded-lg bg-white/[0.04]`}>
                          {rate}%
                        </div>
                      </div>

                      {/* Stats Row */}
                      <div className="grid grid-cols-2 gap-4 mb-5">
                        <div>
                          <p className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] mb-1">VOLUME</p>
                          <p className="text-2xl font-black text-white/80">{volume.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] mb-1">CLEARED</p>
                          <p className="text-2xl font-black text-emerald-400/80">{resolved.toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Progress Bar — Resolution Rate */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-[10px] font-mono text-zinc-600 tracking-[0.2em]">
                            RESOLUTION RATE
                          </p>
                          <p className={`text-xs font-mono font-bold ${rateColor(rate)}`}>{rate}%</p>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/[0.04] overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full bg-gradient-to-r ${rateBarGradient(rate)}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(rate, 100)}%` }}
                            transition={{ duration: 1.2, delay: 0.3 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}