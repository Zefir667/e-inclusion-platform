"use client";

import { signupAction } from "@/app/auth/actions"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "../../contexts/LanguageContext"
import { Suspense } from "react"

function RegisterForm() {
  const searchParams = useSearchParams()
  const error = searchParams.get("error")
  const { t } = useLanguage()

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full max-w-md bg-[var(--card)] border-2 border-[var(--border-color)] p-8 md:p-10 rounded-[2rem] shadow-xl flex flex-col gap-6">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)]">{t("auth.registerTitle")}</h1>
          <p className="text-[var(--muted-fg)] text-sm font-bold">
            {t("auth.registerSubtitle")}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-2xl bg-[var(--warning)]/10 border-2 border-[var(--warning)]/30 text-[var(--warning-fg)] text-xs font-bold leading-relaxed flex gap-2">
            <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Signup Form */}
        <form action={signupAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name-input" className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-fg)]">
              {t("auth.nameLabel")}
            </label>
            <input
              id="name-input"
              name="fullName"
              type="text"
              placeholder={t("auth.namePlaceholder")}
              className="w-full px-4 py-3 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--muted-fg)] text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email-input" className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-fg)]">
              {t("auth.emailLabel")}
            </label>
            <input
              id="email-input"
              name="email"
              type="email"
              required
              placeholder={t("auth.emailPlaceholder")}
              className="w-full px-4 py-3 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--muted-fg)] text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password-input" className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-fg)]">
              {t("auth.passwordLabel")}
            </label>
            <input
              id="password-input"
              name="password"
              type="password"
              required
              placeholder={t("auth.passwordRegisterPlaceholder")}
              minLength={6}
              className="w-full px-4 py-3 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--muted-fg)] text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
            />
          </div>

          <button
            id="register-submit-btn"
            type="submit"
            className="btn-3d-primary w-full mt-2 py-4"
          >
            {t("auth.registerBtn")}
          </button>
        </form>

        <div className="text-center text-sm font-bold text-[var(--muted-fg)]">
          {t("auth.hasAccount")}{" "}
          <a href="/login" className="text-[var(--primary)] hover:underline transition-all">
            {t("auth.toLogin")}
          </a>
        </div>
      </div>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] flex items-center justify-center">Загрузка...</div>}>
      <RegisterForm />
    </Suspense>
  )
}
