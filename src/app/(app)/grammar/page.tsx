"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "@/components/navigation/TopBar";
import { GRAMMAR_LESSONS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const QUIZ: Record<number, { question: string; options: string[]; correct: number; explanation: string }[]> = {
  1: [
    { question: "How do you say 'If I were rich, I would travel the world' in German?", options: ["Wenn ich reich bin, reise ich um die Welt.", "Wenn ich reich wäre, würde ich um die Welt reisen.", "Wenn ich reich sein, würde ich um die Welt reisen.", "Wenn ich reich wäre, reisen ich um die Welt."], correct: 1, explanation: "'Wenn ich reich wäre' uses Konjunktiv II of 'sein'. The main clause uses 'würde + infinitive'." },
    { question: "Which is the correct polite request using Konjunktiv II?", options: ["Können Sie mir helfen?", "Konnten Sie mir helfen?", "Könnten Sie mir helfen?", "Können Sie mir geholfen?"], correct: 2, explanation: "'Könnten' is the Konjunktiv II of 'können'. It makes requests more polite." },
  ],
  2: [
    { question: "Which case does 'mit' require?", options: ["Nominative", "Accusative", "Dative", "Genitive"], correct: 2, explanation: "'Mit' is a dative preposition. Remember: mit, nach, bei, seit, von, zu, aus, gegenüber." },
    { question: "What is the genitive form of 'die Frau'?", options: ["der Frau", "die Frau", "der Frauen", "das Frauen"], correct: 0, explanation: "Feminine nouns in the genitive take 'der': 'das Buch der Frau' = the woman's book." },
  ],
  3: [
    { question: "Where does the verb go in a 'weil' clause?", options: ["Second position", "First position", "End of the clause", "After the subject"], correct: 2, explanation: "'Weil' is a subordinating conjunction that sends the conjugated verb to the end." },
    { question: "Which is correct?", options: ["Ich lerne Deutsch, weil ist es interessant.", "Ich lerne Deutsch, weil es interessant ist.", "Ich lerne Deutsch, weil es ist interessant.", "Ich lerne Deutsch, weil interessant es ist."], correct: 1, explanation: "The verb 'ist' goes to the end of the 'weil' clause." },
  ],
  4: [
    { question: "How do you say 'The house is being built' in German (Präsens passive)?", options: ["Das Haus baut sich.", "Das Haus hat gebaut.", "Das Haus wird gebaut.", "Das Haus wurde gebaut."], correct: 2, explanation: "Präsens passive = werden (present) + Partizip II. 'wird gebaut' = is being built." },
    { question: "Which sentence uses the passive correctly?", options: ["Der Brief wurde geschrieben von dem Lehrer.", "Der Brief wurde von dem Lehrer geschrieben.", "Der Brief von dem Lehrer wurde geschrieben.", "Von dem Lehrer der Brief wurde geschrieben."], correct: 1, explanation: "Passive: werden + Partizip II. Agent introduced with 'von + Dativ', placed before Partizip II." },
  ],
  5: [
    { question: "What is the correct relative pronoun for: 'Der Mann, ___ hier arbeitet'?", options: ["den", "dem", "der", "das"], correct: 2, explanation: "'Mann' is masculine. The relative pronoun is nominative (subject of the clause) = 'der'." },
    { question: "What is the correct relative pronoun for: 'Das Buch, ___ ich lese'?", options: ["der", "die", "das", "den"], correct: 2, explanation: "'Buch' is neuter. The relative pronoun is accusative (direct object) = 'das'." },
  ],
};

export default function GrammarPage() {
  const [selected, setSelected] = useState<typeof GRAMMAR_LESSONS[0] | null>(null);
  const [quizMode, setQuizMode] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const questions = selected ? (QUIZ[selected.id] ?? []) : [];
  const current = questions[qIndex];
  const done = qIndex >= questions.length && questions.length > 0;
  const score = answers.filter((a, i) => a === questions[i]?.correct).length;

  const submit = () => { if (picked !== null) { setRevealed(true); setAnswers((a) => [...a, picked]); } };
  const nextQ = () => { if (qIndex + 1 >= questions.length) { setQIndex(questions.length); } else { setQIndex((i) => i + 1); setPicked(null); setRevealed(false); } };

  const levelColor = (l: string) =>
    l === "Advanced" ? "bg-red-500/20 text-red-300 border-red-500/30" :
    "bg-amber-500/20 text-amber-300 border-amber-500/30";

  return (
    <div className="pt-16">
      <TopBar title="Grammar Lab" />
      <div className="p-6">
        {!selected ? (
          <>
            <p className="text-gray-400 mb-6">Master the grammar concepts tested on the AP German exam.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
              {GRAMMAR_LESSONS.map((lesson) => (
                <motion.button
                  key={lesson.id}
                  whileHover={{ y: -3 }}
                  onClick={() => { setSelected(lesson); setQuizMode(false); setQIndex(0); setAnswers([]); setPicked(null); setRevealed(false); }}
                  className="glass rounded-2xl p-5 border border-white/5 hover:border-purple-500/20 text-left card-hover"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{lesson.icon}</span>
                    {lesson.completed && <span className="text-emerald-400 text-xs">✓ Done</span>}
                  </div>
                  <div className="text-white font-bold mb-1">{lesson.title}</div>
                  <div className="text-gray-500 text-xs mb-3">{lesson.subtitle}</div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className={cn("badge px-2", levelColor(lesson.level))}>{lesson.level}</span>
                    <span className="text-gray-600">⏱️ {lesson.duration}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </>
        ) : (
          <div className="max-w-2xl">
            <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-gray-300 text-sm mb-4 flex items-center gap-1 transition-colors">
              ← Back to lessons
            </button>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{selected.icon}</span>
              <div>
                <h2 className="text-xl font-black text-white">{selected.title}</h2>
                <p className="text-gray-500 text-sm">{selected.subtitle}</p>
              </div>
              <button
                onClick={() => { setQuizMode(!quizMode); setQIndex(0); setAnswers([]); setPicked(null); setRevealed(false); }}
                className={cn("ml-auto btn-ghost text-sm py-2 px-4", quizMode && "bg-purple-500/20 text-purple-300 border-purple-500/30")}
              >
                {quizMode ? "📖 Lesson" : "📝 Quiz"}
              </button>
            </div>

            {!quizMode ? (
              <div className="space-y-4">
                <div className="glass rounded-2xl p-5 border border-white/5">
                  <h3 className="text-white font-semibold mb-3">Explanation</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{selected.explanation}</p>
                </div>

                <div className="glass rounded-2xl p-5 border border-white/5">
                  <h3 className="text-white font-semibold mb-3">Examples</h3>
                  <div className="space-y-3">
                    {selected.examples.map((ex, i) => (
                      <div key={i} className="border-l-2 border-purple-500/40 pl-4">
                        <div className="text-white text-sm font-medium">{ex.german}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{ex.english}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass rounded-2xl p-5 border border-cyan-500/20">
                  <h3 className="text-cyan-400 font-semibold mb-3 text-sm">💡 Tips</h3>
                  <div className="space-y-2">
                    {selected.tips.map((tip, i) => (
                      <div key={i} className="flex gap-2 text-sm text-gray-400">
                        <span className="text-cyan-400 flex-shrink-0">→</span>
                        {tip}
                      </div>
                    ))}
                  </div>
                </div>

                <button onClick={() => setQuizMode(true)} className="btn-primary w-full py-3">
                  Test Yourself →
                </button>
              </div>
            ) : (
              <div>
                {done ? (
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center glass rounded-2xl p-8 border border-purple-500/20">
                    <div className="text-5xl mb-3">{score === questions.length ? "🏆" : score >= questions.length / 2 ? "👍" : "📚"}</div>
                    <div className="text-3xl font-black text-white mb-1">{score}/{questions.length}</div>
                    <div className="text-gray-400 text-sm mb-6">Quiz Complete!</div>
                    <div className="flex gap-3 justify-center">
                      <button onClick={() => { setQuizMode(false); }} className="btn-ghost px-5 py-2.5">Review Lesson</button>
                      <button onClick={() => { setQIndex(0); setAnswers([]); setPicked(null); setRevealed(false); }} className="btn-primary px-5 py-2.5">Try Again</button>
                    </div>
                  </motion.div>
                ) : current ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">Question {qIndex + 1}/{questions.length}</span>
                    </div>

                    <div className="glass rounded-2xl p-5 border border-white/5">
                      <p className="text-white font-medium">{current.question}</p>
                    </div>

                    <div className="space-y-2">
                      {current.options.map((opt, i) => {
                        let style = "border-white/8 bg-white/3 text-gray-300";
                        if (revealed) {
                          if (i === current.correct) style = "border-emerald-500/50 bg-emerald-500/10 text-emerald-300";
                          else if (i === picked) style = "border-red-500/50 bg-red-500/10 text-red-300";
                          else style = "border-white/5 bg-white/2 text-gray-600";
                        } else if (i === picked) {
                          style = "border-purple-500/50 bg-purple-500/10 text-purple-300";
                        }

                        return (
                          <button key={i} disabled={revealed} onClick={() => setPicked(i)}
                            className={cn("w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center gap-3", style,
                              !revealed && "hover:border-purple-500/30"
                            )}>
                            <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs flex-shrink-0">
                              {String.fromCharCode(65 + i)}
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence>
                      {revealed && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                          className="glass rounded-xl p-4 border border-cyan-500/20">
                          <div className="text-xs text-cyan-400 font-semibold mb-1">💡 Explanation</div>
                          <p className="text-gray-300 text-sm">{current.explanation}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {!revealed ? (
                      <button onClick={submit} disabled={picked === null}
                        className={cn("btn-primary w-full py-3", picked === null && "opacity-50 cursor-not-allowed")}>
                        Submit
                      </button>
                    ) : (
                      <button onClick={nextQ} className="btn-primary w-full py-3">
                        {qIndex + 1 >= questions.length ? "See Results" : "Next →"}
                      </button>
                    )}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
