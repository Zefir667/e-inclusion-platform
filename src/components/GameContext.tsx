"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import confetti from "canvas-confetti";

type GameState = {
  xp: number;
  streak: number;
  completedMaterials: number[];
  addXP: (amount: number, materialId?: number) => void;
};

const GameContext = createContext<GameState | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState(120);
  const [streak, setStreak] = useState(5);
  const [completedMaterials, setCompletedMaterials] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [toastData, setToastData] = useState<{show: boolean; amount: number; message: string}>({ show: false, amount: 0, message: "" });

  // Load from local storage on mount
  useEffect(() => {
    const savedXp = localStorage.getItem("einclusion_xp");
    const savedStreak = localStorage.getItem("einclusion_streak");
    const savedCompleted = localStorage.getItem("einclusion_completed");

    if (savedXp) setXp(parseInt(savedXp));
    if (savedStreak) setStreak(parseInt(savedStreak));
    if (savedCompleted) setCompletedMaterials(JSON.parse(savedCompleted));
    
    setIsLoaded(true);
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("einclusion_xp", xp.toString());
      localStorage.setItem("einclusion_streak", streak.toString());
      localStorage.setItem("einclusion_completed", JSON.stringify(completedMaterials));
    }
  }, [xp, streak, completedMaterials, isLoaded]);

  const addXP = (amount: number, materialId?: number) => {
    if (materialId !== undefined && completedMaterials.includes(materialId)) {
      return; // Already completed
    }

    setXp((prev) => prev + amount);
    if (materialId !== undefined) {
      setCompletedMaterials((prev) => [...prev, materialId]);
    }
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#1cb0f6", "#58cc02", "#ffc800"]
    });

    // Show toast
    setToastData({ show: true, amount, message: "Отличная работа!" });
    setTimeout(() => setToastData(prev => ({ ...prev, show: false })), 3000);
  };

  return (
    <GameContext.Provider value={{ xp, streak, completedMaterials, addXP }}>
      {children}
      {toastData.show && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] animate-fade-in-up">
          <div className="bg-[var(--card)] border-4 border-[var(--warning)] rounded-3xl p-4 shadow-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--warning)]/20 flex items-center justify-center text-2xl animate-bounce">
              ⭐
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg text-[var(--foreground)]">{toastData.message}</span>
              <span className="text-xl font-black text-[var(--warning)]">+{toastData.amount} XP</span>
            </div>
          </div>
        </div>
      )}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
