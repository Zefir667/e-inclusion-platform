"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface KnowledgeItem {
  id: number;
  category: "law" | "teacher" | "parent";
  title: string;
  shortDesc: string;
  fullText: string;
  icon: string;
  color: string;
}

export default function KnowledgePage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "law" | "teacher" | "parent">("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const KNOWLEDGE_BASE: KnowledgeItem[] = [
    { id: 1, category: "law", icon: "📜", color: "blue", title: t("knowledgePage.catalog.1.title"), shortDesc: t("knowledgePage.catalog.1.shortDesc"), fullText: t("knowledgePage.catalog.1.fullText") },
    { id: 2, category: "law", icon: "🌍", color: "blue", title: t("knowledgePage.catalog.2.title"), shortDesc: t("knowledgePage.catalog.2.shortDesc"), fullText: t("knowledgePage.catalog.2.fullText") },
    { id: 3, category: "law", icon: "🏛️", color: "blue", title: t("knowledgePage.catalog.3.title"), shortDesc: t("knowledgePage.catalog.3.shortDesc"), fullText: t("knowledgePage.catalog.3.fullText") },
    { id: 4, category: "law", icon: "⚖️", color: "blue", title: t("knowledgePage.catalog.4.title"), shortDesc: t("knowledgePage.catalog.4.shortDesc"), fullText: t("knowledgePage.catalog.4.fullText") },
    { id: 5, category: "teacher", icon: "👀", color: "green", title: t("knowledgePage.catalog.5.title"), shortDesc: t("knowledgePage.catalog.5.shortDesc"), fullText: t("knowledgePage.catalog.5.fullText") },
    { id: 6, category: "teacher", icon: "🦻", color: "green", title: t("knowledgePage.catalog.6.title"), shortDesc: t("knowledgePage.catalog.6.shortDesc"), fullText: t("knowledgePage.catalog.6.fullText") },
    { id: 7, category: "teacher", icon: "🧩", color: "green", title: t("knowledgePage.catalog.7.title"), shortDesc: t("knowledgePage.catalog.7.shortDesc"), fullText: t("knowledgePage.catalog.7.fullText") },
    { id: 8, category: "parent", icon: "👨‍👩‍👦", color: "orange", title: t("knowledgePage.catalog.8.title"), shortDesc: t("knowledgePage.catalog.8.shortDesc"), fullText: t("knowledgePage.catalog.8.fullText") },
    { id: 9, category: "parent", icon: "📋", color: "orange", title: t("knowledgePage.catalog.9.title"), shortDesc: t("knowledgePage.catalog.9.shortDesc"), fullText: t("knowledgePage.catalog.9.fullText") },
    { id: 10, category: "parent", icon: "🛡️", color: "orange", title: t("knowledgePage.catalog.10.title"), shortDesc: t("knowledgePage.catalog.10.shortDesc"), fullText: t("knowledgePage.catalog.10.fullText") },
  ];

  const filteredData = useMemo(() => {
    return KNOWLEDGE_BASE.filter(item => {
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.fullText.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, KNOWLEDGE_BASE]);

  const toggleExpand = (id: number) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <div className="py-12 px-4 md:px-8 max-w-5xl mx-auto flex flex-col gap-10 animate-fade-in-up min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col gap-4 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-[var(--foreground)] tracking-tight">
          {t("knowledgePage.title")} <span className="text-[var(--primary)]">{t("knowledgePage.titleHighlight")}</span>
        </h1>
        <p className="text-lg font-bold text-[var(--muted-fg)] max-w-2xl mx-auto">
          {t("knowledgePage.subtitle")}
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-6 bg-[var(--card)] p-6 md:p-8 rounded-[2rem] border-2 border-[var(--border-color)] shadow-sm sticky top-20 z-10">
        
        {/* Search Bar */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-2xl">
            🔍
          </div>
          <input 
            type="text" 
            placeholder={t("knowledgePage.searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--muted-fg)] text-lg font-bold focus:outline-none focus:border-[var(--primary)] transition-colors shadow-inner"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          <button 
            onClick={() => setActiveCategory("all")}
            className={`px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider transition-all border-b-4 active:border-b-0 active:translate-y-1 ${
              activeCategory === "all" 
                ? "bg-[var(--primary)] text-white border-[var(--primary-shadow)]" 
                : "bg-[var(--muted)] text-[var(--muted-fg)] border-[var(--border-color)] hover:bg-[var(--border-color)]"
            }`}
          >
            {t("knowledgePage.filters.all")}
          </button>
          <button 
            onClick={() => setActiveCategory("law")}
            className={`px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider transition-all border-b-4 active:border-b-0 active:translate-y-1 ${
              activeCategory === "law" 
                ? "bg-blue-500 text-white border-blue-700" 
                : "bg-[var(--muted)] text-[var(--muted-fg)] border-[var(--border-color)] hover:bg-[var(--border-color)]"
            }`}
          >
            {t("knowledgePage.filters.law")}
          </button>
          <button 
            onClick={() => setActiveCategory("teacher")}
            className={`px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider transition-all border-b-4 active:border-b-0 active:translate-y-1 ${
              activeCategory === "teacher" 
                ? "bg-green-500 text-white border-green-700" 
                : "bg-[var(--muted)] text-[var(--muted-fg)] border-[var(--border-color)] hover:bg-[var(--border-color)]"
            }`}
          >
            {t("knowledgePage.filters.teacher")}
          </button>
          <button 
            onClick={() => setActiveCategory("parent")}
            className={`px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider transition-all border-b-4 active:border-b-0 active:translate-y-1 ${
              activeCategory === "parent" 
                ? "bg-orange-500 text-white border-orange-700" 
                : "bg-[var(--muted)] text-[var(--muted-fg)] border-[var(--border-color)] hover:bg-[var(--border-color)]"
            }`}
          >
            {t("knowledgePage.filters.parent")}
          </button>
        </div>
      </div>

      {/* Results List */}
      <div className="flex flex-col gap-4">
        {filteredData.length === 0 ? (
          <div className="text-center py-20 bg-[var(--card)] rounded-[2rem] border-2 border-dashed border-[var(--border-color)]">
            <span className="text-6xl mb-4 block">🧐</span>
            <h3 className="text-2xl font-black text-[var(--foreground)]">{t("knowledgePage.notFoundTitle")}</h3>
            <p className="text-[var(--muted-fg)] font-bold mt-2">{t("knowledgePage.notFoundDesc")}</p>
          </div>
        ) : (
          filteredData.map((item) => {
            const isExpanded = expandedId === item.id;
            
            // Define colors based on category
            let colorClasses = "";
            let badgeText = "";
            if (item.category === 'law') {
              colorClasses = "bg-blue-100 text-blue-700 border-blue-200";
              badgeText = t("knowledgePage.badges.law");
            } else if (item.category === 'teacher') {
              colorClasses = "bg-green-100 text-green-700 border-green-200";
              badgeText = t("knowledgePage.badges.teacher");
            } else {
              colorClasses = "bg-orange-100 text-orange-700 border-orange-200";
              badgeText = t("knowledgePage.badges.parent");
            }

            return (
              <div 
                key={item.id} 
                className={`bg-[var(--card)] border-2 rounded-[1.5rem] overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'border-[var(--primary)] shadow-md' : 'border-[var(--border-color)] shadow-sm hover:border-[var(--muted-fg)]'
                }`}
              >
                {/* Header (Clickable) */}
                <button 
                  onClick={() => toggleExpand(item.id)}
                  className="w-full text-left p-6 md:p-8 flex items-start gap-4 md:gap-6 focus:outline-none focus:bg-[var(--muted)]/50 transition-colors"
                >
                  <div className="text-4xl md:text-5xl flex-shrink-0">{item.icon}</div>
                  <div className="flex flex-col gap-2 flex-grow">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${colorClasses}`}>
                        {badgeText}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-[var(--foreground)] leading-tight">{item.title}</h3>
                    <p className="text-sm font-bold text-[var(--muted-fg)]">{item.shortDesc}</p>
                  </div>
                  <div className="flex-shrink-0 ml-auto flex items-center justify-center w-10 h-10 rounded-full bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--muted-fg)]">
                    <svg 
                      className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[var(--primary)]' : ''}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Expanded Content */}
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-6 md:p-8 pt-0 border-t border-[var(--border-color)]/50 mt-2 text-[var(--foreground)]">
                      <div className="bg-[var(--muted)] p-5 md:p-6 rounded-2xl border-l-4 border-[var(--primary)] text-sm md:text-base font-bold leading-relaxed whitespace-pre-wrap">
                        {item.fullText}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
