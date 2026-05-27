"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TopBar from "@/components/navigation/TopBar";
import { LEADERBOARD } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Period = "weekly" | "monthly" | "alltime";

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<Period>("weekly");

  const multiplier = period === "weekly" ? 1 : period === "monthly" ? 4.2 : 12.8;
  const board = LEADERBOARD.map((s) => ({
    ...s,
    xp: Math.round(s.xp * (period === "alltime" ? 1 : period === "monthly" ? 0.25 : 0.08)),
  })).sort((a, b) => b.xp - a.xp).map((s, i) => ({ ...s, rank: i + 1 }));

  const me = board.find((s) => s.isUser);

  const medalColor = (rank: number) =>
    rank === 1 ? "text-amber-400" : rank === 2 ? "text-gray-300" : rank === 3 ? "text-amber-600" : "text-gray-600";

  const medalEmoji = (rank: number) =>
    rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : null;

  return (
    <div className="pt-16">
      <TopBar title="Leaderboard" />
      <div className="p-6">
        {/* Period tabs */}
        <div className="flex gap-2 mb-6">
          {(["weekly", "monthly", "alltime"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "px-5 py-2 rounded-xl text-sm font-medium transition-all capitalize",
                period === p
                  ? "bg-purple-500/30 text-purple-300 border border-purple-500/40"
                  : "bg-white/5 text-gray-400 border border-white/8 hover:border-purple-500/20"
              )}
            >
              {p === "alltime" ? "All Time" : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        {/* Your position */}
        {me && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-4 border border-purple-500/30 mb-6 flex items-center gap-4"
          >
            <span className="text-purple-400 font-bold text-lg w-8">#{me.rank}</span>
            <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center text-sm font-bold text-white">
              {me.avatar}
            </div>
            <div className="flex-1">
              <div className="text-white font-semibold text-sm">You — {me.name}</div>
              <div className="text-gray-500 text-xs">Lv.{me.level}</div>
            </div>
            <div className="text-right">
              <div className="text-purple-400 font-bold">{me.xp.toLocaleString()} XP</div>
              <div className="text-xs text-gray-600">🔥 {me.streak} day streak</div>
            </div>
          </motion.div>
        )}

        {/* Top 3 podium */}
        <div className="flex items-end justify-center gap-4 mb-8">
          {[board[1], board[0], board[2]].filter(Boolean).map((student, podiumIdx) => {
            const height = podiumIdx === 1 ? "h-28" : podiumIdx === 0 ? "h-20" : "h-16";
            const actualRank = podiumIdx === 1 ? 1 : podiumIdx === 0 ? 2 : 3;
            return (
              <motion.div
                key={student.rank}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: podiumIdx * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="text-2xl">{medalEmoji(actualRank)}</div>
                <div className="w-12 h-12 rounded-xl bg-gradient-purple flex items-center justify-center text-sm font-bold text-white">
                  {student.avatar}
                </div>
                <div className="text-white text-xs font-medium text-center">{student.name.split(" ")[0]}</div>
                <div className="text-purple-400 text-xs">{student.xp.toLocaleString()}</div>
                <div className={cn("w-20 rounded-t-xl flex items-center justify-center", height,
                  actualRank === 1 ? "bg-amber-500/20 border border-amber-500/30" :
                  actualRank === 2 ? "bg-gray-500/20 border border-gray-500/30" :
                  "bg-amber-700/20 border border-amber-700/30"
                )}>
                  <span className={cn("text-2xl font-black", medalColor(actualRank))}>#{actualRank}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full list */}
        <div className="max-w-2xl space-y-2">
          {board.map((student, i) => (
            <motion.div
              key={student.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.4) }}
              className={cn(
                "flex items-center gap-4 p-4 rounded-2xl border transition-all",
                student.isUser
                  ? "glass border-purple-500/30 bg-purple-500/5"
                  : "glass border-white/5 hover:border-white/10"
              )}
            >
              <span className={cn("text-sm font-bold w-8 text-center", medalColor(student.rank))}>
                {medalEmoji(student.rank) ?? `#${student.rank}`}
              </span>

              <div className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold",
                student.isUser ? "bg-gradient-purple text-white" : "bg-white/8 text-gray-300"
              )}>
                {student.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className={cn("text-sm font-semibold truncate", student.isUser ? "text-white" : "text-gray-300")}>
                  {student.name} {student.isUser && <span className="text-purple-400 text-xs">(you)</span>}
                </div>
                <div className="text-xs text-gray-600">Lv.{student.level} · 🔥 {student.streak} days</div>
              </div>

              <div className="text-right">
                <div className="text-white text-sm font-bold">{student.xp.toLocaleString()}</div>
                <div className="text-xs text-gray-600">XP</div>
              </div>

              <div className={cn("text-xs w-8 text-center font-medium",
                student.change > 0 ? "text-emerald-400" : student.change < 0 ? "text-red-400" : "text-gray-600"
              )}>
                {student.change > 0 ? `↑${student.change}` : student.change < 0 ? `↓${Math.abs(student.change)}` : "—"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
