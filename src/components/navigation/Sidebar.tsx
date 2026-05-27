"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { STUDENT } from "@/lib/mock-data";
import { getLevelFromXP } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", icon: "📊", label: "Dashboard" },
  { href: "/flashcards", icon: "🃏", label: "Flashcards" },
  { href: "/practice", icon: "📝", label: "Practice" },
  { href: "/essay", icon: "✍️", label: "Essay" },
  { href: "/speaking", icon: "🎙️", label: "Speaking" },
  { href: "/grammar", icon: "📐", label: "Grammar" },
  { href: "/leaderboard", icon: "🏆", label: "Leaderboard" },
];

const BOTTOM_NAV = [
  { href: "/teacher", icon: "👩‍🏫", label: "Teacher Mode" },
  { href: "/settings", icon: "⚙️", label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { level, title, progress } = getLevelFromXP(STUDENT.xp);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass border-r border-white/5 flex flex-col z-40">
      {/* Logo */}
      <div className="p-5 border-b border-white/5">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-purple flex items-center justify-center text-lg">
            🇩🇪
          </div>
          <div>
            <span className="font-bold text-white text-sm">DeutschPro</span>
            <span className="text-purple-400 text-xs ml-1.5">AP</span>
          </div>
        </Link>
      </div>

      {/* User card */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-purple flex items-center justify-center text-sm font-bold text-white">
            {STUDENT.avatar}
          </div>
          <div className="min-w-0">
            <div className="text-white text-sm font-semibold truncate">{STUDENT.name}</div>
            <div className="text-gray-500 text-xs">Lv.{level} {title}</div>
          </div>
        </div>
        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-gray-600">{STUDENT.xp.toLocaleString()} XP</span>
          <span className="text-[10px] text-gray-600">{progress}%</span>
        </div>
      </div>

      {/* Streak */}
      <div className="px-4 py-3 border-b border-white/5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Daily Streak</span>
          <span className="flex items-center gap-1 font-bold text-amber-400">
            <span className="flicker">🔥</span>
            {STUDENT.streak} days
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm",
                active ? "active text-white font-medium" : "text-gray-400"
              )}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom nav */}
      <div className="p-3 border-t border-white/5 space-y-0.5">
        {BOTTOM_NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm",
                active ? "active text-white font-medium" : "text-gray-400"
              )}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
