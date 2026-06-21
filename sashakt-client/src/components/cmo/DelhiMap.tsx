// src/components/cmo/DelhiMap.tsx
"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// ─── Types ────────────────────────────────────────────────────
export interface MapHotspot {
  id: string | number;
  pos: [number, number];
  name: string;
  dept: string;
  status: string;
  color: string;
  radius: number;
}

interface DelhiMapProps {
  hotspots?: MapHotspot[];
}

// Default mock hotspot data for Delhi (used when no prop is provided)
const defaultHotspots: MapHotspot[] = [
  { id: 1, pos: [28.5823, 77.0500], name: "Dwarka Sector 7", dept: "Delhi Jal Board", status: "Critical Pipeline Burst", color: "#ef4444", radius: 15 },
  { id: 2, pos: [28.5245, 77.1855], name: "Vasant Kunj", dept: "PWD Infrastructure", status: "Road Cave-in", color: "#ef4444", radius: 12 },
  { id: 3, pos: [28.5677, 77.2433], name: "Lajpat Nagar", dept: "MCD Waste", status: "Overflowing Dump", color: "#eab308", radius: 8 },
  { id: 4, pos: [28.7041, 77.1025], name: "Rohini", dept: "Power Supply", status: "Transformer Outage", color: "#06b6d4", radius: 10 }
];

export default function DelhiMap({ hotspots }: DelhiMapProps) {
  const spots = hotspots ?? defaultHotspots;

  return (
    <MapContainer 
      center={[28.6139, 77.2090]} // Centered exactly on Delhi
      zoom={11} 
      style={{ height: '100%', width: '100%', zIndex: 0 }} 
      zoomControl={false}
    >
      {/* Dark Mode Base Map */}
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />
      
      {/* Render Active Grievance Hotspots */}
      {spots.map(spot => (
        <CircleMarker
          key={spot.id}
          center={spot.pos as [number, number]}
          radius={spot.radius}
          pathOptions={{ 
            color: spot.color, 
            fillColor: spot.color, 
            fillOpacity: 0.4,
            weight: 2
          }}
        >
          <Popup>
            <div className="font-sans">
              <div className="font-bold text-sm mb-1">{spot.name}</div>
              <div className="text-xs text-gray-600 mb-1 font-mono uppercase">{spot.dept}</div>
              <div className="text-xs font-bold" style={{ color: spot.color }}>{spot.status}</div>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}