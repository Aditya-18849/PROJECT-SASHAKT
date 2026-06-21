'use client';

import { motion } from 'framer-motion';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  ArrowUpRight,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import the map to prevent Server-Side Rendering errors
const InteractiveDelhiMap = dynamic(() => import('@/components/cmo/DelhiMap'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950/50">
      <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-cyan-500 font-mono text-xs tracking-widest uppercase animate-pulse">Initializing Spatial Engine...</p>
    </div>
  )
});

const stats = [
  { label: 'Grievance Volume', value: '12,842', trend: '+12%', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { label: 'SLA Compliance', value: '91.4%', trend: '+0.5%', color: 'text-green-400', bg: 'bg-green-500/10' },
  { label: 'Active Breaches', value: '42', trend: '-8%', color: 'text-red-400', bg: 'bg-red-500/10' },
  { label: 'AI Routing Accuracy', value: '94.2%', trend: '+2%', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
];

export default function CMODashboard() {
  return (
    <div className="p-10 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <header className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2 uppercase">Command Center</h1>
          <p className="text-zinc-500 font-mono text-sm uppercase tracking-[0.2em]">SASHAKT Intelligence Feed • Delhi Sector</p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl px-6 py-3 flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Live Population</span>
            <span className="text-sm font-bold">32.1M</span>
          </div>
          <div className="h-8 w-px bg-zinc-800" />
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Active Nodes</span>
            <span className="text-sm font-bold text-cyan-400">1,204</span>
          </div>
        </div>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900/30 border border-white/5 p-6 rounded-3xl group hover:border-white/10 transition-all cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                <Activity className="w-5 h-5" />
              </div>
              <span className={`text-xs font-mono font-bold px-2 py-1 rounded-lg bg-zinc-900 ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-3xl font-black">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Grid: Heat Map + Department Feed */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* LEFT: Live Heat Map */}
        <div className="col-span-8 bg-zinc-900/20 border border-white/5 rounded-[40px] p-8 overflow-hidden relative group">
          <div className="flex items-center justify-between mb-8 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <h2 className="text-xl font-bold uppercase tracking-tight">Spatial Grievance Heatmap</h2>
            </div>
          </div>
          
          <div className="w-full h-[540px] rounded-3xl border border-white/5 overflow-hidden relative z-0">
             <InteractiveDelhiMap />
          </div>
        </div>

        {/* RIGHT: Escalations + Compliance */}
        <div className="col-span-4 flex flex-col gap-6">
          <div className="bg-red-500/5 border border-red-500/20 rounded-[32px] p-6">
            <h3 className="flex items-center gap-2 text-red-400 text-sm font-bold mb-4 uppercase">
              <AlertTriangle className="w-4 h-4" /> Priority Escalations
            </h3>
            <div className="space-y-4">
              {[
                { id: 'TK-1002', area: 'Vasant Kunj', status: 'SLA Breach' },
                { id: 'TK-1104', area: 'Okhla Ph-3', status: 'Critical Fail' },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-red-500/10 rounded-xl border border-red-500/10">
                  <div>
                    <div className="text-xs font-bold text-white">{item.id}</div>
                    <div className="text-[10px] text-red-300/60 font-mono">{item.area}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-red-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-zinc-900/20 border border-white/5 rounded-[40px] p-8">
            <h3 className="text-sm font-bold mb-6 uppercase tracking-wider">Agency Compliance</h3>
            <div className="space-y-8">
              {[
                { name: 'Delhi Jal Board', score: 92, color: 'bg-cyan-500' },
                { name: 'PWD Infrastructure', score: 64, color: 'bg-red-500' },
                { name: 'MCD Waste Mgmt', score: 81, color: 'bg-green-500' },
                { name: 'Power Supply', score: 88, color: 'bg-indigo-500' },
              ].map(dept => (
                <div key={dept.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-zinc-400">{dept.name}</span>
                    <span className="text-xs font-mono font-bold">{dept.score}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${dept.score}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full ${dept.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}