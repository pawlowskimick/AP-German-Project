"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "@/components/navigation/TopBar";
import { PRACTICE_QUESTIONS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Mode = "menu" | "test" | "results";

const MODES = [
  { id: "full", icon: "📋", title: "Full Practice Test", desc: "All 10 AP-style questions with timer", questions: 10, time: 600 },
  { id: "quick", icon: "⚡", title: "Quick Quiz", desc: "5 random questions, no time limit", questions: 5, time: 0 },
  { id: "grammar", icon: "📐", title: "Grammar Focus", desc: "Grammar questions only", questions: 5, time: 300 },
  { id: "vocab", icon: "📚", title: "Vocabulary Focus", desc: "Vocabulary and theme questions", questions: 5, time: 300 },
];

export default function PracticePage() {
  const [mode, setMode] = useState<Mode>("menu");
  const [selectedMode, setSelectedMode] = useState(MODES[0]);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  const questions = PRACTICE_QUESTIONS.slice(0, selectedMode.questions);
  const current = questions[qIndex];

  useEffect(() => {
    if (mode !== "test" || selectedMode.time === 0) return;
    setTimeLeft(selectedMode.time);
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(timer); setMode("results"); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, selectedMode]);

  const startTest = (m: typeof MODES[0]) => {
    setSelectedMode(m);
    setQIndex(0);
    setAnswers([]);
    setSelected(null);
    setRevealed(false);
    setMode("test");
  };

  const submitAnswer = () => {
    if (selected === null) return;
    setAnswers((a) => [...a, selected]);
    setRevealed(true);
  };

  const nextQuestion = () => {
    if (qIndex + 1 >= questions.length) {
      setMode("results");
    } else {
      setQIndex((i) => i + 1);
      setSelected(null);
      setRevealed(false);
    }
  };

  const score = answers.filter((a, i) => a === questions[i]?.correct).length;
  const pct = Math.round((score / questions.length) * 100);
  const apEst = pct >= 90 ? 5 : pct >= 75 ? 4 : pct >= 60 ? 3 : pct >= 45 ? 2 : 1;

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="pt-16">
      <TopBar title="Practice Tests" />
      <div className="p-6">
        <AnimatePresence mode="wait">
          {mode === "menu" && (
            <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-gray-400 mb-6">Choose a practice mode to get started.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                {MODES.map((m) => (
                  <motion.button
                    key={m.id}
                    whileHover={{ y: -3 }}
                    onClick={() => startTest(m)}
                    className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/20 text-left transition-all card-hover"
                  >
                    <div className="text-3xl mb-3">{m.icon}</div>
                    <div className="text-white font-bold mb-1">{m.title}</div>
                    <div className="text-gray-400 text-sm mb-3">{m.desc}</div>
                    <div className="flex gap-3 text-xs text-gray-600">
                      <span>📝 {m.questions} questions</span>
                      {m.time > 0 && <span>⏱️ {m.time / 60} min</span>}
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {mode === "test" && current && (
            <motion.div key="test" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-sm">Question {qIndex + 1}/{questions.length}</span>
                  <span className="badge bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2">{current.skill}</span>
                </div>
                {selectedMode.time > 0 && (
                  <div className={cn("flex items-center gap-1.5 text-sm font-mono font-bold",
                    timeLeft < 60 ? "text-red-400" : "text-gray-300")}>
                    ⏱️ {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
                  </div>
                )}
              </div>

              {/* Progress */}
              <div className="progress-bar mb-6">
                <div className="progress-fill" style={{ width: `${((qIndex) / questions.length) * 100}%` }} />
              </div>

              {/* Question */}
              <div className="glass rounded-2xl p-6 border border-white/5 mb-4">
                <p className="text-white text-lg font-medium leading-relaxed">{current.question}</p>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {current.options.map((opt, i) => {
                  let style = "border-white/8 bg-white/3 text-gray-300";
                  if (revealed) {
                    if (i === current.correct) style = "border-emerald-500/50 bg-emerald-500/10 text-emerald-300";
                    else if (i === selected) style = "border-red-500/50 bg-red-500/10 text-red-300";
                    else style = "border-white/5 bg-white/2 text-gray-600";
                  } else if (i === selected) {
                    style = "border-purple-500/50 bg-purple-500/10 text-purple-300";
                  }

                  return (
                    <button
                      key={i}
                      disabled={revealed}
                      onClick={() => setSelected(i)}
                      className={cn(
                        "w-full text-left px-5 py-4 rounded-xl border transition-all text-sm flex items-center gap-3",
                        style,
                        !revealed && "hover:border-purple-500/30 hover:bg-purple-500/5"
                      )}
                    >
                      <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs flex-shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="glass rounded-xl p-4 border border-cyan-500/20 mb-4"
                  >
                    <div className="text-xs text-cyan-400 font-semibold mb-1">💡 Explanation</div>
                    <p className="text-gray-300 text-sm">{current.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Buttons */}
              <div className="flex justify-between">
                <button onClick={() => setMode("menu")} className="btn-ghost text-sm py-2 px-4">
                  ← Quit
                </button>
                {!revealed ? (
                  <button
                    onClick={submitAnswer}
                    disabled={selected === null}
                    className={cn("btn-primary text-sm py-2 px-6", selected === null && "opacity-50 cursor-not-allowed")}
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button onClick={nextQuestion} className="btn-primary text-sm py-2 px-6">
                    {qIndex + 1 >= questions.length ? "See Results" : "Next Question →"}
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {mode === "results" && (
            <motion.div key="results" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg mx-auto text-center">
              <div className="text-6xl mb-4">{apEst >= 4 ? "🎉" : apEst === 3 ? "👍" : "📚"}</div>
              <h2 className="text-3xl font-black text-white mb-2">Test Complete!</h2>

              <div className="glass rounded-2xl p-6 border border-purple-500/20 mb-6 mt-4">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <div className="text-3xl font-black text-emerald-400">{score}/{questions.length}</div>
                    <div className="text-xs text-gray-500">Correct</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black gradient-text">{pct}%</div>
                    <div className="text-xs text-gray-500">Accuracy</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-amber-400">{apEst}/5</div>
                    <div className="text-xs text-gray-500">AP Est.</div>
                  </div>
                </div>
              </div>

              {/* Answer review */}
              <div className="text-left space-y-2 mb-6">
                {questions.map((q, i) => {
                  const correct = answers[i] === q.correct;
                  return (
                    <div key={q.id} className={cn(
                      "flex items-center gap-3 p-3 rounded-xl text-sm",
                      correct ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"
                    )}>
                      <span>{correct ? "✓" : "✗"}</span>
                      <span className="flex-1 truncate">{q.question}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setMode("menu")} className="btn-ghost flex-1 py-3">
                  Choose Mode
                </button>
                <button onClick={() => startTest(selectedMode)} className="btn-primary flex-1 py-3">
                  Try Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
