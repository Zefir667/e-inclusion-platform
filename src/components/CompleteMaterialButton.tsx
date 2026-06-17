"use client";

import { useState } from "react";
import { useGame } from "./GameContext";

export default function CompleteMaterialButton({ materialId, xpReward = 50 }: { materialId: number, xpReward?: number }) {
  const { addXP, completedMaterials } = useGame();
  const [justCompleted, setJustCompleted] = useState(false);

  const isCompleted = completedMaterials.includes(materialId) || justCompleted;

  const handleComplete = () => {
    if (!isCompleted) {
      addXP(xpReward, materialId); // Give xpReward per material
      setJustCompleted(true);
    }
  };

  return (
    <div className={`border-4 rounded-[2rem] p-6 flex flex-col sm:flex-row justify-between items-center gap-4 mt-4 transition-all duration-500 ${
      isCompleted 
        ? "bg-[var(--card)] border-green-300 dark:border-green-800" 
        : "bg-[var(--card)] border-green-100 dark:border-green-900/30"
    }`}>
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black transition-colors ${
          isCompleted 
            ? "bg-green-500 text-white" 
            : "bg-green-100 text-green-600"
        }`}>
          ✓
        </div>
        <span className="text-lg font-black text-[var(--foreground)]">
          {isCompleted ? "Урок пройден!" : "Завершили изучение?"}
        </span>
      </div>
      <button 
        onClick={handleComplete}
        disabled={isCompleted}
        className={`px-8 py-4 w-full sm:w-auto text-white font-black rounded-2xl transition-all ${
          isCompleted 
            ? "bg-green-300 dark:bg-green-800 cursor-not-allowed opacity-70" 
            : "btn-3d-primary bg-green-500 hover:bg-green-400 border-green-600 shadow-green-600"
        }`}
      >
        {isCompleted ? "+50 XP Получено" : "Получить очки опыта!"}
      </button>
    </div>
  );
}
