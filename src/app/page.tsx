"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const FEATURES = [
  { icon: "🃏", title: "Smart Flashcards", desc: "Spaced repetition with AI-generated cards and swipe gestures. Audio pronunciation included.", color: "purple" },
  { icon: "🤖", title: "AI Essay Grader", desc: "Get instant AP rubric feedback, grammar corrections, and an estimated AP score (1–5).", color: "cyan" },
  { icon: "🎙️", title: "Speaking Practice", desc: "Converse with an AI tutor in German. Get pronunciation and fluency feedback in real time.", color: "green" },
  { icon: "📝", title: "Practice Tests", desc: "Full AP-style exams with adaptive difficulty, instant explanations, and analytics.", color: "gold" },
  { icon: "📐", title: "Grammar Lab", desc: "Interactive lessons for cases, Konjunktiv, word order and more, with instant quiz feedback.", color: "pink" },
  { icon: "🏆", title: "Gamification", desc: "XP, streaks, leaderboards, achievements, and daily challenges to keep you motivated.", color: "purple" },
];

const TESTIMONIALS = [
  { name: "Sarah K.", role: "AP German Student", score: "5", text: "I went from a predicted 3 to scoring a 5 on the AP exam. The AI essay grader was a game changer!", avatar: "SK" },
  { name: "Ms. Johnson", role: "German Teacher", score: null, text: "My students are more engaged than ever. The teacher dashboard gives me insights I never had before.", avatar: "MJ" },
  { name: "Jake L.", role: "AP Student", score: "4", text: "The speaking practice with AI helped me get over my fear of speaking German out loud. Amazing tool!", avatar: "JL" },
];

const PRICING = [
  {
    name: "Free", price: "$0", period: "forever",
    features: ["50 AI flashcards/month", "5 practice tests/month", "Basic grammar lessons", "Vocabulary tracker"],
    cta: "Get Started Free", highlight: false,
  },
  {
    name: "Student", price: "$9", period: "per month",
    features: ["Unlimited flashcards", "Unlimited practice tests", "AI essay grader (10/mo)", "Speaking practice (5 sessions)", "Full grammar lab", "Leaderboard access", "Progress analytics"],
    cta: "Start 7-Day Free Trial", highlight: true,
  },
  {
    name: "Class", price: "$49", period: "per month",
    features: ["Everything in Student", "Up to 35 students", "Teacher dashboard", "Assign homework", "Export grades", "Class analytics", "Priority support"],
    cta: "Start Class Trial", highlight: false,
  },
];

const FAQ = [
  { q: "How does the AI essay grader work?", a: "Our AI analyzes your essay against the official AP German rubric, checking task completion, vocabulary, grammar, organization, and comprehensibility. It gives a score from 1-5 with detailed line-by-line feedback." },
  { q: "Is this aligned with the AP German exam?", a: "Yes! Every feature is built specifically for the AP German Language & Culture exam. Practice tests use authentic AP-style formats, and the essay grader uses the official AP rubric." },
  { q: "Can my teacher use this too?", a: "Absolutely. Our Teacher Mode lets educators assign homework, track progress, view class analytics, create custom vocab sets, and export grades." },
  { q: "Does the speaking practice actually work without a real person?", a: "Our AI speaking tutor simulates real conversations in German, responds naturally, and gives pronunciation and fluency scores. Great for building confidence before real conversations." },
  { q: "Can I try it for free?", a: "Yes! The free plan includes 50 AI flashcards/month, 5 practice tests, and basic grammar lessons. No credit card required." },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.round(start));
        }, 16);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref} className="text-4xl font-black gradient-text">{count.toLocaleString()}{suffix}</div>;
}

