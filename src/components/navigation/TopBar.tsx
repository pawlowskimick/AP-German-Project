"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STUDENT, WORD_OF_DAY } from "@/lib/mock-data";

export default function TopBar({ title }: { title: string }) {
  const [showWord, setShowWord] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="fixed top-0 left-64 right-0 z-30 glass border-b border-white/5 h-16 flex items-center justify-between px-6">
      <h1 className="text-white font-bold text-lg">{title}</h1>

      <div className="flex items-center gap-3">
        {/* Word of the day button */}
        <button
          onClick={() => setShowWord(!showWord)}
          className="relative hidden md:flex items-center gap-2 bg-white/5 hover:bg-white/8 border border-white/8 rounded-xl px-3 py-1.5 text-sm text-gray-300 transition-all"
        >
          <span>💡</span>
          <span>Word of the Day</span>
        </button>

        {/* Streak chip */}
        <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-1.5">
          <span className="flicker text-sm">🔥</span>
          <span className="text-amber-400 font-bold text-sm">{STUDENT.streak}</span>
        </div>

        {/* XP chip */}
        <div className="flex items-center gap-1.5 bg-purple-500/10 border border-purple-500/20 rounded-xl px-3 py-1.5">
          <span className="text-sm">⭐</span>
          <span className="text-purple-400 font-bold text-sm">{STUDENT.xp.toLocaleString()}</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/8 border border-white/8 flex items-center justify-center text-gray-400 hover:text-white transition-all relative"
          >
            🔔
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-500 text-white text-[9px] flex items-center justify-center font-bold">
              3
            </span>
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className="absolute right-0 top-12 w-72 glass rounded-2xl border border-white/10 shadow-xl overflow-hidden"
              >
                <div className="p-3 border-b border-white/5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Notifications
                </div>
                {[
                  { icon: "🔥", text: "23-day streak! Keep it up!", time: "Now", color: "text-amber-400" },
                  { icon: "🏆", text: "You moved up to rank #7!", time: "1h ago", color: "text-purple-400" },
                  { icon: "📚", text: "New flashcard deck available", time: "3h ago", color: "text-cyan-400" },
                ].map((n, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 hover:bg-white/3 transition-colors">
                    <span className={`text-lg ${n.color}`}>{n.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white">{n.text}</div>
                      <div className="text-xs text-gray-600">{n.time}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-purple flex items-center justify-center text-sm font-bold text-white cursor-pointer">
          {STUDENT.avatar}
        </div>
      </div>

      {/* Word of the Day dropdown */}
      <AnimatePresence>
        {showWord && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-20 right-40 w-80 glass rounded-2xl border border-purple-500/20 p-5 shadow-2xl shadow-purple-500/10"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="badge bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2">
                {WORD_OF_DAY.type}
              </span>
              <span className="text-xs text-gray-500">{WORD_OF_DAY.apTheme}</span>
            </div>
            <div className="word-reveal">
              <div className="text-2xl font-bold text-white mb-1">{WORD_OF_DAY.word}</div>
              <div className="text-purple-400 font-medium mb-3">{WORD_OF_DAY.translation}</div>
              <div className="text-sm text-gray-400 italic mb-1">{WORD_OF_DAY.example}</div>
              <div className="text-xs text-gray-600">{WORD_OF_DAY.exampleTranslation}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
