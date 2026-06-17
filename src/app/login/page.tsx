"use client";

import { loginAction } from "@/app/auth/actions"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "../../contexts/LanguageContext"
import { Suspense } from "react"

function LoginForm() {
  const searchParams = useSearchParams()
  const error = searchParams.get("error")
  const message = searchParams.get("message")
  const next = searchParams.get("next") || "/profile"
  const { t } = useLanguage()

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full max-w-md bg-[var(--card)] border-2 border-[var(--border-color)] p-8 md:p-10 rounded-[2rem] shadow-xl flex flex-col gap-6">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)]">{t("auth.loginTitle")}</h1>
          <p className="text-[var(--muted-fg)] text-sm font-bold">
            {t("auth.loginSubtitle")}
          </p>
        </div>

        {/* Dynamic Alerts */}
        {error && (
          <div className="p-4 rounded-2xl bg-[var(--warning)]/10 border-2 border-[var(--warning)]/30 text-[var(--warning-fg)] text-xs font-bold leading-relaxed flex gap-2">
            <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {message && (
          <div className="p-4 rounded-2xl bg-[var(--primary)]/10 border-2 border-[var(--primary)]/30 text-[var(--primary)] text-xs font-bold leading-relaxed flex gap-2">
            <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{message}</span>
          </div>
        )}

        {/* Login Form */}
        <form action={loginAction} className="flex flex-col gap-4">
          <input type="hidden" name="next" value={next} />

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
            <div className="flex justify-between items-center">
              <label htmlFor="password-input" className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-fg)]">
                {t("auth.passwordLabel")}
              </label>
            </div>
            <input
              id="password-input"
              name="password"
              type="password"
              required
              placeholder={t("auth.passwordPlaceholder")}
              className="w-full px-4 py-3 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--muted-fg)] text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
            />
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            className="btn-3d-primary w-full mt-2 py-4"
          >
            {t("auth.loginBtn")}
          </button>
        </form>

        <div className="text-center text-sm font-bold text-[var(--muted-fg)]">
          {t("auth.noAccount")}{" "}
          <a href="/register" className="text-[var(--primary)] hover:underline transition-all">
            {t("auth.toRegister")}
          </a>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] flex items-center justify-center">Загрузка...</div>}>
      <LoginForm />
    </Suspense>
  )
}
