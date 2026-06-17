"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function ClientFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--card)] transition-colors duration-300 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] flex items-center justify-center font-bold text-white text-sm">
                E
              </div>
              <span className="text-lg font-extrabold">
                E-<span className="text-gradient">Inclusion</span>
              </span>
            </div>
            <p className="text-sm text-[var(--muted-fg)] leading-relaxed max-w-xs">
              {t("footer.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted-fg)]">
              {t("footer.navigation")}
            </h3>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="/#about" className="hover:text-[var(--primary)] transition-colors">{t("header.about")}</a>
              <a href="/#features" className="hover:text-[var(--primary)] transition-colors">{t("header.features")}</a>
              <a href="/materials" className="hover:text-[var(--primary)] transition-colors">{t("header.materials")}</a>
              <a href="/map" className="hover:text-[var(--primary)] transition-colors">{t("header.map")}</a>
              <a href="/knowledge" className="hover:text-[var(--primary)] transition-colors">{t("header.knowledge")}</a>
              <a href="/dashboard" className="hover:text-[var(--primary)] transition-colors">{t("header.dashboard")}</a>
            </nav>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted-fg)]">
              {t("footer.support")}
            </h3>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="/help" className="hover:text-[var(--primary)] transition-colors">{t("footer.help")}</a>
              <a href="/privacy" className="hover:text-[var(--primary)] transition-colors">{t("footer.privacy")}</a>
              <a href="/terms" className="hover:text-[var(--primary)] transition-colors">{t("footer.terms")}</a>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--border-color)] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs text-[var(--muted-fg)]">
            © {new Date().getFullYear()} E-Inclusion. {t("footer.rights")}
          </span>
          <span className="text-xs text-[var(--muted-fg)] flex items-center gap-1.5">
            {t("footer.madeWith")} <span className="text-red-400 animate-wiggle inline-block">❤️</span> {t("footer.madeFor")}
          </span>
        </div>
      </div>
    </footer>
  );
}
