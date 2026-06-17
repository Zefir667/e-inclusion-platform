"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative overflow-hidden py-20 md:py-32 px-4">
        {/* Decorative blobs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-[var(--primary)]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--accent)]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--primary)]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-7 text-left animate-fade-in-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full
                            bg-[var(--primary)]/10 border border-[var(--primary)]/25 text-[var(--primary)]
                            text-sm font-bold uppercase tracking-widest shadow-sm">
              <span className="text-lg animate-wiggle inline-block">🌍</span>
              {t("hero.badge")}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold leading-[1.15] tracking-tight text-[var(--foreground)]">
              {t("hero.title")} <br />
              <span className="text-gradient">{t("hero.titleHighlight")}</span>
              <br />
              <span className="relative inline-block">
                {t("hero.titleEnd")}
                <svg
                  className="absolute -bottom-2 left-0 w-full text-[var(--accent)]"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 8 Q50 2 100 7 T198 5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[var(--muted-fg)] leading-relaxed max-w-lg">
              <strong className="text-[var(--foreground)]">E-Inclusion</strong> — {t("hero.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-start mt-2">
              <a
                id="hero-cta-register"
                href="/register"
                className="btn-3d-primary inline-flex items-center justify-center gap-3 px-8 py-4 font-black text-lg"
              >
                <span className="text-2xl">🚀</span>
                {t("hero.btnStart")}
              </a>
              <a
                id="hero-cta-learn"
                href="/map"
                className="btn-3d-secondary inline-flex items-center justify-center gap-3 px-8 py-4 font-bold text-lg"
              >
                {t("hero.btnMap")}
                <span className="text-2xl">📍</span>
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 justify-start mt-4 text-sm text-[var(--muted-fg)]">
              <div className="flex -space-x-3">
                {["🧑‍🦯", "👩‍🦽", "🧏", "🧑‍🎓"].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-[var(--muted)] border-2 border-[var(--background)]
                               flex items-center justify-center text-lg shadow-sm relative"
                    style={{ zIndex: 10 - i }}
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[var(--foreground)] text-base">150+ {t("hero.statUsers").split(' ')[1]}</span>
                <span className="text-xs">{t("hero.statUsers")}</span>
              </div>
            </div>
          </div>

          {/* Hero Illustration (Right Column) */}
          <div className="relative w-full h-full min-h-[400px] lg:min-h-[550px] flex items-center justify-center animate-fade-in-up animation-delay-200 order-1 lg:order-2">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Main Background Panel */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/5 rounded-[2.5rem] border border-[var(--primary)]/20 shadow-2xl backdrop-blur-md transform rotate-3"></div>
              
              {/* Dashboard Mockup Panel */}
              <div className="absolute inset-4 bg-[var(--card)] rounded-[2rem] border border-[var(--border-color)] shadow-xl overflow-hidden flex flex-col transform -rotate-3 transition-transform hover:rotate-0 duration-500">
                {/* Header Mockup */}
                <div className="h-14 border-b border-[var(--border-color)] flex items-center px-6 gap-3 bg-[var(--muted)]/30">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <div className="ml-4 h-4 w-32 bg-[var(--muted)] rounded-full"></div>
                </div>
                
                {/* Content Mockup */}
                <div className="flex-1 p-6 flex flex-col gap-6">
                  {/* Title & Progress */}
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col gap-2">
                      <div className="h-6 w-48 bg-[var(--primary)]/20 rounded-lg"></div>
                      <div className="h-4 w-32 bg-[var(--muted)] rounded-md"></div>
                    </div>
                    <div className="w-16 h-16 rounded-full border-4 border-[var(--accent)] flex items-center justify-center">
                      <span className="text-lg font-bold text-[var(--foreground)]">85%</span>
                    </div>
                  </div>

                  {/* Course Cards Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[var(--muted)]/50 rounded-2xl p-4 flex flex-col gap-3 border border-[var(--border-color)]">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-xl">📘</div>
                      <div className="h-4 w-full bg-[var(--background)] rounded-md"></div>
                      <div className="h-3 w-2/3 bg-[var(--background)] rounded-md"></div>
                    </div>
                    <div className="bg-[var(--muted)]/50 rounded-2xl p-4 flex flex-col gap-3 border border-[var(--border-color)]">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-xl">⭐</div>
                      <div className="h-4 w-full bg-[var(--background)] rounded-md"></div>
                      <div className="h-3 w-2/3 bg-[var(--background)] rounded-md"></div>
                    </div>
                  </div>

                  {/* Audio Player Mockup */}
                  <div className="mt-auto bg-[var(--primary)]/10 rounded-2xl p-4 border border-[var(--primary)]/20 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-lg pl-1">
                      ▶
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="h-3 w-1/2 bg-[var(--primary)]/30 rounded-full"></div>
                      <div className="h-1.5 w-full bg-[var(--primary)]/20 rounded-full overflow-hidden">
                        <div className="h-full w-1/3 bg-[var(--primary)]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative badges */}
              <div className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl bg-[var(--card)] border border-[var(--border-color)] flex items-center justify-center text-4xl shadow-xl animate-float animation-delay-200">
                🎓
              </div>
              <div className="absolute -bottom-8 -left-6 w-24 h-24 rounded-3xl bg-[var(--card)] border border-[var(--border-color)] flex items-center justify-center text-5xl shadow-xl animate-float animation-delay-500">
                💡
              </div>
              <div className="absolute top-1/2 -right-10 w-16 h-16 rounded-full bg-[var(--accent)]/10 border-2 border-[var(--accent)]/30 backdrop-blur-md flex items-center justify-center text-2xl shadow-lg animate-float animation-delay-700">
                ✨
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          ABOUT SECTION
          ============================================ */}
      <section id="about" className="py-20 md:py-28 px-4 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                             bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-[var(--accent)]
                             text-xs font-bold uppercase tracking-widest mb-4">
              <span className="text-base">💡</span>
              {t("header.about")}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
              {t("about.title")}{" "}
              <span className="text-gradient">{t("about.titleHighlight")}</span>?
            </h2>
            <p className="text-[var(--muted-fg)] text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("about.subtitle")}
            </p>
          </div>

          {/* About grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Mission Card */}
            <div className="glass-card rounded-3xl p-8 flex flex-col gap-4 animate-fade-in-up">
              <div className="w-14 h-14 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)]/20
                              flex items-center justify-center text-3xl">
                🎯
              </div>
              <h3 className="text-xl font-extrabold">{t("about.missionTitle")}</h3>
              <p className="text-[var(--muted-fg)] leading-relaxed">
                {t("about.missionDesc")}
              </p>
            </div>

            {/* Values Card */}
            <div className="glass-card rounded-3xl p-8 flex flex-col gap-4 animate-fade-in-up animation-delay-200">
              <div className="w-14 h-14 rounded-2xl bg-[var(--accent)]/10 border border-[var(--accent)]/20
                              flex items-center justify-center text-3xl">
                🤝
              </div>
              <h3 className="text-xl font-extrabold">{t("about.valuesTitle")}</h3>
              <ul className="text-[var(--muted-fg)] leading-relaxed space-y-2">
                {t("about.values").map((item: any, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[var(--accent)] mt-1">✓</span>
                    <span><strong className="text-[var(--foreground)]">{item.b}</strong>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Audience Card */}
            <div className="glass-card rounded-3xl p-8 flex flex-col gap-4 animate-fade-in-up animation-delay-200">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20
                              flex items-center justify-center text-3xl">
                👥
              </div>
              <h3 className="text-xl font-extrabold">{t("about.audienceTitle")}</h3>
              <p className="text-[var(--muted-fg)] leading-relaxed">
                {t("about.audienceDesc")}
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {t("about.tags").map(
                  (tag: string) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-xl bg-[var(--muted)] text-xs font-bold"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Stats Card */}
            <div className="glass-card rounded-3xl p-8 flex flex-col gap-4 animate-fade-in-up animation-delay-400">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20
                              flex items-center justify-center text-3xl">
                📊
              </div>
              <h3 className="text-xl font-extrabold">{t("about.statsTitle")}</h3>
              <div className="grid grid-cols-2 gap-4 mt-2">
                {t("about.stats").map((stat: any) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center gap-1 p-4 rounded-2xl bg-[var(--muted)]/50"
                  >
                    <span className="text-2xl">{stat.emoji}</span>
                    <span className="text-xl font-extrabold text-gradient">
                      {stat.num}
                    </span>
                    <span className="text-3xs text-[var(--muted-fg)] font-bold uppercase tracking-widest text-center">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          FEATURES / CAPABILITIES SECTION
          ============================================ */}
      <section id="features" className="py-20 md:py-28 px-4 scroll-mt-20 relative">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[var(--card)]/50 pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-14 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                             bg-[var(--primary)]/10 border border-[var(--primary)]/25 text-[var(--primary)]
                             text-xs font-bold uppercase tracking-widest mb-4">
              <span className="text-base">⚡</span>
              {t("features.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
              {t("features.title")}{" "}
              <span className="text-gradient">{t("features.titleHighlight")}</span>
            </h2>
            <p className="text-[var(--muted-fg)] text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("features.subtitle")}
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t("features.list").map((feature: any, i: number) => (
              <div
                key={feature.title}
                className={`glass-card rounded-3xl p-7 flex flex-col gap-4
                            animate-fade-in-up`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border bg-[var(--primary)]/10 border-[var(--primary)]/20 text-[var(--primary)]"
                >
                  {feature.emoji}
                </div>
                <h3 className="text-lg font-extrabold">{feature.title}</h3>
                <p className="text-[var(--muted-fg)] text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION
          ============================================ */}
      <section className="py-20 md:py-28 px-4">
        <div className="max-w-4xl mx-auto relative">
          {/* Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]
                          bg-[var(--primary)]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative glass-card rounded-3xl p-10 md:p-16 text-center flex flex-col items-center gap-6
                          border border-[var(--primary)]/20 animate-fade-in-up">
            <span className="text-6xl animate-float">🎓</span>

            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
              {t("cta.title")} <span className="text-gradient">{t("cta.titleHighlight")}</span>?
            </h2>

            <p className="text-[var(--muted-fg)] text-lg max-w-xl leading-relaxed">
              {t("cta.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                id="cta-register"
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-base
                           bg-gradient-to-r from-[var(--primary)] to-[color-mix(in_srgb,var(--primary)_70%,var(--accent))]
                           text-white shadow-xl shadow-[var(--primary)]/25
                           hover:shadow-2xl hover:scale-[1.03] active:scale-[0.97] transition-all"
              >
                <span>✨</span>
                {t("cta.btnRegister")}
              </a>
              <a
                id="cta-login"
                href="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-base
                           bg-[var(--muted)] border border-[var(--border-color)]
                           hover:border-[var(--primary)]/40 hover:bg-[var(--primary)]/5
                           transition-all active:scale-[0.97]"
              >
                {t("cta.btnLogin")}
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-[var(--muted-fg)] font-semibold">
              {t("cta.trust").map((item: string) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span className="text-[var(--accent)]">✓</span> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
