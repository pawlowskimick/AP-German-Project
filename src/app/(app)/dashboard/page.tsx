"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from "recharts";
import TopBar from "@/components/navigation/TopBar";
import StatCard from "@/components/ui/StatCard";
import {
  STUDENT, WEEKLY_ACTIVITY, SKILL_BREAKDOWN, HEATMAP_DATA,
  MONTHLY_PROGRESS, ACHIEVEMENTS, VOCAB_CATEGORIES, WORD_OF_DAY,
} from "@/lib/mock-data";
import { getLevelFromXP } from "@/lib/utils";
import { cn } from "@/lib/utils";

const heatmapColor = (v: number) => {
  if (v === 0) return "rgba(255,255,255,0.04)";
  if (v === 1) return "rgba(139,92,246,0.2)";
  if (v === 2) return "rgba(139,92,246,0.4)";
  if (v === 3) return "rgba(139,92,246,0.65)";
  return "rgba(139,92,246,0.9)";
};

export default function DashboardPage() {
  const [chartType, setChartType] = useState<"minutes" | "xp" | "words">("xp");
  const { level, title, nextLevelXP, progress } = getLevelFromXP(STUDENT.xp);

  const goals = [
    { label: "Flashcards", done: 42, target: 50, icon: "🃏", color: "#8b5cf6" },
    { label: "Practice Qs", done: 8, target: 10, icon: "📝", color: "#06b6d4" },
    { label: "Vocab", done: 18, target: 20, icon: "📖", color: "#10b981" },
    { label: "Study mins", done: 42, target: 60, icon: "⏱️", color: "#f59e0b" },
  ];

  return (
    <div className="pt-16">
      <TopBar title="Dashboard" />
      <div className="p-6 space-y-6">

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon="🔥" label="Day Streak" value={`${STUDENT.streak} days`} sub="Personal best: 30" color="amber" delay={0} />
          <StatCard icon="⭐" label="Total XP" value={STUDENT.xp.toLocaleString()} sub={`Lv.${level} ${title}`} color="purple" delay={0.05} />
          <StatCard icon="📚" label="Words Learned" value={STUDENT.wordsLearned} sub="847 / 1000 goal" color="cyan" delay={0.1} />
          <StatCard icon="🎯" label="AP Score Est." value={`${STUDENT.apScore}/5`} sub="↑ +0.4 this month" color="green" delay={0.15} />
        </div>

        {/* Level + XP bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 border border-white/5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-white font-bold">Level {level}</span>
              <span className="text-gray-500 text-sm ml-2">— {title}</span>
            </div>
            <div className="text-sm text-gray-500">{STUDENT.xp.toLocaleString()} / {nextLevelXP.toLocaleString()} XP</div>
          </div>
          <div className="xp-bar">
            <motion.div
              className="xp-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </div>
          <div className="text-xs text-gray-600 mt-1">{nextLevelXP - STUDENT.xp} XP to Level {level + 1}</div>
        </motion.div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Weekly activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="lg:col-span-2 glass rounded-2xl p-5 border border-white/5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Weekly Activity</h3>
              <div className="flex gap-2">
                {(["xp", "minutes", "words"] as const).map((t) => (
                  <button key={t} onClick={() => setChartType(t)}
                    className={cn("text-xs px-3 py-1 rounded-lg transition-all",
                      chartType === t ? "bg-purple-500/30 text-purple-300" : "text-gray-500 hover:text-gray-300"
                    )}>
                    {t === "xp" ? "XP" : t === "minutes" ? "Time" : "Words"}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={WEEKLY_ACTIVITY} barSize={24}>
                <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ background: "rgba(13,17,23,0.95)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 10, color: "#fff", fontSize: 12 }}
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                />
                <Bar dataKey={chartType} fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Skill radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-5 border border-white/5"
          >
            <h3 className="text-white font-semibold mb-2">Skill Breakdown</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={SKILL_BREAKDOWN}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "#6b7280", fontSize: 10 }} />
                <Radar dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* AP Progress + Daily Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* AP score progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="lg:col-span-2 glass rounded-2xl p-5 border border-white/5"
          >
            <h3 className="text-white font-semibold mb-4">AP Score Progress</h3>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={MONTHLY_PROGRESS}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[1, 5]} hide />
                <Tooltip
                  contentStyle={{ background: "rgba(13,17,23,0.95)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 10, color: "#fff", fontSize: 12 }}
                />
                <Area type="monotone" dataKey="apScore" stroke="#8b5cf6" fill="url(#scoreGrad)" strokeWidth={2} dot={{ fill: "#8b5cf6", r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Daily goals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-5 border border-white/5"
          >
            <h3 className="text-white font-semibold mb-4">Today's Goals</h3>
            <div className="space-y-4">
              {goals.map((g) => (
                <div key={g.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-gray-400 flex items-center gap-1.5">
                      <span>{g.icon}</span>{g.label}
                    </span>
                    <span className="text-white font-medium">{g.done}/{g.target}</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (g.done / g.target) * 100)}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      style={{ background: `linear-gradient(90deg, ${g.color}99, ${g.color})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Activity heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="glass rounded-2xl p-5 border border-white/5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Study Activity</h3>
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((v) => (
                <div key={v} className="heatmap-cell" style={{ background: heatmapColor(v) }} />
              ))}
              <span>More</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div className="flex gap-1" style={{ minWidth: 700 }}>
              {Array.from({ length: 53 }, (_, week) => (
                <div key={week} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }, (_, day) => {
                    const cell = HEATMAP_DATA.find((c) => c.week === week && c.day === day);
                    return (
                      <div
                        key={day}
                        className="heatmap-cell"
                        style={{ background: heatmapColor(cell?.value ?? 0) }}
                        title={`Week ${week + 1}, Day ${day + 1}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Achievements + Vocab categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="glass rounded-2xl p-5 border border-white/5"
          >
            <h3 className="text-white font-semibold mb-4">Achievements</h3>
            <div className="grid grid-cols-4 gap-3">
              {ACHIEVEMENTS.map((a) => (
                <div
                  key={a.id}
                  title={`${a.title}: ${a.desc}`}
                  className={cn(
                    "flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all",
                    a.earned ? "bg-purple-500/10 border border-purple-500/20" : "bg-white/3 border border-white/5 opacity-40 grayscale"
                  )}
                >
                  <span className="text-2xl">{a.icon}</span>
                  <span className="text-[9px] text-center text-gray-400 leading-tight">{a.title}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Vocab categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
            className="glass rounded-2xl p-5 border border-white/5"
          >
            <h3 className="text-white font-semibold mb-4">Vocabulary Categories</h3>
            <div className="space-y-3">
              {VOCAB_CATEGORIES.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">{c.name}</span>
                    <span className="text-white">{c.learned}/{c.count}</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(c.learned / c.count) * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      style={{ background: `linear-gradient(90deg, ${c.color}99, ${c.color})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Word of the day */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="glass rounded-2xl p-6 border border-purple-500/20 animate-border"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Word of the Day</div>
              <div className="text-3xl font-black text-white mb-1">{WORD_OF_DAY.word}</div>
              <div className="text-purple-400 font-semibold mb-3">{WORD_OF_DAY.translation}</div>
              <p className="text-gray-400 text-sm italic max-w-xl">{WORD_OF_DAY.example}</p>
              <p className="text-gray-600 text-xs mt-1">{WORD_OF_DAY.exampleTranslation}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="badge bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3">
                {WORD_OF_DAY.type}
              </span>
              <span className="badge bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-3">
                {WORD_OF_DAY.difficulty}
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
