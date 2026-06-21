"use client";

import { motion } from "framer-motion";
import { 
  telemetryStats, 
  departmentPerformance, 
  heatmapPoints, 
  predictiveRisks 
} from "@/data/mock-telemetry";
import { TelemetryCard } from "@/components/cmo/TelemetryCard";

import { DepartmentTable } from "@/components/cmo/DepartmentTable";
import { PredictiveIndicators } from "@/components/cmo/PredictiveIndicators";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const } }
};

export default function CMODashboard() {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-[1600px] mx-auto"
    >
      {/* Top Stats Row */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {telemetryStats.map((stat, i) => (
          <TelemetryCard key={i} stat={stat} />
        ))}
      </motion.div>

      {/* Middle Map Section */}
      <motion.div variants={item}>
       
      </motion.div>

      {/* Bottom Analysis Row */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
        <DepartmentTable departments={departmentPerformance} />
        <PredictiveIndicators risks={predictiveRisks} />
      </motion.div>
    </motion.div>
  );
}
