"use client";

import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function InteractiveAlphabet() {
  const [activeLetter, setActiveLetter] = useState<number | null>(null);
  const { t } = useLanguage();

  const letters = t("interactiveAlphabet.letters") as { char: string, word: string, emoji: string }[];

  const handleClick = (index: number) => {
    setActiveLetter(index);
    // Here we would normally play an audio file, e.g., new Audio(`/sounds/${letters[index].char}.mp3`).play();
  };

  return (
    <div className="w-full bg-[var(--card)] p-8 rounded-[2rem] border-4 border-[var(--border-color)] shadow-sm flex flex-col items-center gap-8">
      <div className="text-center">
        <h3 className="text-2xl font-black text-[var(--foreground)]">{t("interactiveAlphabet.title")}</h3>
        <p className="text-[var(--muted-fg)] font-bold mt-2">{t("interactiveAlphabet.subtitle")}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-2xl">
        {letters && letters.map((item, idx) => (
          <button
            key={item.char}
            onClick={() => handleClick(idx)}
            className={`relative flex flex-col items-center justify-center p-6 rounded-[2rem] border-b-8 transition-all duration-200 active:translate-y-2 active:border-b-0 ${
              activeLetter === idx
                ? "bg-yellow-100 border-yellow-400 scale-105"
                : "bg-white dark:bg-zinc-800 border-[var(--border-color)] hover:bg-yellow-50 dark:hover:bg-zinc-700"
            }`}
          >
            <span className="text-5xl font-black text-[var(--foreground)] mb-2">{item.char}</span>
            <div className={`flex items-center gap-2 transition-opacity duration-300 ${activeLetter === idx ? "opacity-100" : "opacity-0"}`}>
              <span className="text-2xl">{item.emoji}</span>
              <span className="font-bold text-[var(--muted-fg)]">{item.word}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
