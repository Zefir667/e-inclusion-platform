"use client";

import ARViewer from "@/components/ARViewer";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ARPageContent() {
  const { t } = useLanguage();

  return (
    <div className="py-12 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-10 animate-fade-in-up">
      <div className="flex flex-col gap-2">
        <Link href="/materials" className="text-sm font-bold text-[var(--muted-fg)] hover:text-[var(--primary)] transition-colors">
          {t("arPage.backToMaterials")}
        </Link>
        <h1 className="text-3xl md:text-4xl font-black text-[var(--foreground)] mt-4">
          {t("arPage.title")} 🪐
        </h1>
        <p className="text-[var(--muted-fg)] font-bold max-w-3xl">
          {t("arPage.subtitle")}
        </p>
      </div>

      <div className="bg-[var(--card)] border-4 border-[var(--border-color)] rounded-[3rem] p-6 shadow-xl flex justify-center">
        <ARViewer />
      </div>
    </div>
  );
}
