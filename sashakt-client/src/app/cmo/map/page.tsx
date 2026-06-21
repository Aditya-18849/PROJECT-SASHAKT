'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useLiveData } from '@/hooks/useLiveData';
import {
  AlertTriangle,
  Globe2,
  Inbox,
  RefreshCw,
  Activity,
  MapPin,
  Layers,
  Radio,
} from 'lucide-react';
import type { MapHotspot } from '@/components/cmo/DelhiMap';

// ─── Dynamic import: Leaflet breaks SSR ──────────────────────
const DelhiMap = dynamic(() => import('@/components/cmo/DelhiMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <motion.div
        className="w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.8, 0.4],
          boxShadow: [
            '0 0 40px rgba(217,70,239,0.3)',
            '0 0 80px rgba(217,70,239,0.6)',
            '0 0 40px rgba(217,70,239,0.3)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  ),
});

// ─── Types ────────────────────────────────────────────────────
interface GrievanceMapItem {
  id: string;
  department: string;
  status: string;
  location: string;
}

interface MapDataResponse {
  success: boolean;
  data: GrievanceMapItem[];
}

// ─── Known Delhi Location → Coordinate Mapping ──────────────
// Since the grievances table stores location as text (VARCHAR),
// we resolve known area names to coordinates for map plotting.
const DELHI_COORDS: Record<string, [number, number]> = {
  'dwarka':           [28.5823, 77.0500],
  'dwarka sector 7':  [28.5823, 77.0500],
  'vasant kunj':      [28.5245, 77.1855],
  'lajpat nagar':     [28.5677, 77.2433],
  'rohini':           [28.7041, 77.1025],
  'connaught place':  [28.6315, 77.2167],
  'karol bagh':       [28.6519, 77.1905],
  'chandni chowk':    [28.6506, 77.2301],
  'saket':            [28.5244, 77.2066],
  'janakpuri':        [28.6219, 77.0862],
  'pitampura':        [28.6997, 77.1319],
  'mayur vihar':      [28.5930, 77.2957],
  'nehru place':      [28.5491, 77.2533],
  'rajouri garden':   [28.6492, 77.1212],
  'defence colony':   [28.5733, 77.2315],
  'greater kailash':  [28.5400, 77.2436],
  'hauz khas':        [28.5494, 77.2001],
  'south extension':  [28.5764, 77.2218],
  'green park':       [28.5596, 77.2066],
  'model town':       [28.7153, 77.1926],
  'civil lines':     [28.6812, 77.2244],
  'sadar bazaar':     [28.6559, 77.2126],
  'shahdara':         [28.6731, 77.2894],
  'laxmi nagar':      [28.6305, 77.2770],
  'preet vihar':      [28.6378, 77.2909],
  'east of kailash':  [28.5568, 77.2497],
  'okhla':            [28.5309, 77.2710],
  'tilak nagar':      [28.6401, 77.0984],
  'patel nagar':      [28.6516, 77.1648],
  'moti nagar':       [28.6578, 77.1462],
  'new delhi':        [28.6139, 77.2090],
  'delhi':            [28.6139, 77.2090],
};

function resolveCoordinates(location: string): [number, number] | null {
  const normalized = location.toLowerCase().trim();

  // Direct match
  if (DELHI_COORDS[normalized]) return DELHI_COORDS[normalized];

  // Partial match — check if any known key is contained in the location string
  for (const [key, coords] of Object.entries(DELHI_COORDS)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return coords;
    }
  }

  return null;
}

// ─── Status → Visual Mapping ─────────────────────────────────
function statusToColor(status: string): string {
  const s = status.toUpperCase();
  if (s.includes('ESCALATED') || s.includes('CRITICAL')) return '#ef4444';
  if (s.includes('IN_PROGRESS') || s.includes('PENDING')) return '#eab308';
  if (s.includes('REGISTERED')) return '#06b6d4';
  return '#a855f7';
}

function statusToRadius(status: string): number {
  const s = status.toUpperCase();
  if (s.includes('ESCALATED') || s.includes('CRITICAL')) return 14;
  if (s.includes('IN_PROGRESS')) return 10;
  return 8;
}

// ─── Framer Motion Variants ──────────────────────────────────
const orbBreathe = (baseScale: number, duration: number) => ({
  scale: [baseScale, baseScale * 1.15, baseScale],
  opacity: [0.035, 0.06, 0.035],
  transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
});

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

// ─── Component ───────────────────────────────────────────────
export default function SpatialMapPage() {
  const { data: mapResponse, loading, error, refetch } = useLiveData<MapDataResponse>('/grievance/map-data');
  const items = mapResponse?.data ?? [];
  const rawCount = items.length;

  // Derive hotspots from raw data — recalculates silently on each poll update
  const hotspots = useMemo(() => {
    const raw = items.map((item) => {
      const coords = resolveCoordinates(item.location);
      if (!coords) return null;
      return {
        id: item.id as string | number,
        pos: coords,
        name: item.location,
        dept: item.department,
        status: item.status,
        color: statusToColor(item.status),
        radius: statusToRadius(item.status),
      };
    });
    return raw.filter((h): h is MapHotspot => h !== null);
  }, [items]);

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
              <Globe2 className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
                Spatial Intelligence Map
              </h1>
              <p className="text-sm text-zinc-500 font-mono tracking-wider mt-0.5">
                LIVE GEOSPATIAL GRIEVANCE HEATMAP
              </p>
            </div>
          </div>

          {/* Controls bar */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-600 font-mono">
                <Activity className="w-3.5 h-3.5 text-cyan-500/60" />
                <span>DELHI NCR ACTIVE HOTSPOTS</span>
              </div>

              {!loading && !error && (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/10">
                    <MapPin className="w-3 h-3 text-fuchsia-400" />
                    <span className="text-xs font-mono text-zinc-400">
                      <span className="text-white font-bold">{hotspots.length}</span> plotted
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/10">
                    <Layers className="w-3 h-3 text-cyan-400" />
                    <span className="text-xs font-mono text-zinc-400">
                      <span className="text-white font-bold">{rawCount}</span> active
                    </span>
                  </div>
                  {rawCount > hotspots.length && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/[0.06] border border-amber-500/20">
                      <Radio className="w-3 h-3 text-amber-400" />
                      <span className="text-xs font-mono text-amber-400">
                        {rawCount - hotspots.length} unresolved coords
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

        {/* ── Main Map Area ── */}
        <AnimatePresence mode="wait">
          {/* Loading */}
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-6"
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
                Acquiring spatial data…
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
                    <h2 className="text-lg font-bold text-rose-300 mb-1">Spatial Feed Disrupted</h2>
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
          {!loading && !error && hotspots.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-5"
            >
              <div className="p-5 rounded-2xl bg-white/[0.02] backdrop-blur-3xl border border-white/10">
                <Inbox className="w-10 h-10 text-zinc-600" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-zinc-400">No Active Hotspots</p>
                <p className="text-sm text-zinc-600 font-mono mt-1">
                  All grievances are either resolved or have no mappable coordinates.
                </p>
              </div>
            </motion.div>
          )}

          {/* Success — The Floating Map */}
          {!loading && !error && hotspots.length > 0 && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: [0, -5, 0],
              }}
              transition={{
                opacity: { duration: 0.6 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="flex-1 min-h-0 mb-6 rounded-2xl overflow-hidden
                         bg-white/[0.02] backdrop-blur-3xl
                         border border-white/10
                         shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]"
            >
              <DelhiMap hotspots={hotspots} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
