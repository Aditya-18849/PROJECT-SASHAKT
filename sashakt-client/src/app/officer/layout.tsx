import { ReactNode } from "react";
// Removed LayoutDashboard import from here because it belongs in your OfficerSidebar component!
import { OfficerSidebar } from "@/components/officer/OfficerSidebar";

export default function OfficerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <OfficerSidebar />
      <main className="flex-1 ml-72 min-h-screen relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500 mix-blend-screen filter blur-[250px] opacity-[0.05] pointer-events-none" />
        
        {/* REMOVED p-8 so the Command Center Grid can stretch edge-to-edge */}
        <div className="h-full overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}