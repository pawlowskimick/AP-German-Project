import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

export function getLevelFromXP(xp: number): { level: number; title: string; nextLevelXP: number; progress: number } {
  const thresholds = [0, 500, 1500, 3000, 5000, 8000, 12000, 18000, 25000, 35000, 50000];
  const titles = ["Beginner", "Novice", "Learner", "Explorer", "Scholar", "Expert", "Master", "Champion", "Legend", "Grandmaster", "Übermeister"];
  let level = 0;
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i]) level = i;
    else break;
  }
  const current = thresholds[level] ?? 0;
  const next = thresholds[level + 1] ?? current + 10000;
  const progress = Math.round(((xp - current) / (next - current)) * 100);
  return { level: level + 1, title: titles[level] ?? "Übermeister", nextLevelXP: next, progress };
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}
