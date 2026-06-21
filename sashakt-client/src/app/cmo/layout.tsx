// src/app/cmo/layout.tsx
"use client";

import { ReactNode } from "react";
import { ShieldAlert, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { LiveClock } from "@/components/cmo/LiveClock";
import { CMOSidebar } from "@/components/cmo/CMOsidebar"; // <-- Import the Sidebar

export default function CMOLayout({ children }: { children: ReactNode }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('sashakt_token');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex font-sans overflow-hidden selection:bg-fuchsia-500/30">
      
      {/* 1. The Left Sidebar */}
      <CMOSidebar />

      {/* 2. Main Content Wrapper (Shifted right by 72 to account for sidebar) */}
      <div className="flex-1 flex flex-col ml-72 relative min-h-screen">
        
        {/* Top Command Bar */}
        <header className="h-16 bg-black/60 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <div className="p-1.5 bg-fuchsia-500/10 rounded-lg border border-fuchsia-500/30 shadow-[0_0_15px_rgba(217,70,239,0.2)]">
              <ShieldAlert className="w-5 h-5 text-fuchsia-400" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-widest uppercase text-white flex items-center gap-2">
                DNA.CORE <span className="text-xs font-mono text-fuchsia-400 border border-fuchsia-500/30 bg-fuchsia-500/10 px-1.5 py-0.5 rounded">v2.0</span>
              </h1>
            </div>
            <div className="h-6 w-px bg-white/20 mx-2" />
            <span className="text-sm tracking-widest text-gray-400 uppercase font-medium">CMO Command Center</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/5">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse"></span>
              <span className="text-xs font-mono text-green-400 tracking-wider">ALL SYSTEMS NOMINAL</span>
            </div>
            <div className="h-6 w-px bg-white/20" />
            <LiveClock />
            <div className="h-6 w-px bg-white/20" />
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-all text-xs font-bold font-mono tracking-widest"
            >
              <LogOut className="w-4 h-4" />
              DISCONNECT
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 p-6 relative overflow-y-auto">
          {/* Deep ambient background glows */}
          <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-fuchsia-600 mix-blend-screen filter blur-[350px] opacity-[0.03] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#00f0ff] mix-blend-screen filter blur-[300px] opacity-[0.03] pointer-events-none" />
          
          {children}
        </main>
      </div>
    </div>
  );
}