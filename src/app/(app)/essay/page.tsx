"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "@/components/navigation/TopBar";
import { ESSAY_RUBRIC } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const PROMPTS = [
  {
    id: 1,
    title: "Environmental Impact",
    level: "Advanced",
    prompt: "Viele Menschen argumentieren, dass der Klimawandel die größte Herausforderung unserer Zeit ist. Diskutieren Sie die Ursachen des Klimawandels und schlagen Sie mögliche Lösungen vor. Benutzen Sie konkrete Beispiele aus deutschsprachigen Ländern.",
    english: "Many people argue that climate change is the greatest challenge of our time. Discuss the causes of climate change and suggest possible solutions. Use concrete examples from German-speaking countries.",
    theme: "Environmental & Scientific Challenges",
  },
  {
    id: 2,
    title: "Immigration & Identity",
    level: "Advanced",
    prompt: "Die Einwanderung hat einen großen Einfluss auf die Gesellschaft und Kultur Deutschlands. Beschreiben Sie, wie Einwanderung die deutsche Gesellschaft verändert hat, und diskutieren Sie sowohl die Vorteile als auch die Herausforderungen.",
    english: "Immigration has had a great influence on German society and culture. Describe how immigration has changed German society and discuss both the advantages and challenges.",
    theme: "Personal & Public Identities",
  },
  {
    id: 3,
    title: "Technology & Youth",
    level: "Intermediate",
    prompt: "Soziale Medien spielen eine immer größere Rolle im Leben junger Menschen. Diskutieren Sie, wie soziale Medien das Leben von Jugendlichen in deutschsprachigen Ländern beeinflusst. Ist dieser Einfluss positiv oder negativ?",
    english: "Social media plays an increasingly important role in the lives of young people. Discuss how social media influences the lives of teenagers in German-speaking countries. Is this influence positive or negative?",
    theme: "Science & Technology",
  },
  {
    id: 4,
    title: "Education Systems",
    level: "Intermediate",
    prompt: "Das deutsche Bildungssystem unterscheidet sich stark vom amerikanischen System. Vergleichen Sie das deutsche und das amerikanische Bildungssystem. Was sind die Vor- und Nachteile beider Systeme?",
    english: "The German education system differs greatly from the American system. Compare the German and American education systems. What are the advantages and disadvantages of each system?",
    theme: "Families & Communities",
  },
];

const MOCK_FEEDBACK = {
  scores: [4, 3, 4, 3, 4],
  total: 18,
  max: 25,
  apEst: 4,
  comments: [
    "Strong task completion — you addressed all aspects of the prompt with relevant examples.",
    "Good vocabulary use overall; try to incorporate more Konjunktiv II for nuance.",
    "Minor grammatical errors in subordinate clauses — watch verb placement after 'weil' and 'obwohl'.",
    "Well-organized with clear Einleitung, Hauptteil, and Schluss.",
    "Writing is comprehensible; a few sentences were awkward but meaning was clear.",
  ],
  improvements: [
    "Use transition phrases: 'Einerseits...andererseits', 'Darüber hinaus', 'Dennoch'",
    "Add specific German examples: Merkel's policies, specific cities, statistics",
    "Practice Konjunktiv II: 'Es wäre besser, wenn...' / 'Man könnte argumentieren...'",
  ],
};

