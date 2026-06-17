"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { useGame } from "./GameContext";

export default function DashboardStats() {
  const { xp, streak } = useGame();
  const { t } = useLanguage();

  return (
    <div className="flex items-center gap-4 bg-[var(--card)] p-3 px-5 rounded-2xl border-2 border-[var(--border-color)] shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-2xl animate-wiggle">🔥</span>
        <div className="flex flex-col">
          <span className="text-lg font-black leading-none text-[var(--warning)]">{streak}</span>
          <span className="text-[10px] font-black uppercase tracking-widest text-[var(--muted-fg)]">{t("dashboard.streakLabel2")}</span>
        </div>
      </div>
      <div className="w-0.5 h-8 bg-[var(--border-color)]"></div>
      <div className="flex items-center gap-2">
        <span className="text-2xl">💎</span>
        <div className="flex flex-col">
          <span className="text-lg font-black leading-none text-[var(--primary)]">{xp}</span>
          <span className="text-[10px] font-black uppercase tracking-widest text-[var(--muted-fg)]">{t("dashboard.points")}</span>
        </div>
      </div>
    </div>
  );
}
