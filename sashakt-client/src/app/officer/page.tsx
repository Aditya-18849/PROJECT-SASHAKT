'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Image as ImageIcon, CheckCircle2, Upload, RefreshCw, Filter } from 'lucide-react';

// Mock data based on your screenshot
const queueData = [
  {
    id: 'TK-1001',
    dept: 'DJB',
    location: 'Dwarka Sector 7',
    status: 'IN_PROGRESS',
    statusColor: 'text-cyan-400',
    accentColor: 'bg-cyan-500',
    desc: 'Hamare area mein 3 din se paani nahi aa raha. Tanker bhi nahi aaya. Bohot pareshani ho rahi hai, bacche aur boodhe log hain ghar mein. Please jaldi fix karo.',
  },
  {
    id: 'TK-1002',
    dept: 'PWD',
    location: 'Moolchand',
    status: 'ASSIGNED',
    statusColor: 'text-orange-400',
    accentColor: 'bg-orange-500',
    desc: 'A large pothole has developed on the Ring Road near Moolchand flyover causing severe traffic congestion and risking two-wheeler accidents. Needs immediate repair.',
  },
  {
    id: 'TK-1003',
    dept: 'MCD',
    location: 'Lajpat Nagar 2',
    status: 'PENDING_VERIFICATION',
    statusColor: 'text-yellow-400',
    accentColor: 'bg-yellow-500',
    desc: 'Garbage collection has not happened for the past week. The local dump is overflowing onto the street.',
  },
  {
    id: 'TK-1004',
    dept: 'DJB',
    location: 'Vasant Kunj C-Block',
    status: 'ASSIGNED',
    statusColor: 'text-cyan-400',
    accentColor: 'bg-cyan-500',
    desc: 'Sewer line is choked and dirty water is flowing backward into the residential street. High health hazard.',
  }
];

export default function ActiveQueuePage() {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#050505] text-white">
      
      {/* Header Section */}
      <header className="px-8 py-8 flex items-start justify-between border-b border-white/5">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight">Task Queue</h1>
            <span className="px-2 py-0.5 rounded border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-[10px] font-mono uppercase tracking-widest">
              Auto-Pushed
            </span>
          </div>
          <p className="text-gray-400 text-sm">Process assigned civic grievances. SLAs are actively monitored.</p>
        </div>
        
        {/* Filter Dropdown */}
        <button className="flex items-center gap-2 px-4 py-2 bg-black/40 border border-white/10 rounded-lg hover:bg-white/5 transition-colors text-sm text-gray-300">
          <Filter className="w-4 h-4" />
          All Priorities
        </button>
      </header>

      {/* Grid Content Section */}
      <div className="p-8 overflow-y-auto">
        <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
          {queueData.map((task, index) => (
            <motion.div 
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-colors group shadow-lg"
            >
              {/* Left Accent Bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${task.accentColor} opacity-70 group-hover:opacity-100 transition-opacity`} />
              
              <div className="p-5 flex flex-col h-full pl-6">
                
                {/* Card Top: Dept & ID */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-bold ${task.statusColor}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    {task.dept}
                  </div>
                  <span className="text-xs font-mono text-gray-500">{task.id}</span>
                </div>

                {/* Evidence Placeholder */}
                <div className="w-full h-32 bg-white/5 border border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center text-gray-600 mb-4 group-hover:bg-white/10 transition-colors cursor-pointer">
                  <ImageIcon className="w-6 h-6 mb-2 opacity-50" />
                  <span className="text-xs font-medium">Evidence Media</span>
                </div>

                {/* Details */}
                <div className="flex flex-col gap-2 mb-4 flex-1">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <MapPin className="w-4 h-4 text-gray-500 shrink-0" />
                    <span className="truncate">{task.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold mt-1">
                    <span className={`w-2 h-2 rounded-full ${task.accentColor}`} />
                    <span className={task.statusColor}>{task.status}</span>
                  </div>
                  <p className="text-sm text-gray-400 line-clamp-3 mt-2 leading-relaxed">
                    {task.desc}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-2 mt-auto pt-4 border-t border-white/5">
                  <button className="flex items-center justify-center gap-1.5 py-2 px-2 bg-green-500/10 text-green-400 hover:bg-green-500/20 rounded-lg text-xs font-medium transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Progress
                  </button>
                  <button className="flex items-center justify-center gap-1.5 py-2 px-2 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 rounded-lg text-xs font-medium transition-colors">
                    <Upload className="w-3.5 h-3.5" /> Upload
                  </button>
                  <button className="flex items-center justify-center gap-1.5 py-2 px-2 bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 rounded-lg text-xs font-medium transition-colors">
                    <RefreshCw className="w-3.5 h-3.5" /> Re-route
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}