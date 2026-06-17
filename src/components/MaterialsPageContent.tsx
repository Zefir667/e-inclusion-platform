"use client";

import React from "react"
import { MATERIALS } from "@/data/materials"
import MaterialsList from "@/components/MaterialsList"
import { useLanguage } from "../contexts/LanguageContext";

export default function MaterialsPageContent() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[80vh] py-12 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-10 animate-fade-in-up">
      
      {/* Header Section */}
      <div className="flex flex-col gap-4 items-center text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[var(--foreground)]">
          {t("materialsPage.title")} <span className="text-[var(--primary)]">{t("materialsPage.titleHighlight")}</span>
        </h1>
        <p className="text-[var(--muted-fg)] font-bold text-lg">
          {t("materialsPage.subtitle")}
        </p>
      </div>

      {/* AR/3D Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-[3rem] p-8 md:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 animate-fade-in-up">
        <div className="flex flex-col gap-4 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full w-fit">
            <span className="text-xl">✨</span>
            <span className="font-bold text-sm tracking-widest uppercase">{t("materialsPage.newFeature")}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black leading-tight">
            {t("materialsPage.arTitle")}
          </h2>
          <p className="text-white/80 font-bold text-lg">
            {t("materialsPage.arDesc")}
          </p>
          <a href="/3d" className="mt-4 bg-white text-blue-600 font-black px-8 py-4 rounded-full w-fit hover:scale-105 transition-transform shadow-lg">
            {t("materialsPage.arBtn")}
          </a>
        </div>
        <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 bg-white/10 rounded-full flex items-center justify-center text-8xl md:text-9xl border-4 border-white/20 animate-bounce" style={{animationDuration: "3s"}}>
          🪐
        </div>
      </div>

      <MaterialsList materials={MATERIALS} />

    </div>
  )
}
