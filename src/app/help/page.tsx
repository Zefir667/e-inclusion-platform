"use client";

import { useLanguage } from "../../contexts/LanguageContext";

export default function HelpPage() {
  const { t } = useLanguage();
  const faqs = t("helpPage.faqs") as { q: string, a: string }[];

  return (
    <div className="py-12 px-4 md:px-8 max-w-4xl mx-auto flex flex-col gap-10 animate-fade-in-up">
      <div className="flex flex-col gap-4 text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[var(--foreground)]">
          {t("helpPage.title")} <span className="text-[var(--primary)]">{t("helpPage.titleHighlight")}</span>
        </h1>
        <p className="text-lg font-bold text-[var(--muted-fg)]">
          {t("helpPage.subtitle")}
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="text-2xl font-black">{t("helpPage.faqTitle")}</h2>
        
        <div className="flex flex-col gap-4">
          {faqs && faqs.map((faq, idx) => (
            <div key={idx} className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-extrabold mb-2">{faq.q}</h3>
              <p className="text-[var(--muted-fg)] font-semibold">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border-2 border-blue-200 rounded-[2rem] p-8 md:p-12 text-center flex flex-col items-center gap-4 mt-8">
        <div className="text-4xl">💌</div>
        <h2 className="text-2xl font-black text-blue-900">{t("helpPage.notFoundTitle")}</h2>
        <p className="font-bold text-blue-800/80 mb-4">
          {t("helpPage.notFoundDesc")}
        </p>
        <button className="btn-3d-primary px-8">{t("helpPage.btnSupport")}</button>
      </div>
    </div>
  )
}