export default function EssayPage() {
  const [selectedPrompt, setSelectedPrompt] = useState<typeof PROMPTS[0] | null>(null);
  const [essay, setEssay] = useState("");
  const [grading, setGrading] = useState(false);
  const [feedback, setFeedback] = useState<typeof MOCK_FEEDBACK | null>(null);
  const [showEnglish, setShowEnglish] = useState(false);

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;

  const handleGrade = async () => {
    if (wordCount < 50) return;
    setGrading(true);
    await new Promise((r) => setTimeout(r, 2500));
    setFeedback(MOCK_FEEDBACK);
    setGrading(false);
  };

  const totalScore = feedback ? feedback.scores.reduce((a, b) => a + b, 0) : 0;

  return (
    <div className="pt-16">
      <TopBar title="Essay Practice" />
      <div className="p-6">
        {!selectedPrompt ? (
          <>
            <p className="text-gray-400 mb-6">Choose an AP-style essay prompt to practice.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
              {PROMPTS.map((p) => (
                <motion.button
                  key={p.id}
                  whileHover={{ y: -3 }}
                  onClick={() => { setSelectedPrompt(p); setEssay(""); setFeedback(null); }}
                  className="glass rounded-2xl p-5 border border-white/5 hover:border-purple-500/20 text-left card-hover"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-white font-bold">{p.title}</span>
                    <span className={cn("badge px-2 text-[10px]",
                      p.level === "Advanced"
                        ? "bg-red-500/20 text-red-300 border border-red-500/30"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    )}>{p.level}</span>
                  </div>
                  <div className="text-xs text-purple-400 mb-2">{p.theme}</div>
                  <p className="text-gray-400 text-sm line-clamp-3">{p.prompt}</p>
                </motion.button>
              ))}
            </div>
          </>
        ) : (
          <div className="max-w-4xl">
            <button
              onClick={() => { setSelectedPrompt(null); setFeedback(null); }}
              className="text-gray-500 hover:text-gray-300 text-sm mb-4 flex items-center gap-1 transition-colors"
            >
              ← Back to prompts
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left: Prompt + Editor */}
              <div className="space-y-4">
                {/* Prompt */}
                <div className="glass rounded-2xl p-5 border border-purple-500/20">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-white font-bold">{selectedPrompt.title}</div>
                      <div className="text-xs text-purple-400">{selectedPrompt.theme}</div>
                    </div>
                    <button
                      onClick={() => setShowEnglish(!showEnglish)}
                      className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showEnglish ? "🇩🇪 German" : "🇺🇸 English"}
                    </button>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {showEnglish ? selectedPrompt.english : selectedPrompt.prompt}
                  </p>
                </div>

                {/* Essay textarea */}
                <div className="glass rounded-2xl border border-white/5 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/2">
                    <span className="text-xs text-gray-500">Your Essay (in German)</span>
                    <span className={cn("text-xs", wordCount < 150 ? "text-gray-600" : "text-emerald-400")}>
                      {wordCount} words {wordCount < 150 ? `(min. 150)` : "✓"}
                    </span>
                  </div>
                  <textarea
                    value={essay}
                    onChange={(e) => setEssay(e.target.value)}
                    placeholder="Schreiben Sie Ihren Aufsatz hier auf Deutsch..."
                    className="w-full bg-transparent p-4 text-gray-300 text-sm resize-none outline-none placeholder:text-gray-700"
                    rows={16}
                  />
                </div>

                <button
                  onClick={handleGrade}
                  disabled={wordCount < 50 || grading}
                  className={cn("btn-primary w-full py-3 flex items-center justify-center gap-2",
                    (wordCount < 50 || grading) && "opacity-60 cursor-not-allowed"
                  )}
                >
                  {grading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="inline-block"
                      >
                        ⚙️
                      </motion.span>
                      Grading...
                    </>
                  ) : (
                    "🤖 Grade with AI"
                  )}
                </button>
              </div>

              {/* Right: Rubric / Feedback */}
              <div>
                <div className="glass rounded-2xl p-5 border border-white/5 mb-4">
                  <h3 className="text-white font-semibold mb-4">AP Rubric</h3>
                  <div className="space-y-3">
                    {ESSAY_RUBRIC.map((r, i) => (
                      <div key={r.category}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-300 flex items-center gap-2">
                            <span>{r.icon}</span>{r.category}
                          </span>
                          <span className="text-sm font-bold text-white">
                            {feedback ? (
                              <span className={cn(
                                feedback.scores[i] >= 4 ? "text-emerald-400" :
                                feedback.scores[i] >= 3 ? "text-amber-400" : "text-red-400"
                              )}>
                                {feedback.scores[i]}/{r.maxScore}
                              </span>
                            ) : `0/${r.maxScore}`}
                          </span>
                        </div>
                        <div className="progress-bar">
                          <motion.div
                            className="progress-fill"
                            animate={{ width: feedback ? `${(feedback.scores[i] / r.maxScore) * 100}%` : "0%" }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                          />
                        </div>
                        <div className="text-xs text-gray-600 mt-0.5">{r.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="glass rounded-2xl p-5 border border-purple-500/20">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-2xl font-black text-white">{totalScore}/{feedback.max}</div>
                            <div className="text-gray-500 text-sm">Total Score</div>
                          </div>
                          <div className="text-center">
                            <div className="text-3xl font-black gradient-text">{feedback.apEst}/5</div>
                            <div className="text-gray-500 text-xs">AP Estimate</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {feedback.comments.map((c, i) => (
                            <div key={i} className="flex gap-2 text-sm text-gray-400">
                              <span className="text-emerald-400 flex-shrink-0 mt-0.5">•</span>
                              {c}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="glass rounded-2xl p-5 border border-cyan-500/20">
                        <h4 className="text-cyan-400 font-semibold text-sm mb-3">💡 Improvements</h4>
                        <div className="space-y-2">
                          {feedback.improvements.map((imp, i) => (
                            <div key={i} className="flex gap-2 text-sm text-gray-400">
                              <span className="text-cyan-400 flex-shrink-0">→</span>
                              {imp}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
