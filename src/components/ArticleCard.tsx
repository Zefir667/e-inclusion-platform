"use client";

import { useState, useEffect } from "react";

interface ArticleCardProps {
  title: string;
  category: string;
  content: string;
}

export default function ArticleCard({ title, category, content }: ArticleCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechUtterance, setSpeechUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlay = () => {
    if (!window.speechSynthesis) {
      alert("Ваш браузер не поддерживает чтение текста вслух.");
      return;
    }

    if (isPaused && speechUtterance) {
      // Resume playback
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    // Start fresh playback
    window.speechSynthesis.cancel(); // Stop any currently playing speech globally
    const textToRead = `${title}. ${content}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    
    // Ensure Russian language is selected if available
    utterance.lang = "ru-RU";
    utterance.rate = 0.9; // Slightly slower for better accessibility
    utterance.pitch = 1;

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    setSpeechUtterance(utterance);
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    if (window.speechSynthesis && isPlaying) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  };

  return (
    <article className="glass-card rounded-3xl p-6 md:p-8 flex flex-col gap-5 border border-[var(--border-color)]">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="inline-block px-3 py-1 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] text-xs font-bold uppercase tracking-wider w-fit">
            {category}
          </span>
          <h2 className="text-2xl font-extrabold text-[var(--foreground)] leading-tight">
            {title}
          </h2>
        </div>
        
        {/* TTS Controls */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
          {!isPlaying && !isPaused && (
            <button
              onClick={handlePlay}
              className="btn-3d-accent flex items-center gap-2 px-4 py-2 font-bold text-sm"
              aria-label="Слушать текст"
            >
              <span className="text-lg">🔊</span>
              Слушать текст
            </button>
          )}

          {isPaused && (
            <button
              onClick={handlePlay}
              className="btn-3d-accent flex items-center gap-2 px-4 py-2 font-bold text-sm"
              aria-label="Продолжить чтение"
            >
              <span className="text-lg">▶️</span>
              Продолжить
            </button>
          )}

          {isPlaying && (
            <button
              onClick={handlePause}
              className="bg-amber-400 text-amber-900 border-b-4 border-amber-500 rounded-2xl flex items-center gap-2 px-4 py-2 font-bold text-sm transition-all active:translate-y-1 active:border-b-0 active:mb-1"
              aria-label="Пауза"
            >
              <span className="text-lg">⏸️</span>
              Пауза
            </button>
          )}

          {(isPlaying || isPaused) && (
            <button
              onClick={handleStop}
              className="bg-rose-400 text-rose-900 border-b-4 border-rose-500 rounded-2xl flex items-center gap-2 px-4 py-2 font-bold text-sm transition-all active:translate-y-1 active:border-b-0 active:mb-1"
              aria-label="Остановить чтение"
            >
              <span className="text-lg">⏹️</span>
              Остановить
            </button>
          )}
        </div>
      </div>

      <div className="w-full h-px bg-[var(--border-color)]"></div>

      <div className="text-[var(--muted-fg)] leading-relaxed space-y-4">
        {content.split("\n\n").map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
