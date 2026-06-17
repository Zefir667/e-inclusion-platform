"use client";

import React from 'react';
import MapWrapper from '@/components/MapWrapper';
import { useLanguage } from '@/contexts/LanguageContext';

export default function MapPageContent() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col py-10 px-4 md:px-8 max-w-[1400px] mx-auto min-h-[calc(100vh-4rem)]">
      <div className="mb-8 animate-fade-in-up flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-bold uppercase tracking-widest border border-[var(--accent)]/20">
            <span>📍 {t("mapPage.interactiveMap")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            {t("mapPage.title")} <span className="text-gradient">{t("mapPage.titleHighlight")}</span>
          </h1>
          <p className="text-lg text-[var(--muted-fg)] max-w-3xl leading-relaxed">
            {t("mapPage.subtitle")}
          </p>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[600px] h-[70vh] relative animate-fade-in-up animation-delay-200">
        <div className="absolute -inset-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-[1.25rem] blur opacity-20 pointer-events-none"></div>
        <MapWrapper />
      </div>
    </div>
  );
}
