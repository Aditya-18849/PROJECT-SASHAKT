"use client";

import { 
  LayoutDashboard, 
  Map as MapIcon, 
  BarChart3, 
  ShieldCheck, 
  LogOut, 
  Bell,
  Settings
} from 'lucide-react';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function CMOSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('sashakt_token');
    router.push('/');
  };

  return (
    // Added 'h-screen' to ensure the sidebar is locked to the height of the viewport
    <aside className="w-72 fixed inset-y-0 left-0 bg-[#080808] border-r border-white/5 flex flex-col z-50 h-screen">
      
      {/* Header */}
      <div className="h-20 border-b border-white/5 flex items-center px-8 gap-3 shrink-0">
        <div className="p-2 bg-cyan-500/10 rounded-xl border border-cyan-500/30">
          <ShieldCheck className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tighter">SASHAKT</h1>
          <p className="text-[9px] font-mono text-cyan-500/60 tracking-[0.3em] uppercase">Executive</p>
        </div>
      </div>

      {/* Profile Section */}
      <div className="p-8 border-b border-white/5 bg-gradient-to-b from-cyan-500/[0.02] to-transparent shrink-0">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xl font-black text-cyan-400 shadow-2xl">
            CM
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Chief Minister</h2>
            <p className="text-[10px] text-zinc-500 font-mono">NCT of Delhi</p>
          </div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3">
          <div className="flex justify-between text-[10px] font-mono text-zinc-500 mb-1">
            <span>System Integrity</span>
            <span className="text-cyan-400">99.9%</span>
          </div>
          <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
            <div className="w-[99%] h-full bg-cyan-500" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
        <div className="text-[10px] font-mono text-zinc-600 mb-4 px-2 tracking-widest uppercase">Overview</div>
        
        <Link href="/cmo/dashboard" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
          pathname === "/cmo/dashboard" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-zinc-500 hover:text-white hover:bg-white/5"
        )}>
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-sm font-bold">Executive Suite</span>
        </Link>

        <Link href="/cmo/analytics" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
          pathname === "/cmo/analytics" ? "bg-cyan-500/10 text-cyan-400" : "text-zinc-500 hover:text-white"
        )}>
          <BarChart3 className="w-5 h-5" />
          <span className="text-sm font-bold">Department Audit</span>
        </Link>

        <div className="text-[10px] font-mono text-zinc-600 mt-8 mb-4 px-2 tracking-widest uppercase">Intelligence</div>

        <Link href="/cmo/map" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
          pathname === "/cmo/map" ? "bg-white/5 text-white" : "text-zinc-500 hover:text-white hover:bg-white/5"
        )}>
          <MapIcon className="w-5 h-5" />
          <span className="text-sm font-bold">Live Heat Map</span>
        </Link>

        <Link href="/cmo/notifications" className="flex items-center justify-between px-4 py-3 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5" />
            <span className="text-sm font-bold">SLA Alerts</span>
          </div>
          <span className="w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">12</span>
        </Link>
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-white/5 shrink-0">
        <button className="flex items-center gap-3 text-zinc-500 hover:text-white text-sm mb-4 w-full px-2">
          <Settings className="w-4 h-4" /> Settings
        </button>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full bg-red-500/5 text-red-400 border border-red-500/10 hover:bg-red-500 hover:text-white rounded-xl transition-all text-xs font-bold"
        >
          <LogOut className="w-4 h-4" />
          TERMINATE UPLINK
        </button>
      </div>
    </aside>
  );
}