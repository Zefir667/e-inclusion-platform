"use client";

import { useLanguage } from "../../contexts/LanguageContext";

export default function PrivacyPage() {
  const { t } = useLanguage();
  const sections = t("privacyPage.sections") as { title: string, content: string }[];

  return (
    <div className="py-12 px-4 md:px-8 max-w-3xl mx-auto flex flex-col gap-8 animate-fade-in-up">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl md:text-5xl font-black text-[var(--foreground)]">
          {t("privacyPage.title")} <span className="text-[var(--primary)]">{t("privacyPage.titleHighlight")}</span>
        </h1>
        <p className="text-sm font-bold text-[var(--muted-fg)] uppercase tracking-widest">
          {t("privacyPage.lastUpdated")}
        </p>
      </div>

      <div className="prose prose-lg prose-headings:font-black prose-p:font-semibold prose-p:text-[var(--muted-fg)] max-w-none bg-[var(--card)] border-2 border-[var(--border-color)] rounded-[2rem] p-8 md:p-12 shadow-sm">
        {sections && sections.map((section, idx) => (
          <div key={idx}>
            <h2>{section.title}</h2>
            <p>{section.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
