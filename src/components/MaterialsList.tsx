"use client";

import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

type Material = {
  id: number;
  title: string;
  description: string;
  category: string;
  level: string;
  color: string;
  icon: string;
};

export default function MaterialsList({ materials }: { materials: Material[] }) {
  const [activeFilterKey, setActiveFilterKey] = useState("all");
  const { t } = useLanguage();

  const filterKeys = ["all", "video", "audio", "health", "interactive", "text"];
  
  // Create a mapping from standard string to translation key
  const categoryToKey: Record<string, string> = {
    "Видео": "video",
    "Аудио": "audio",
    "Здоровье": "health",
    "Интерактив": "interactive",
    "Текст": "text"
  };

  const filteredMaterials =
    activeFilterKey === "all"
      ? materials
      : materials.filter((m) => categoryToKey[m.category] === activeFilterKey);

  return (
    <div className="flex flex-col gap-10">
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3">
        {filterKeys.map((catKey) => (
          <button
            key={catKey}
            onClick={() => setActiveFilterKey(catKey)}
            className={`px-6 py-3 rounded-full font-bold text-sm shadow-sm transition-all duration-300 ${
              activeFilterKey === catKey
                ? "bg-[var(--primary)] text-white scale-105"
                : "bg-[var(--card)] border-2 border-[var(--border-color)] text-[var(--muted-fg)] hover:border-[var(--primary)]"
            }`}
          >
            {t(`materialsPage.filters.${catKey}`)}
          </button>
        ))}
      </div>

      {/* Grid of Materials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMaterials.map((item) => {
          // Resolve translated texts from the catalog mapping
          const catalogItem = t(`materialsPage.catalog`)[item.id] as any;
          const translatedTitle = catalogItem?.title || item.title;
          const translatedDesc = catalogItem?.description || item.description;
          const translatedLevel = catalogItem?.level || item.level;
          const translatedCat = t(`materialsPage.filters.${categoryToKey[item.category]}`) || item.category;

          return (
            <div
              key={item.id}
              className="flex flex-col bg-[var(--card)] border-2 border-[var(--border-color)] rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
            >
              {/* Card Header (Icon & Badge) */}
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 flex items-center justify-center text-4xl bg-[var(--background)] rounded-2xl border-2 border-[var(--border-color)] shadow-sm">
                  {item.icon}
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border-2 ${item.color}`}
                >
                  {translatedCat}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-col gap-2 mb-8 flex-grow">
                <div className="text-xs font-bold text-[var(--muted-fg)]">
                  {t("materialsPage.level")} {translatedLevel}
                </div>
                <h3 className="text-xl font-extrabold text-[var(--foreground)] leading-tight">
                  {translatedTitle}
                </h3>
                <p className="text-sm font-semibold text-[var(--muted-fg)] line-clamp-3">
                  {translatedDesc}
                </p>
              </div>

              {/* Card Footer */}
              <a
                href={`/materials/${item.id}`}
                className="btn-3d-secondary w-full py-3 mt-auto text-center block leading-loose text-sm font-black"
              >
                {t("materialsPage.startBtn")}
              </a>
            </div>
          );
        })}

        {filteredMaterials.length === 0 && (
          <div className="col-span-full py-12 text-center text-[var(--muted-fg)] font-bold text-lg">
            {t("materialsPage.empty")}
          </div>
        )}
      </div>
    </div>
  );
}
