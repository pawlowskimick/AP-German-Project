"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from "framer-motion";
import TopBar from "@/components/navigation/TopBar";
import { FLASHCARDS, VOCAB_CATEGORIES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Category = "All" | "AP Themes" | "Grammar" | "Idioms" | "Cultural" | "Hard Words";

export default function FlashcardsPage() {
  const [category, setCategory] = useState<Category>("All");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [unknown, setUnknown] = useState(0);
  const [swipeDir, setSwipeDir] = useState<"left" | "right" | null>(null);
  const [showStats, setShowStats] = useState(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const cards = category === "All" ? FLASHCARDS : FLASHCARDS.filter((c) => c.category === category);
  const card = cards[index];
  const done = index >= cards.length;

  const next = useCallback((dir: "left" | "right") => {
    if (dir === "right") setKnown((k) => k + 1);
    else setUnknown((u) => u + 1);
    setSwipeDir(dir);
    setTimeout(() => {
      setFlipped(false);
      setIndex((i) => i + 1);
      setSwipeDir(null);
      x.set(0);
    }, 280);
  }, [x]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 80) next("right");
    else if (info.offset.x < -80) next("left");
  };

  const reset = () => {
    setIndex(0);
    setKnown(0);
    setUnknown(0);
    setFlipped(false);
  };

  const categories: Category[] = ["All", "AP Themes", "Grammar", "Idioms", "Cultural", "Hard Words"];

  return (
    <div className="pt-16">
      <TopBar title="Flashcards" />
      <div className="p-6">
        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => { setCategory(c); reset(); }}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                category === c
                  ? "bg-purple-500/30 text-purple-300 border border-purple-500/40"
                  : "bg-white/5 text-gray-400 border border-white/8 hover:border-purple-500/20 hover:text-gray-300"
              )}
            >
              {c}
              {c !== "All" && (
                <span className="ml-1.5 text-xs text-gray-600">
                  {FLASHCARDS.filter((f) => f.category === c).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex-1 progress-bar">
            <div
              className="progress-fill transition-all"
              style={{ width: `${done ? 100 : (index / cards.length) * 100}%` }}
            />
          </div>
          <span className="text-sm text-gray-500 tabular-nums">
            {Math.min(index, cards.length)}/{cards.length}
          </span>
        </div>

        {/* Card area */}
        <div className="flex flex-col items-center">
          {done ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center max-w-sm"
            >
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-black text-white mb-2">Deck Complete!</h2>
              <div className="flex gap-4 justify-center mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">{known}</div>
                  <div className="text-xs text-gray-500">Known ✓</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">{unknown}</div>
                  <div className="text-xs text-gray-500">Review ✗</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">{Math.round((known / (known + unknown)) * 100)}%</div>
                  <div className="text-xs text-gray-500">Accuracy</div>
                </div>
              </div>
              <button onClick={reset} className="btn-primary w-full">Study Again</button>
            </motion.div>
          ) : (
            <>
              {/* Swipe hint labels */}
              <div className="flex justify-between w-full max-w-sm mb-4 px-2">
                <motion.div
                  animate={{ opacity: x.get() < -20 ? 1 : 0.2 }}
                  className="flex items-center gap-1 text-sm text-red-400 font-medium"
                >
                  ← Review
                </motion.div>
                <motion.div
                  animate={{ opacity: x.get() > 20 ? 1 : 0.2 }}
                  className="flex items-center gap-1 text-sm text-emerald-400 font-medium"
                >
                  Known →
                </motion.div>
              </div>

              {/* Card */}
              <div className="perspective mb-6">
                <motion.div
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={handleDragEnd}
                  style={{ x, rotate, opacity }}
                  className={cn(
                    "card-3d w-80 h-48 cursor-pointer select-none",
                    flipped && "flipped",
                    swipeDir === "left" && "swipe-left",
                    swipeDir === "right" && "swipe-right"
                  )}
                  onClick={() => !swipeDir && setFlipped((f) => !f)}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Front */}
                  <div className="card-face absolute inset-0 glass rounded-2xl border border-purple-500/20 p-6 flex flex-col items-center justify-center">
                    <div className="badge bg-purple-500/20 text-purple-400 border border-purple-500/30 mb-3 px-2">
                      {card?.category}
                    </div>
                    <div className="text-2xl font-black text-white text-center">{card?.front}</div>
                    <div className="text-xs text-gray-600 mt-4">Tap to reveal</div>
                  </div>

                  {/* Back */}
                  <div className="card-face card-back absolute inset-0 bg-gradient-purple rounded-2xl p-6 flex flex-col items-center justify-center">
                    <div className="text-2xl font-black text-white text-center">{card?.back}</div>
                    <div className="text-xs text-white/60 mt-4">Swipe → Known | ← Review</div>
                  </div>
                </motion.div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => next("left")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-medium"
                >
                  ✗ Review
                </button>
                <button
                  onClick={() => setFlipped((f) => !f)}
                  className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:bg-white/8 transition-all font-medium"
                >
                  Flip
                </button>
                <button
                  onClick={() => next("right")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all font-medium"
                >
                  ✓ Known
                </button>
              </div>

              {/* Running score */}
              <div className="flex gap-6 mt-6 text-sm">
                <span className="text-emerald-400">✓ {known}</span>
                <span className="text-red-400">✗ {unknown}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
