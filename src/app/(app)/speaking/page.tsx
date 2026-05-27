"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "@/components/navigation/TopBar";
import { cn } from "@/lib/utils";

const SCENARIOS = [
  { id: 1, icon: "🍽️", title: "Restaurant Order", desc: "Practice ordering food in a German restaurant", level: "Beginner", duration: "3 min" },
  { id: 2, icon: "🏫", title: "School Discussion", desc: "Discuss your favorite subjects and school life", level: "Intermediate", duration: "5 min" },
  { id: 3, icon: "🌍", title: "Cultural Exchange", desc: "Talk about German traditions and American culture", level: "Intermediate", duration: "5 min" },
  { id: 4, icon: "📰", title: "News Discussion", desc: "Discuss a current event in German", level: "Advanced", duration: "7 min" },
  { id: 5, icon: "🏘️", title: "Community Issues", desc: "Talk about local and societal challenges", level: "Advanced", duration: "7 min" },
  { id: 6, icon: "🎭", title: "Free Conversation", desc: "Open-ended conversation on any topic", level: "All Levels", duration: "Open" },
];

const CONVERSATION_TURNS = [
  { role: "ai", text: "Guten Tag! Herzlich willkommen in unserem Restaurant. Haben Sie eine Reservierung, oder möchten Sie einen Tisch für heute Abend?" },
  { role: "user_prompt", text: "Say you don't have a reservation but would like a table for two." },
  { role: "ai", text: "Kein Problem! Wir haben noch einen schönen Tisch am Fenster. Bitte folgen Sie mir. Kann ich Ihnen etwas zu trinken bringen? Wir haben Wasser, Saft, Wein und natürlich Bier." },
  { role: "user_prompt", text: "Order still water for you and apple juice for your friend." },
  { role: "ai", text: "Sehr gut! Ein stilles Wasser und ein Apfelsaft. Sind Sie bereit zum Bestellen, oder brauchen Sie noch etwas Zeit?" },
];

