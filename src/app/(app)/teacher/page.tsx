"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import TopBar from "@/components/navigation/TopBar";
import { TEACHER_STUDENTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const CLASS_STATS = [
  { label: "Class Avg. AP", value: "3.6/5", icon: "🎯", color: "text-purple-400" },
  { label: "Total Students", value: "10", icon: "👥", color: "text-cyan-400" },
  { label: "Avg. Streak", value: "15 days", icon: "🔥", color: "text-amber-400" },
  { label: "At Risk", value: "3", icon: "⚠️", color: "text-red-400" },
];

const CHART_DATA = TEACHER_STUDENTS.map((s) => ({
  name: s.name.split(" ")[0],
  score: s.avgScore,
  xp: Math.round(s.xp / 100),
}));

export default function TeacherPage() {
  const [tab, setTab] = useState<"overview" | "students" | "assign">("overview");
  const [filter, setFilter] = useState<"all" | "excellent" | "on-track" | "at-risk">("all");

  const excellent = TEACHER_STUDENTS.filter((s) => s.status === "excellent").length;
  const atRisk = TEACHER_STUDENTS.filter((s) => s.status === "at-risk").length;
  const avgScore = Math.round(TEACHER_STUDENTS.reduce((a, s) => a + s.avgScore, 0) / TEACHER_STUDENTS.length * 10) / 10;

  const statusStyle: Record<string, string> = {
    "on-track": "bg-amber-500/20 text-amber-400 border-amber-500/30",
    "excellent": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "at-risk": "bg-red-500/20 text-red-400 border-red-500/30",
  };

  const filtered = filter === "all" ? TEACHER_STUDENTS : TEACHER_STUDENTS.filter((s) => s.status === filter);

  return (
    <div className="pt-16">
      <TopBar title="Teacher Mode" />
      <div className="p-6">
        {/* Tab bar */}
        <div className="flex gap-2 mb-6">
          {(["overview", "students", "assign"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-5 py-2 rounded-xl text-sm font-medium transition-all capitalize",
                tab === t
                  ? "bg-purple-500/30 text-purple-300 border border-purple-500/40"
                  : "bg-white/5 text-gray-400 border border-white/8 hover:border-purple-500/20"
              )}
            >
              {t === "assign" ? "Assign Work" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="space-y-6 max-w-4xl">
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {CLASS_STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-2xl p-5 border border-white/5"
                >
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className={cn("text-2xl font-black", s.color)}>{s.value}</div>
                  <div className="text-gray-500 text-xs mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Class performance chart */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <h3 className="text-white font-semibold mb-4">Class AP Score Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={CHART_DATA} barSize={24}>
                  <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 5]} hide />
                  <Tooltip
                    contentStyle={{ background: "rgba(13,17,23,0.95)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 10, color: "#fff", fontSize: 12 }}
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    formatter={(val: number) => [`${val}/5`, "AP Score"]}
                  />
                  <Bar dataKey="score" fill="url(#teacherGrad)" radius={[4, 4, 0, 0]} />
                  <defs>
                    <linearGradient id="teacherGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* At-risk callout */}
            {atRisk > 0 && (
              <div className="glass rounded-2xl p-5 border border-red-500/20">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">⚠️</span>
                  <h3 className="text-white font-semibold">{atRisk} students need attention</h3>
                </div>
                <div className="space-y-2">
                  {TEACHER_STUDENTS.filter((s) => s.status === "at-risk").map((s) => (
                    <div key={s.id} className="flex items-center gap-3 text-sm">
                      <div className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center text-xs font-bold text-red-400">
                        {s.avatar}
                      </div>
                      <span className="text-gray-300">{s.name}</span>
                      <span className="text-gray-600">Last active: {s.lastActive}</span>
                      <span className="text-red-400 text-xs">AP: {s.avgScore}/5</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "students" && (
          <div className="max-w-3xl">
            {/* Filter */}
            <div className="flex gap-2 mb-4">
              {(["all", "excellent", "on-track", "at-risk"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-4 py-1.5 rounded-xl text-xs font-medium transition-all capitalize",
                    filter === f
                      ? "bg-purple-500/30 text-purple-300 border border-purple-500/40"
                      : "bg-white/5 text-gray-500 border border-white/8 hover:border-white/15"
                  )}
                >
                  {f === "at-risk" ? "At Risk" : f.charAt(0).toUpperCase() + f.slice(1)}
                  {f !== "all" && (
                    <span className="ml-1 opacity-60">
                      ({TEACHER_STUDENTS.filter((s) => s.status === f).length})
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filtered.map((student, i) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center text-sm font-bold text-gray-300">
                      {student.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-semibold text-sm">{student.name}</span>
                        <span className={cn("badge px-2 text-[10px]", statusStyle[student.status])}>
                          {student.status}
                        </span>
                      </div>
                      <div className="text-gray-600 text-xs">Last active: {student.lastActive}</div>
                    </div>
                    <div className="flex gap-6 text-center text-sm">
                      <div>
                        <div className="text-white font-bold">{student.avgScore}/5</div>
                        <div className="text-gray-600 text-xs">AP Score</div>
                      </div>
                      <div>
                        <div className="text-purple-400 font-bold">{student.xp.toLocaleString()}</div>
                        <div className="text-gray-600 text-xs">XP</div>
                      </div>
                      <div>
                        <div className="text-amber-400 font-bold">🔥{student.streak}</div>
                        <div className="text-gray-600 text-xs">Streak</div>
                      </div>
                      <div>
                        <div className="text-cyan-400 font-bold">{student.wordsLearned}</div>
                        <div className="text-gray-600 text-xs">Words</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {tab === "assign" && (
          <div className="max-w-xl">
            <div className="glass rounded-2xl p-6 border border-white/5 space-y-4">
              <h3 className="text-white font-semibold">Assign Homework</h3>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Assignment Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none">
                  <option value="flashcards">Flashcard Deck</option>
                  <option value="practice">Practice Test</option>
                  <option value="essay">Essay Prompt</option>
                  <option value="grammar">Grammar Lesson</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Due Date</label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-purple-500/50" />
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Instructions (optional)</label>
                <textarea
                  rows={3}
                  placeholder="Add any specific instructions for your students..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none resize-none focus:border-purple-500/50 placeholder:text-gray-700"
                />
              </div>

              <button className="btn-primary w-full py-3">Send Assignment</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
