"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { AccessibilityTrigger } from "./AccessibilityToolbar";

interface ClientHeaderProps {
  user: boolean;
  firstName: string;
}

export default function ClientHeader({ user, firstName }: ClientHeaderProps) {
  const { t, language, setLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-[var(--card)]/90 backdrop-blur-xl border-b-2 border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 md:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] border-b-4 border-[var(--primary-shadow)] flex items-center justify-center font-black text-white text-2xl transition-transform group-hover:translate-y-1 group-hover:border-b-0 group-hover:mt-1">
            E
          </div>
          <span className="text-2xl font-black tracking-tight text-[var(--foreground)]">
            E-<span className="text-[var(--accent)]">Inclusion</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-semibold mx-4">
          <a href="/#about" className="hover:text-[var(--primary)] transition-colors whitespace-nowrap">{t("header.about")}</a>
          <a href="/#features" className="hover:text-[var(--primary)] transition-colors whitespace-nowrap">{t("header.features")}</a>
          <a href="/materials" className="hover:text-[var(--primary)] transition-colors whitespace-nowrap">{t("header.materials")}</a>
          <a href="/map" className="hover:text-[var(--primary)] transition-colors whitespace-nowrap">{t("header.map")}</a>
          <a href="/knowledge" className="hover:text-[var(--primary)] transition-colors whitespace-nowrap">{t("header.knowledge")}</a>
          <a href="/community" className="hover:text-[var(--primary)] transition-colors whitespace-nowrap">{t("header.community")}</a>
        </nav>

        {/* Right side: Accessibility + Auth */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center bg-[var(--muted)] rounded-xl p-1 border border-[var(--border-color)] shrink-0">
            <button
              onClick={() => setLanguage("ru")}
              className={`px-2 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                language === "ru" ? "bg-[var(--card)] text-[var(--primary)] shadow-sm" : "text-[var(--muted-fg)] hover:text-[var(--foreground)]"
              }`}
            >
              RU
            </button>
            <button
              onClick={() => setLanguage("kk")}
              className={`px-2 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                language === "kk" ? "bg-[var(--card)] text-[var(--primary)] shadow-sm" : "text-[var(--muted-fg)] hover:text-[var(--foreground)]"
              }`}
            >
              KZ
            </button>
          </div>

          <div className="shrink-0 hidden md:block">
            <AccessibilityTrigger />
          </div>

          {user ? (
            <a href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--primary)]/10 border-2 border-[var(--primary)]/20 hover:bg-[var(--primary)]/20 transition-all cursor-pointer group shrink-0">
              <div className="w-8 h-8 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-black text-sm group-hover:scale-105 transition-transform shadow-sm">
                {firstName.charAt(0)}
              </div>
              <span className="text-sm font-black hidden sm:block text-[var(--primary)]">{t("header.dashboard")}</span>
            </a>
          ) : (
            <a href="/login" className="text-xs font-bold px-4 py-2.5 rounded-xl bg-[var(--muted)] border border-[var(--border-color)] hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/40 transition-all active:scale-95 shrink-0">
              {t("header.login")}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