export default function SpeakingPage() {
  const [selected, setSelected] = useState<typeof SCENARIOS[0] | null>(null);
  const [phase, setPhase] = useState<"setup" | "practice" | "results">("setup");
  const [turnIndex, setTurnIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const [userTranscripts, setUserTranscripts] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (recording) {
      intervalRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [recording]);

  const startRecording = () => {
    setTimer(0);
    setRecording(true);
  };

  const stopRecording = async () => {
    setRecording(false);
    setAnalyzing(true);
    await new Promise((r) => setTimeout(r, 1800));
    const mockResponses = [
      "Entschuldigung, ich habe keine Reservierung, aber ich möchte einen Tisch für zwei Personen, bitte.",
      "Wir hätten gerne ein stilles Wasser und einen Apfelsaft, bitte. Danke sehr.",
    ];
    setUserTranscripts((t) => [...t, mockResponses[Math.min(t.length, mockResponses.length - 1)]]);
    setAnalyzing(false);

    if (turnIndex + 2 >= CONVERSATION_TURNS.length) {
      setPhase("results");
    } else {
      setTurnIndex((i) => i + 2);
    }
  };

  const turns = CONVERSATION_TURNS.slice(0, turnIndex + 1);

  const SCORES = { pronunciation: 78, fluency: 71, grammar: 82, vocabulary: 75, overall: 77 };

  return (
    <div className="pt-16">
      <TopBar title="Speaking Practice" />
      <div className="p-6">
        <AnimatePresence mode="wait">
          {phase === "setup" && (
            <motion.div key="setup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-gray-400 mb-6">Practice speaking German with our AI tutor. Choose a scenario to begin.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
                {SCENARIOS.map((s) => (
                  <motion.button
                    key={s.id}
                    whileHover={{ y: -3 }}
                    onClick={() => { setSelected(s); setPhase("practice"); setTurnIndex(0); setUserTranscripts([]); }}
                    className="glass rounded-2xl p-5 border border-white/5 hover:border-purple-500/20 text-left card-hover"
                  >
                    <div className="text-3xl mb-3">{s.icon}</div>
                    <div className="text-white font-bold mb-1">{s.title}</div>
                    <div className="text-gray-400 text-sm mb-3">{s.desc}</div>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span className={cn("badge px-2",
                        s.level === "Beginner" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" :
                        s.level === "Advanced" ? "bg-red-500/20 text-red-400 border border-red-500/30" :
                        "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      )}>{s.level}</span>
                      <span>⏱️ {s.duration}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "practice" && selected && (
            <motion.div key="practice" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={() => setPhase("setup")} className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
                  ← Back
                </button>
                <span className="text-2xl">{selected.icon}</span>
                <div>
                  <div className="text-white font-bold">{selected.title}</div>
                  <div className="text-xs text-gray-500">{selected.level} · {selected.duration}</div>
                </div>
              </div>

              {/* Conversation */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-1">
                {turns.map((turn, i) => {
                  if (turn.role === "ai") {
                    return (
                      <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3">
                        <div className="w-8 h-8 rounded-xl bg-gradient-purple flex items-center justify-center text-sm flex-shrink-0">🤖</div>
                        <div className="glass rounded-2xl rounded-tl-none p-4 border border-white/5 text-sm text-gray-300 max-w-sm">
                          {turn.text}
                        </div>
                      </motion.div>
                    );
                  }
                  if (turn.role === "user_prompt") {
                    return (
                      <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end">
                        <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl rounded-tr-none p-3 text-xs text-cyan-300 max-w-xs italic">
                          💬 {turn.text}
                        </div>
                      </motion.div>
                    );
                  }
                  return null;
                })}

                {/* User transcripts */}
                {userTranscripts.map((t, i) => (
                  <motion.div key={`ut-${i}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex justify-end gap-3">
                    <div className="bg-purple-500/20 border border-purple-500/30 rounded-2xl rounded-tr-none p-4 text-sm text-white max-w-sm">
                      {t}
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-gradient-purple flex items-center justify-center text-sm flex-shrink-0">MM</div>
                  </motion.div>
                ))}

                {analyzing && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center">
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.2, repeat: Infinity }}>
                        🤖 Analyzing your response...
                      </motion.span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Recording control */}
              <div className="glass rounded-2xl p-6 border border-purple-500/20 text-center">
                {recording ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-3 h-3 rounded-full bg-red-500"
                      />
                      <span className="text-red-400 font-mono text-lg">
                        {String(Math.floor(timer / 60)).padStart(2, "0")}:{String(timer % 60).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">Recording... speak in German</p>
                    <button onClick={stopRecording} className="btn-primary px-8 py-3">
                      ⏹ Stop Recording
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-4xl mb-2">🎙️</div>
                    <p className="text-gray-400 text-sm">Press the button and speak in German</p>
                    <button
                      onClick={startRecording}
                      disabled={analyzing}
                      className={cn("btn-primary px-8 py-3", analyzing && "opacity-50 cursor-not-allowed")}
                    >
                      🎙️ Start Speaking
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {phase === "results" && (
            <motion.div key="results" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg mx-auto">
              <div className="text-center mb-6">
                <div className="text-5xl mb-3">🎙️</div>
                <h2 className="text-2xl font-black text-white">Session Complete!</h2>
              </div>

              <div className="glass rounded-2xl p-6 border border-purple-500/20 mb-4">
                <div className="text-center mb-4">
                  <div className="text-4xl font-black gradient-text">{SCORES.overall}%</div>
                  <div className="text-gray-500 text-sm">Overall Score</div>
                </div>
                <div className="space-y-3">
                  {Object.entries(SCORES).filter(([k]) => k !== "overall").map(([key, val]) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400 capitalize">{key}</span>
                        <span className="text-white font-medium">{val}%</span>
                      </div>
                      <div className="progress-bar">
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${val}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setPhase("setup")} className="btn-ghost flex-1 py-3">
                  New Scenario
                </button>
                <button onClick={() => { setPhase("practice"); setTurnIndex(0); setUserTranscripts([]); }} className="btn-primary flex-1 py-3">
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
