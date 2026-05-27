"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  sub?: string;
  color?: "purple" | "cyan" | "green" | "amber" | "red";
  delay?: number;
}

const colorMap = {
  purple: "text-purple-400",
  cyan: "text-cyan-400",
  green: "text-emerald-400",
  amber: "text-amber-400",
  red: "text-red-400",
};

export default function StatCard({ icon, label, value, sub, color = "purple", delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass rounded-2xl p-5 border border-white/5 hover:border-purple-500/20 card-hover"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        <span className={cn("text-xs font-medium", colorMap[color])}>
          {label}
        </span>
      </div>
      <div className={cn("text-2xl font-black", colorMap[color])}>{value}</div>
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
    </motion.div>
  );
}