export default function LandingPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, -60]);

  return (
    <div className="min-h-screen mesh-bg text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-purple flex items-center justify-center text-lg">🇩🇪</div>
            <div>
              <span className="font-bold text-white">DeutschPro</span>
              <span className="text-purple-400 text-xs ml-1.5">AP</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-ghost text-sm py-2 px-4">Log In</Link>
            <Link href="/dashboard" className="btn-primary text-sm py-2 px-4">Get Started Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center hero-grid pt-16">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/8 blur-3xl pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="text-center max-w-5xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 badge bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-6 px-4 py-2"
          >
            <span className="pulse-dot w-2 h-2 rounded-full bg-purple-400 inline-block" />
            <span className="text-xs">The #1 AP German Prep Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-tight mb-6"
          >
            Ace AP German<br /><span className="gradient-text">with AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The most powerful AP German prep tool ever built. AI essay grading, speaking practice, smart flashcards, and full exam simulations — all in one beautiful app.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link href="/dashboard" className="btn-primary text-base px-8 py-4 rounded-xl flex items-center gap-2 justify-center">
              🚀 Start Learning Free
            </Link>
            <Link href="/dashboard" className="btn-ghost text-base px-8 py-4 rounded-xl flex items-center gap-2 justify-center">
              ▶ Watch Demo
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 mb-16"
          >
            <span>✅ No credit card required</span>
            <span className="hidden sm:inline">·</span>
            <span>🔥 Free forever plan</span>
            <span className="hidden sm:inline">·</span>
            <span>🎓 Used by 2,000+ students</span>
          </motion.div>

          {/* Mock dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, type: "spring", stiffness: 100 }}
            className="relative"
          >
            <div className="glass rounded-2xl border border-purple-500/20 p-4 shadow-2xl shadow-purple-500/10 max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
                <div className="flex-1 mx-4 bg-white/5 rounded-lg py-1 px-3 text-xs text-gray-600">deutschpro.app/dashboard</div>
              </div>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  { icon: "🔥", val: "23", label: "Day Streak", color: "text-amber-400" },
                  { icon: "⭐", val: "8,420", label: "Total XP", color: "text-purple-400" },
                  { icon: "📚", val: "847", label: "Words", color: "text-cyan-400" },
                  { icon: "🎯", val: "4.2/5", label: "AP Score", color: "text-emerald-400" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/3 rounded-xl p-3 text-center">
                    <div className="text-lg">{s.icon}</div>
                    <div className={cn("text-sm font-bold", s.color)}>{s.val}</div>
                    <div className="text-[10px] text-gray-600">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 bg-white/3 rounded-xl p-4 h-20 flex items-center justify-center">
                  <div className="text-xs text-gray-600">📊 Weekly Activity Chart</div>
                </div>
                <div className="bg-white/3 rounded-xl p-4 h-20 flex items-center justify-center">
                  <div className="text-xs text-gray-600">🎯 Daily Goals</div>
                </div>
              </div>
            </div>

            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-1/3 glass rounded-2xl p-3 border border-purple-500/30 shadow-xl hidden lg:block">
              <div className="text-xs text-gray-400 mb-1">Essay Score</div>
              <div className="text-2xl font-bold gradient-text">4/5</div>
              <div className="text-[10px] text-emerald-400">↑ Improved!</div>
            </motion.div>

            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-4 top-1/4 glass rounded-2xl p-3 border border-cyan-500/30 shadow-xl hidden lg:block">
              <div className="text-xs text-gray-400 mb-1">🔥 Streak</div>
              <div className="text-2xl font-bold text-orange-400">23</div>
              <div className="text-[10px] text-gray-500">days</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: 2000, suffix: "+", label: "Active Students" },
            { value: 92, suffix: "%", label: "Pass Rate (AP 3+)" },
            { value: 500000, suffix: "+", label: "Flashcards Studied" },
            { value: 15000, suffix: "+", label: "Essays Graded" },
          ].map((s) => (
            <div key={s.label}>
              <AnimatedCounter target={s.value} suffix={s.suffix} />
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="badge bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4 inline-flex px-4 py-2">
              Everything you need
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black mb-4">
              Built for AP German.<br /><span className="gradient-text">Powered by AI.</span>
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/20 group transition-all">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4",
                  f.color === "purple" ? "bg-purple-500/20" :
                  f.color === "cyan" ? "bg-cyan-500/20" :
                  f.color === "green" ? "bg-emerald-500/20" :
                  f.color === "gold" ? "bg-amber-500/20" : "bg-pink-500/20"
                )}>{f.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-purple-300 transition-colors">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">Students <span className="gradient-text">love it</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/20 transition-all">
                {t.score && (
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => <span key={j} className="text-amber-400">★</span>)}
                    <span className="text-amber-400 font-bold text-sm ml-2">AP Score: {t.score}</span>
                  </div>
                )}
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center text-sm font-bold">{t.avatar}</div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">Simple <span className="gradient-text">pricing</span></h2>
            <p className="text-gray-400">Start free. Upgrade when you are ready.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn("glass rounded-2xl p-6 border transition-all relative",
                  p.highlight ? "border-purple-500/50 shadow-lg shadow-purple-500/10" : "border-white/5"
                )}>
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 badge bg-purple-500 text-white text-xs px-4">Most Popular</div>
                )}
                <div className="mb-6">
                  <div className="text-gray-400 text-sm mb-1">{p.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{p.price}</span>
                    <span className="text-gray-500 text-sm">/{p.period}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard"
                  className={cn("w-full block text-center py-3 rounded-xl font-semibold text-sm transition-all", p.highlight ? "btn-primary" : "btn-ghost")}>
                  {p.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">FAQ</h2>
          </div>
          <div className="space-y-3">
            {FAQ.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="glass rounded-2xl border border-white/5 overflow-hidden">
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left">
                  <span className="font-medium text-white">{f.q}</span>
                  <motion.span animate={{ rotate: faqOpen === i ? 45 : 0 }} className="text-purple-400 text-lg flex-shrink-0 ml-4">+</motion.span>
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-3xl mx-auto glass rounded-3xl p-12 border border-purple-500/20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 pointer-events-none" />
          <div className="relative z-10">
            <div className="text-5xl mb-4">🇩🇪</div>
            <h2 className="text-4xl font-black mb-4">Ready to ace AP German?</h2>
            <p className="text-gray-400 mb-8 text-lg">Join 2,000+ students already using DeutschPro.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email"
                className="flex-1 max-w-xs bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-purple-500/50 placeholder:text-gray-600" />
              <Link href="/dashboard" className="btn-primary px-6 py-3 rounded-xl">Get Started Free →</Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-purple flex items-center justify-center text-sm">🇩🇪</div>
            <span className="font-bold text-white text-sm">DeutschPro</span>
            <span className="text-gray-600 text-xs">· AP German Exam Prep</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
          </div>
          <div className="text-xs text-gray-600">© 2026 DeutschPro. Built for AP students.</div>
        </div>
      </footer>
    </div>
  );
}
