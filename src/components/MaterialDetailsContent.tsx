"use client";

import InteractiveAlphabet from "@/components/InteractiveAlphabet";
import CompleteMaterialButton from "@/components/CompleteMaterialButton";
import { useLanguage } from "@/contexts/LanguageContext";

export default function MaterialDetailsContent({ material }: { material: any }) {
  const { t } = useLanguage();

  // Resolve translations
  const catalogItem = t(`materialsPage.catalog`)[material.id] as any;
  const translatedTitle = catalogItem?.title || material.title;
  const translatedDesc = catalogItem?.description || material.description;
  const translatedLevel = catalogItem?.level || material.level;
  const translatedContent = catalogItem?.content || material.content;
  
  // Category translation
  const categoryToKey: Record<string, string> = {
    "Видео": "video",
    "Аудио": "audio",
    "Здоровье": "health",
    "Интерактив": "interactive",
    "Текст": "text"
  };
  const translatedCat = t(`materialsPage.filters.${categoryToKey[material.category]}`) || material.category;

  return (
    <div className="py-10 px-4 md:px-8 max-w-5xl mx-auto flex flex-col gap-8 animate-fade-in-up">
      {/* Back Button & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <a href="/materials" className="w-10 h-10 rounded-2xl bg-[var(--card)] border-2 border-[var(--border-color)] flex items-center justify-center text-xl font-bold hover:bg-[var(--muted)] transition-colors active:scale-95 shadow-sm">
          ←
        </a>
        <div className="flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-widest text-[var(--muted-fg)]">{t("materialsPage.title")} • {translatedCat}</span>
          <span className="text-sm font-bold text-[var(--primary)]">{translatedLevel}</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-[2rem] bg-[var(--card)] border-2 border-[var(--border-color)] flex items-center justify-center text-4xl shadow-sm shrink-0">
            {material.icon}
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[var(--foreground)] leading-tight">
            {translatedTitle}
          </h1>
        </div>
        <p className="text-lg font-bold text-[var(--muted-fg)] mt-2">
          {translatedDesc}
        </p>
      </div>

      {/* Conditional Media / Interactive Section */}
      
      {/* 1. VIDEO */}
      {material.category === "Видео" && material.videoUrl && (
        <div className="w-full aspect-video bg-black rounded-[2rem] overflow-hidden border-4 border-[var(--card)] shadow-2xl relative group">
          <iframe 
            className="w-full h-full"
            src={material.videoUrl} 
            title={translatedTitle} 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      )}

      {/* 2. AUDIO */}
      {material.category === "Аудио" && (
        <div className="w-full bg-[var(--card)] p-10 rounded-[2rem] border-4 border-[var(--border-color)] shadow-sm flex flex-col items-center justify-center gap-6">
           <div className="w-24 h-24 bg-cyan-100 text-cyan-600 rounded-[2rem] flex items-center justify-center text-5xl shadow-inner border-2 border-cyan-200 animate-pulse">
             🎧
           </div>
           <div className="text-center">
             <h3 className="text-2xl font-black text-[var(--foreground)]">{t("materialsPage.details.audioTitle")}</h3>
             <p className="font-bold text-[var(--muted-fg)] mt-2">{t("materialsPage.details.audioDesc")}</p>
           </div>
           
           {/* If videoUrl is provided (like a youtube audio), embed it with small height */}
           {material.videoUrl ? (
             <iframe 
              className="w-full max-w-lg h-24 rounded-2xl shadow-md border-2 border-[var(--border-color)]"
              src={material.videoUrl} 
              title={translatedTitle} 
              frameBorder="0" 
              allow="autoplay; encrypted-media"
            ></iframe>
           ) : (
             <audio className="w-full max-w-lg mt-4" controls>
               <source src="#" type="audio/mpeg" />
               {t("materialsPage.details.audioFallback")}
             </audio>
           )}
        </div>
      )}

      {/* 3. TEXT */}
      {material.category === "Текст" && (
        <div className="w-full bg-[var(--card)] p-8 md:p-14 rounded-[2.5rem] border-4 border-[var(--border-color)] shadow-sm relative overflow-hidden">
           
           <article className="prose prose-xl md:prose-2xl prose-headings:font-black prose-p:font-bold prose-p:leading-loose text-[var(--foreground)] max-w-none relative z-10">
             <h2 className="text-[var(--foreground)] text-4xl mb-8">{translatedTitle}</h2>
             <div className="text-2xl text-[var(--foreground)] border-l-8 border-[var(--primary)] pl-6 my-8 bg-[var(--primary)]/10 py-6 rounded-r-2xl font-extrabold">
               {translatedContent}
             </div>
             <p className="text-[var(--foreground)] mb-6">
               {t("materialsPage.details.textNote1")}
             </p>
             <p className="text-[var(--foreground)]">
               {t("materialsPage.details.textNote2")}
             </p>
           </article>
        </div>
      )}

      {/* 4. INTERACTIVE */}
      {material.category === "Интерактив" && (
        <InteractiveAlphabet />
      )}

      {/* General Description Section (Only show if NOT text, since text already shows it prominently) */}
      {material.category !== "Текст" && (
        <div className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-[2rem] p-8 shadow-sm flex flex-col gap-6">
          <h2 className="text-2xl font-black text-[var(--foreground)] flex items-center gap-2">
            <span>📖</span> {t("materialsPage.details.lessonDesc")}
          </h2>
          <div className="prose prose-lg prose-p:font-semibold prose-p:text-[var(--muted-fg)] prose-strong:text-[var(--foreground)] max-w-none">
            <p>{translatedContent}</p>
          </div>
        </div>
      )}
        
      {/* Mark as Completed Action */}
      <CompleteMaterialButton materialId={material.id} />

    </div>
  );
}
