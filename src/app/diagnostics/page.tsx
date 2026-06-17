"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DiagnosticsPage() {
  const { t } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  // Reconstruct QUESTIONS from translations
  const QUESTIONS = [0, 1, 2, 3].map(idx => ({
    id: idx + 1,
    text: t(`diagnosticsPage.questions.${idx}.text`),
    options: [
      { text: t(`diagnosticsPage.questions.${idx}.options.0`), score: 0 },
      { text: t(`diagnosticsPage.questions.${idx}.options.1`), score: 1 },
      { text: t(`diagnosticsPage.questions.${idx}.options.2`), score: 2 }
    ]
  }));

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const getResult = () => {
    const totalScore = answers.reduce((a, b) => a + b, 0);

    if (totalScore <= 2) {
      return {
        title: t("diagnosticsPage.results.normal.title"),
        desc: t("diagnosticsPage.results.normal.desc"),
        color: "text-green-500",
        bg: "bg-green-100",
        border: "border-green-200"
      };
    } else if (totalScore <= 5) {
      return {
        title: t("diagnosticsPage.results.attention.title"),
        desc: t("diagnosticsPage.results.attention.desc"),
        color: "text-yellow-500",
        bg: "bg-yellow-100",
        border: "border-yellow-200"
      };
    } else {
      return {
        title: t("diagnosticsPage.results.specialist.title"),
        desc: t("diagnosticsPage.results.specialist.desc"),
        color: "text-red-500",
        bg: "bg-red-100",
        border: "border-red-200"
      };
    }
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-[var(--background)] py-12 px-4 sm:px-8 max-w-3xl mx-auto flex flex-col">
      <div className="mb-8">
        <Link href="/dashboard" className="text-sm font-bold text-[var(--muted-fg)] hover:text-[var(--primary)] transition-colors">
          {t("diagnosticsPage.backToDashboard")}
        </Link>
      </div>

      <div className="bg-[var(--card)] border-4 border-[var(--border-color)] rounded-[3rem] p-8 md:p-12 shadow-xl animate-fade-in-up">
        
        {!isFinished ? (
          <div className="flex flex-col gap-8">
            <div className="flex justify-between items-center border-b-2 border-[var(--muted)] pb-4">
              <h1 className="text-2xl font-black text-[var(--foreground)]">{t("diagnosticsPage.title")}</h1>
              <span className="text-sm font-extrabold text-[var(--muted-fg)] bg-[var(--muted)] px-4 py-2 rounded-xl">
                {t("diagnosticsPage.questionOf").replace("{current}", String(currentQuestionIndex + 1)).replace("{total}", String(QUESTIONS.length))}
              </span>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-extrabold text-[var(--foreground)] leading-snug">
                {currentQuestion.text}
              </h2>

              <div className="flex flex-col gap-3">
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(opt.score)}
                    className="text-left p-5 rounded-2xl border-2 border-[var(--border-color)] bg-[var(--background)] hover:border-[var(--primary)] hover:bg-[var(--primary)]/5 transition-all text-lg font-bold text-[var(--foreground)] active:scale-95"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center gap-6 animate-fade-in-up">
            <div className="w-24 h-24 bg-[var(--accent)]/10 text-5xl rounded-full flex items-center justify-center border-4 border-[var(--accent)]/20 mb-4">
              📝
            </div>
            <h1 className="text-3xl font-black text-[var(--foreground)]">{t("diagnosticsPage.testFinished")}</h1>
            
            {(() => {
              const res = getResult();
              return (
                <div className={`w-full p-6 rounded-3xl border-4 ${res.border} ${res.bg} flex flex-col gap-3 mb-4`}>
                  <h3 className={`text-2xl font-black ${res.color}`}>{res.title}</h3>
                  <p className="text-gray-700 font-bold leading-relaxed">{res.desc}</p>
                </div>
              );
            })()}

            <div className="flex flex-col sm:flex-row gap-4 w-full mt-4">
              <button 
                onClick={() => {
                  setCurrentQuestionIndex(0);
                  setAnswers([]);
                  setIsFinished(false);
                }}
                className="btn-3d-secondary flex-1 py-4 text-lg"
              >
                {t("diagnosticsPage.retryBtn")}
              </button>
              <Link href="/map" className="btn-3d-primary flex-1 py-4 text-lg">
                {t("diagnosticsPage.mapBtn")}
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
