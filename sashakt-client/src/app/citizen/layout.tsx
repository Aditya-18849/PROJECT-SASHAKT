"use client";

import { ReactNode } from "react";
import { ShieldAlert, Home, FileEdit, ClipboardList, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/citizen", label: "Home", icon: Home },
  { href: "/citizen/register", label: "Register Grievance", icon: FileEdit },
  { href: "/citizen/complaints", label: "My Complaints", icon: ClipboardList },
];

export default function CitizenLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/citizen") return pathname === "/citizen";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* ─── Sticky Top Header ─── */}
      <header className="h-14 sm:h-16 border-b border-white/10 bg-black/60 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="p-1.5 sm:p-2 bg-[#00f0ff]/10 rounded-lg border border-[#00f0ff]/30">
            <ShieldAlert className="text-[#00f0ff] w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-wider text-glow">
            SASHAKT
          </h1>
          <span className="hidden sm:inline-block ml-1 px-2 py-0.5 rounded text-[10px] bg-white/10 border border-white/20 text-gray-300 uppercase tracking-widest font-mono">
            Citizen Node
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block text-xs text-gray-500 font-mono">
            v0.1α
          </span>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <User className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ─── Left Sidebar (md+ only) ─── */}
        <aside className="w-60 border-r border-white/10 bg-black/20 hidden md:flex flex-col p-4 gap-2">
          <div className="mb-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-600 font-mono px-3">
              Navigation
            </p>
          </div>
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                    active
                      ? "bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20 shadow-[0_0_15px_rgba(0,240,255,0.08)]"
                      : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto px-3 py-3 rounded-xl bg-white/[0.02] border border-white/5">
            <p className="text-[10px] text-gray-600 font-mono uppercase tracking-wider">
              DNA.CORE System
            </p>
            <p className="text-[10px] text-gray-500 font-mono mt-1">
              Citizen Portal Active
            </p>
          </div>
        </aside>

        {/* ─── Main Content Area ─── */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 pb-20 md:pb-8 relative">
          {/* Ambient cyan glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[300px] sm:h-[400px] bg-[#00f0ff] mix-blend-screen filter blur-[200px] opacity-[0.07] pointer-events-none" />
          <div className="relative z-10">{children}</div>
        </main>
      </div>

      {/* ─── Bottom Mobile Nav (visible below md) ─── */}
      <nav className="flex md:hidden items-center justify-around h-16 border-t border-white/10 bg-black/80 backdrop-blur-xl fixed bottom-0 left-0 right-0 z-50">
        {navLinks.map((link) => {
          const active = isActive(link.href);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
                active
                  ? "text-[#00f0ff]"
                  : "text-gray-500 hover:text-gray-300"
              )}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {active && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.6)]" />
                )}
              </div>
              <span className="text-[10px] font-medium tracking-wide">
                {link.label.split(" ").slice(0, 1).join(" ")}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}