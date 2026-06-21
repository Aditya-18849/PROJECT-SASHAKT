"use client";

import { LayoutDashboard, Inbox, Archive, ShieldAlert, LogOut } from 'lucide-react';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; // Added useRouter for logout
import { mockOfficer } from "@/data/mock-officers";
import { cn } from "@/lib/utils";

export function OfficerSidebar() {
  const pathname = usePathname();
  const router = useRouter(); // Hook to handle redirection

  // The actual logout function
  const handleLogout = () => {
    localStorage.removeItem('sashakt_token');
    router.push('/');
  };

  return (
    <aside className="w-72 fixed inset-y-0 left-0 bg-black/40 backdrop-blur-xl border-r border-white/10 flex flex-col z-50">
      {/* Header */}
      <div className="h-16 border-b border-white/10 flex items-center px-6 gap-3 shrink-0">
        <div className="p-1.5 bg-indigo-500/10 rounded-lg border border-indigo-500/30">
          <ShieldAlert className="w-5 h-5 text-indigo-400" />
        </div>
        <h1 className="text-xl font-bold tracking-wide">SASHAKT</h1>
        <span className="ml-auto px-2 py-0.5 rounded text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 uppercase tracking-widest">
          Field Ops
        </span>
      </div>

      {/* Profile Section */}
      <div className="p-6 border-b border-white/10 text-center flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(99,102,241,0.15)] relative">
          <span className="text-2xl font-bold text-indigo-300">{mockOfficer.avatar}</span>
          <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-black rounded-full"></div>
        </div>
        <h2 className="text-lg font-bold text-white mb-1">{mockOfficer.name}</h2>
        <p className="text-xs text-gray-400 mb-3">{mockOfficer.role}</p>
        <div className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
          {mockOfficer.departmentCode} — {mockOfficer.department}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-px bg-white/10 border-b border-white/10">
        <div className="bg-black/40 p-3 text-center">
          <div className="text-xs text-gray-500 mb-1">Resolved</div>
          <div className="text-lg font-bold text-green-400">{mockOfficer.stats.resolved}</div>
        </div>
        <div className="bg-black/40 p-3 text-center">
          <div className="text-xs text-gray-500 mb-1">Pending</div>
          <div className="text-lg font-bold text-amber-400">{mockOfficer.stats.pending}</div>
        </div>
        <div className="bg-black/40 p-3 text-center">
          <div className="text-xs text-gray-500 mb-1">SLA %</div>
          <div className="text-lg font-bold text-[#00f0ff]">{mockOfficer.stats.slaCompliance}%</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <div className="text-xs font-mono text-gray-500 mb-4 px-2 tracking-wider">TASKS</div>
        
        {/* NEW: Dashboard Button */}
        <Link href="/officer/dashboard" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative overflow-hidden group",
          pathname === "/officer/dashboard" 
            ? "bg-indigo-500/10 text-indigo-300" 
            : "text-gray-400 hover:text-white hover:bg-white/5"
        )}>
          {pathname === "/officer/dashboard" && (
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
          )}
          <LayoutDashboard className={cn("w-5 h-5", pathname === "/officer/dashboard" ? "text-indigo-400" : "group-hover:text-white")} />
          <span className="font-medium">Dashboard</span>
        </Link>

        {/* Existing: Active Queue */}
        <Link href="/officer" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative overflow-hidden group",
          pathname === "/officer" 
            ? "bg-indigo-500/10 text-indigo-300" 
            : "text-gray-400 hover:text-white hover:bg-white/5"
        )}>
          {pathname === "/officer" && (
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
          )}
          <Inbox className={cn("w-5 h-5", pathname === "/officer" ? "text-indigo-400" : "group-hover:text-white")} />
          <span className="font-medium">Active Queue</span>
          <span className="ml-auto bg-indigo-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {mockOfficer.stats.pending}
          </span>
        </Link>

        {/* Existing: History */}
        <Link href="/officer/history" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative overflow-hidden group",
          pathname === "/officer/history" 
            ? "bg-indigo-500/10 text-indigo-300" 
            : "text-gray-400 hover:text-white hover:bg-white/5"
        )}>
          {pathname === "/officer/history" && (
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
          )}
          <Archive className={cn("w-5 h-5", pathname === "/officer/history" ? "text-indigo-400" : "group-hover:text-white")} />
          <span className="font-medium">History</span>
        </Link>
      </nav>

      {/* Footer */}
      <div className="p-4 mt-auto border-t border-white/10">
        <button 
          onClick={handleLogout} // Trigger the logout function here
          className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-colors text-sm font-medium"
        >
          <LogOut className="w-4 h-4" />
          Secure Logout
        </button>
      </div>
    </aside>
  );
}