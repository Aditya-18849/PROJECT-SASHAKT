"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface LocationPickerProps {
  onLocationSelect?: (coords: { x: number; y: number; lat: string; lng: string }) => void;
  className?: string;
}

export function LocationPicker({ onLocationSelect, className }: LocationPickerProps) {
  const [pin, setPin] = useState<{ x: number; y: number } | null>(null);
  const [coords, setCoords] = useState<{ lat: string; lng: string } | null>(null);

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 500;
    const y = ((e.clientY - rect.top) / rect.height) * 400;

    // Map SVG coordinates to approximate Delhi lat/lng range
    // Delhi roughly: lat 28.4 - 28.9, lng 76.8 - 77.4
    const lat = (28.9 - (y / 400) * 0.5).toFixed(4);
    const lng = (76.8 + (x / 500) * 0.6).toFixed(4);

    setPin({ x, y });
    setCoords({ lat, lng });
    onLocationSelect?.({ x, y, lat, lng });
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center gap-2 mb-2">
        <MapPin className="w-4 h-4 text-[#00f0ff]" />
        <span className="text-xs uppercase tracking-wider text-gray-400 font-medium">
          Pin Location on Map
        </span>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/60 backdrop-blur-sm">
        <svg
          viewBox="0 0 500 400"
          className="w-full h-[300px] cursor-crosshair"
          onClick={handleMapClick}
        >
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(0,240,255,0.04)" strokeWidth="0.5" />
            </pattern>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="500" height="400" fill="#050505" />
          <rect width="500" height="400" fill="url(#grid)" />

          {/* Simplified Delhi boundary polygon */}
          <polygon
            points="250,30 310,45 370,70 400,110 420,165 410,220 395,270 370,310 330,345 280,365 230,370 180,355 140,330 110,290 90,240 85,190 95,140 115,100 150,65 200,40"
            className="map-district"
            strokeWidth="1.5"
          />

          {/* Inner district boundaries for detail */}
          <line x1="250" y1="30" x2="250" y2="370" stroke="rgba(0,240,255,0.06)" strokeWidth="0.5" />
          <line x1="85" y1="200" x2="420" y2="200" stroke="rgba(0,240,255,0.06)" strokeWidth="0.5" />
          <circle cx="250" cy="200" r="80" fill="none" stroke="rgba(0,240,255,0.05)" strokeWidth="0.5" strokeDasharray="4 4" />

          {/* District labels */}
          <text x="170" y="140" fontSize="8" fill="rgba(255,255,255,0.15)" fontFamily="monospace">NORTH</text>
          <text x="310" y="140" fontSize="8" fill="rgba(255,255,255,0.15)" fontFamily="monospace">N.EAST</text>
          <text x="140" y="250" fontSize="8" fill="rgba(255,255,255,0.15)" fontFamily="monospace">WEST</text>
          <text x="310" y="250" fontSize="8" fill="rgba(255,255,255,0.15)" fontFamily="monospace">EAST</text>
          <text x="220" y="200" fontSize="8" fill="rgba(255,255,255,0.15)" fontFamily="monospace">CENTRAL</text>
          <text x="200" y="310" fontSize="8" fill="rgba(255,255,255,0.15)" fontFamily="monospace">SOUTH</text>

          {/* Yamuna river representation */}
          <path
            d="M 300,40 Q 320,100 310,160 Q 300,220 320,280 Q 340,340 330,370"
            fill="none"
            stroke="rgba(0,240,255,0.12)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Selected pin */}
          <AnimatePresence>
            {pin && (
              <g>
                {/* Pulse rings */}
                <motion.circle
                  cx={pin.x}
                  cy={pin.y}
                  r="6"
                  fill="none"
                  stroke="#00f0ff"
                  strokeWidth="1"
                  initial={{ r: 6, opacity: 1 }}
                  animate={{ r: 25, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.circle
                  cx={pin.x}
                  cy={pin.y}
                  r="6"
                  fill="none"
                  stroke="#00f0ff"
                  strokeWidth="0.5"
                  initial={{ r: 6, opacity: 0.5 }}
                  animate={{ r: 40, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                />
                {/* Glow circle */}
                <circle cx={pin.x} cy={pin.y} r="20" fill="url(#pinGlow)" />
                {/* Main pin dot */}
                <motion.circle
                  cx={pin.x}
                  cy={pin.y}
                  r="5"
                  fill="#00f0ff"
                  filter="url(#glow)"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                />
                <circle cx={pin.x} cy={pin.y} r="2" fill="white" />
              </g>
            )}
          </AnimatePresence>
        </svg>

        {/* Instruction overlay */}
        {!pin && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MapPin className="w-4 h-4 text-[#00f0ff]" />
              <span className="text-xs text-gray-300">Tap to set location</span>
            </motion.div>
          </div>
        )}
      </div>

      {/* Coordinates display */}
      {coords && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#00f0ff]/5 border border-[#00f0ff]/20"
        >
          <div className="h-2 w-2 rounded-full bg-[#00f0ff] animate-pulse-dot" />
          <span className="text-xs font-mono text-[#00f0ff]">
            {coords.lat}° N, {coords.lng}° E
          </span>
          <span className="text-xs text-gray-500 ml-auto">Delhi NCR</span>
        </motion.div>
      )}
    </div>
  );
}
