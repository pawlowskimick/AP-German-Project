"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TopBar from "@/components/navigation/TopBar";
import { STUDENT } from "@/lib/mock-data";
import { getLevelFromXP } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { level, title } = getLevelFromXP(STUDENT.xp);
  const [notifications, setNotifications] = useState({ daily: true, streak: true, leaderboard: false, tips: true });
  const [goals, setGoals] = useState({ flashcards: 50, minutes: 60, vocab: 20 });
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="pt-16">
      <TopBar title="Settings" />
      <div className="p-6 max-w-2xl space-y-6">

        {/* Profile */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 border border-white/5">
          <h2 className="text-white font-semibold mb-4">Profile</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-purple flex items-center justify-center text-2xl font-bold text-white">
              {STUDENT.avatar}
            </div>
            <div>
              <div className="text-white font-bold text-lg">{STUDENT.name}</div>
              <div className="text-gray-400 text-sm">{STUDENT.email}</div>
              <div className="text-purple-400 text-xs mt-0.5">Level {level} · {title}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Display Name</label>
              <input
                defaultValue={STUDENT.name}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-purple-500/50"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Email</label>
              <input
                defaultValue={STUDENT.email}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-purple-500/50"
              />
            </div>
          </div>
        </motion.div>

        {/* Daily Goals */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6 border border-white/5">
          <h2 className="text-white font-semibold mb-4">Daily Goals</h2>
          <div className="space-y-4">
            {[
              { key: "flashcards" as const, icon: "🃏", label: "Flashcards per day", min: 10, max: 200, step: 10 },
              { key: "minutes" as const, icon: "⏱️", label: "Study minutes per day", min: 5, max: 180, step: 5 },
              { key: "vocab" as const, icon: "📚", label: "New words per day", min: 5, max: 50, step: 5 },
            ].map((g) => (
              <div key={g.key}>
                <div className="flex justify-between mb-2">
                  <label className="text-sm text-gray-300 flex items-center gap-2">
                    <span>{g.icon}</span>{g.label}
                  </label>
                  <span className="text-purple-400 font-bold text-sm">{goals[g.key]}</span>
                </div>
                <input
                  type="range"
                  min={g.min}
                  max={g.max}
                  step={g.step}
                  value={goals[g.key]}
                  onChange={(e) => setGoals((prev) => ({ ...prev, [g.key]: Number(e.target.value) }))}
                  className="w-full accent-purple-500"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass rounded-2xl p-6 border border-white/5">
          <h2 className="text-white font-semibold mb-4">Notifications</h2>
          <div className="space-y-3">
            {[
              { key: "daily" as const, label: "Daily study reminder", desc: "Get reminded to study every day" },
              { key: "streak" as const, label: "Streak alerts", desc: "Be notified when your streak is at risk" },
              { key: "leaderboard" as const, label: "Leaderboard updates", desc: "Know when you move up or down" },
              { key: "tips" as const, label: "Grammar tips", desc: "Daily German grammar and vocabulary tips" },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between p-3 rounded-xl bg-white/3">
                <div>
                  <div className="text-white text-sm font-medium">{n.label}</div>
                  <div className="text-gray-600 text-xs">{n.desc}</div>
                </div>
                <button
                  onClick={() => setNotifications((prev) => ({ ...prev, [n.key]: !prev[n.key] }))}
                  className={cn(
                    "w-12 h-6 rounded-full relative transition-all",
                    notifications[n.key] ? "bg-purple-500" : "bg-white/10"
                  )}
                >
                  <motion.div
                    animate={{ x: notifications[n.key] ? 24 : 2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white"
                  />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6 border border-white/5">
          <h2 className="text-white font-semibold mb-4">Your Statistics</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: "Total XP", value: STUDENT.xp.toLocaleString(), icon: "⭐" },
              { label: "Current Streak", value: `${STUDENT.streak} days`, icon: "🔥" },
              { label: "Words Learned", value: STUDENT.wordsLearned, icon: "📚" },
              { label: "Essays Written", value: STUDENT.essaysWritten, icon: "✍️" },
              { label: "Practice Tests", value: STUDENT.practiceTests, icon: "📝" },
              { label: "AP Score Est.", value: `${STUDENT.apScore}/5`, icon: "🎯" },
            ].map((s) => (
              <div key={s.label} className="bg-white/3 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{s.icon}</div>
                <div className="text-white font-bold">{s.value}</div>
                <div className="text-gray-600 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex gap-3">
          <button onClick={save} className="btn-primary flex-1 py-3">
            {saved ? "✓ Saved!" : "Save Changes"}
          </button>
          <button className="btn-ghost px-6 py-3 text-red-400 border-red-500/20 hover:bg-red-500/10">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
