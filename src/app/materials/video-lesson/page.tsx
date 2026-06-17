"use client";

import InclusiveVideoPlayer from "@/components/InclusiveVideoPlayer";
import Link from "next/link";
import CompleteMaterialButton from "@/components/CompleteMaterialButton";
import { useLanguage } from "@/contexts/LanguageContext";

export default function VideoLessonPage() {
  const { t } = useLanguage();

  // Checkpoints for attention check
  const checkpoints = [
    {
      time: 5, // show quiz at 5 seconds for demonstration purposes
      question: t("videoLessonPage.quiz.question"),
      options: [
        t("videoLessonPage.quiz.options.0"), 
        t("videoLessonPage.quiz.options.1"), 
        t("videoLessonPage.quiz.options.2")
      ],
      correctAnswer: 1 // index of correct option
    }
  ];

  return (
    <div className="py-12 px-4 md:px-8 max-w-5xl mx-auto flex flex-col gap-10 animate-fade-in-up">
      <div className="flex flex-col gap-2">
        <Link href="/materials" className="text-sm font-bold text-[var(--muted-fg)] hover:text-[var(--primary)] transition-colors">
          {t("videoLessonPage.backToMaterials")}
        </Link>
        <h1 className="text-3xl md:text-4xl font-black text-[var(--foreground)] mt-4">
          {t("videoLessonPage.title")}
        </h1>
        <p className="text-[var(--muted-fg)] font-bold">
          {t("videoLessonPage.subtitle")}
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {/* Placeholder video from W3Schools for demo */}
        <InclusiveVideoPlayer 
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" 
          checkpoints={checkpoints} 
        />
        
        <div className="bg-[var(--card)] border-2 border-[var(--border-color)] p-6 rounded-3xl flex justify-between items-center shadow-sm">
          <div>
            <h3 className="font-extrabold text-[var(--foreground)]">{t("videoLessonPage.completedTitle")}</h3>
            <p className="text-sm font-semibold text-[var(--muted-fg)] mt-1">{t("videoLessonPage.completedDesc")}</p>
          </div>
          <CompleteMaterialButton materialId={100} xpReward={50} />
        </div>
      </div>
    </div>
  );
}
