"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { logoutAction, updateProfileAction } from "@/app/auth/actions";

type ProfileContentProps = {
  user: any;
  fullName: string;
  role: string;
  isAdmin: boolean;
  error?: string;
  message?: string;
};

export default function ProfileContent({ user, fullName, role, isAdmin, error, message }: ProfileContentProps) {
  const { t } = useLanguage();

  const formattedDate = new Date(user.created_at).toLocaleDateString(t("profilePage.localeCode") || "ru-RU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col items-center justify-center py-10 px-4">
      <div className="w-full max-w-xl bg-[var(--card)] border-2 border-[var(--border-color)] p-8 md:p-12 rounded-[2rem] shadow-xl flex flex-col gap-8 relative overflow-hidden">
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 overflow-hidden w-36 h-36">
          <div className={`absolute top-6 right-[-48px] rotate-45 text-center text-[10px] font-black py-1 w-44 tracking-widest text-white border-y-2 shadow-sm ${
            isAdmin 
              ? "bg-[var(--warning)] border-[var(--warning-shadow)]" 
              : "bg-[var(--primary)] border-[var(--primary-shadow)]"
          }`}>
            {isAdmin ? "ADMIN" : "USER"}
          </div>
        </div>

        {/* User Avatar Circle */}
        <div className="flex items-center gap-6">
          <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center font-black text-4xl text-white shadow-lg border-b-4 ${
            isAdmin 
              ? "bg-[var(--warning)] border-[var(--warning-shadow)]" 
              : "bg-[var(--primary)] border-[var(--primary-shadow)]"
          }`}>
            {fullName.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl md:text-3xl font-black text-[var(--foreground)] leading-tight">
              {fullName === "Не указано" ? t("profilePage.notSpecified") : fullName}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-white shadow-sm border-b-2 ${
                isAdmin 
                  ? "bg-[var(--warning)] border-[var(--warning-shadow)]" 
                  : "bg-[var(--primary)] border-[var(--primary-shadow)]"
              }`}>
                {role}
              </span>
              <span className="text-xs text-[var(--muted-fg)] font-bold">UID: {user.id.slice(0, 8)}</span>
            </div>
          </div>
        </div>

        {/* Profile Stats details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t-2 border-[var(--border-color)] pt-8">
          <div className="p-4 rounded-2xl bg-[var(--muted)] border-2 border-[var(--border-color)] flex flex-col gap-1">
            <span className="text-xs text-[var(--muted-fg)] font-black uppercase tracking-widest">
              {t("profilePage.email")}
            </span>
            <span className="text-sm font-bold text-[var(--foreground)] truncate">{user.email}</span>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--muted)] border-2 border-[var(--border-color)] flex flex-col gap-1">
            <span className="text-xs text-[var(--muted-fg)] font-black uppercase tracking-widest">
              {t("profilePage.registered")}
            </span>
            <span className="text-sm font-bold text-[var(--foreground)]">
              {formattedDate}
            </span>
          </div>
        </div>

        {/* Gamification Section */}
        <div className="flex flex-col gap-6 border-t-2 border-[var(--border-color)] pt-8">
          <h2 className="text-xl font-black text-[var(--foreground)]">{t("profilePage.myProgress")}</h2>
          
          {/* Level Progress */}
          <div className="flex flex-col gap-3 p-5 rounded-2xl bg-[var(--card)] border-2 border-[var(--border-color)] shadow-sm">
            <div className="flex justify-between items-center text-sm font-black">
              <span className="text-[var(--foreground)]">{t("profilePage.levelTitle")}</span>
              <span className="text-[var(--accent)]">1200 / 2000 XP</span>
            </div>
            <div className="h-4 w-full bg-[var(--muted)] rounded-full overflow-hidden border-2 border-[var(--border-color)]">
              <div className="h-full bg-[var(--accent)] rounded-full w-[60%] shadow-inner"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Streak */}
            <div className="p-5 rounded-2xl bg-[var(--card)] border-2 border-[var(--border-color)] flex flex-col gap-3 justify-center items-center shadow-sm">
              <span className="text-5xl animate-wiggle">🔥</span>
              <div className="text-center">
                <span className="block text-3xl font-black text-[var(--warning)]">5 {t("profilePage.days")}</span>
                <span className="text-xs text-[var(--muted-fg)] uppercase tracking-widest font-bold">{t("profilePage.streak")}</span>
              </div>
            </div>

            {/* Statistics */}
            <div className="p-5 rounded-2xl bg-[var(--card)] border-2 border-[var(--border-color)] flex flex-col gap-4 shadow-sm">
              <h3 className="text-xs text-[var(--muted-fg)] font-black uppercase tracking-widest">{t("profilePage.stats")}</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[var(--primary)]">12</span>
                  <span className="text-xs text-[var(--muted-fg)] uppercase tracking-wider font-bold">{t("profilePage.tests")}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[var(--accent)]">8.5</span>
                  <span className="text-xs text-[var(--muted-fg)] uppercase tracking-wider font-bold">{t("profilePage.score")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="p-5 rounded-2xl bg-[var(--card)] border-2 border-[var(--border-color)] flex flex-col gap-4 shadow-sm">
            <h3 className="text-xs text-[var(--muted-fg)] font-black uppercase tracking-widest">{t("profilePage.achievements")}</h3>
            <div className="flex gap-6 items-start">
              <div className="group relative flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-[1.5rem] bg-[var(--warning)] border-b-4 border-[var(--warning-shadow)] flex items-center justify-center text-3xl transition-transform group-hover:-translate-y-2">
                  🏆
                </div>
                <span className="text-[11px] text-[var(--foreground)] font-bold text-center leading-tight">{t("profilePage.ach1")}</span>
              </div>
              <div className="group relative flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-[1.5rem] bg-[var(--primary)] border-b-4 border-[var(--primary-shadow)] flex items-center justify-center text-3xl transition-transform group-hover:-translate-y-2">
                  📚
                </div>
                <span className="text-[11px] text-[var(--foreground)] font-bold text-center leading-tight">{t("profilePage.ach2")}</span>
              </div>
              <div className="group relative flex flex-col items-center gap-2 opacity-60 grayscale">
                <div className="w-16 h-16 rounded-[1.5rem] bg-[var(--muted)] border-b-4 border-[var(--border-color)] flex items-center justify-center text-3xl">
                  🔒
                </div>
                <span className="text-[11px] text-[var(--muted-fg)] font-bold text-center leading-tight">{t("profilePage.ach3")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="flex flex-col gap-6 border-t-2 border-[var(--border-color)] pt-8">
          <h2 className="text-xl font-black text-[var(--foreground)]">{t("profilePage.settings")}</h2>
          
          {error && (
            <div className="p-4 rounded-2xl bg-[var(--warning)]/10 border-2 border-[var(--warning)]/30 text-[var(--warning-fg)] text-sm font-bold flex gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          {message && (
            <div className="p-4 rounded-2xl bg-[var(--primary)]/10 border-2 border-[var(--primary)]/30 text-[var(--primary)] text-sm font-bold flex gap-2">
              <span>✅</span> {message}
            </div>
          )}

          <form action={updateProfileAction} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-fg)]">
                {t("profilePage.nameLabel")}
              </label>
              <input
                name="fullName"
                type="text"
                defaultValue={fullName !== "Не указано" ? fullName : ""}
                placeholder={t("profilePage.namePlaceholder")}
                className="w-full px-4 py-3 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--muted-fg)] text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-fg)]">
                {t("profilePage.passLabel")}
              </label>
              <input
                name="password"
                type="password"
                placeholder={t("profilePage.passPlaceholder")}
                className="w-full px-4 py-3 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--muted-fg)] text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
              />
            </div>
            
            <button
              type="submit"
              className="btn-3d-primary w-full mt-2 py-4"
            >
              {t("profilePage.saveBtn")}
            </button>
          </form>
        </div>

        {/* Actions section */}
        <div className="flex flex-col sm:flex-row gap-4 border-t-2 border-[var(--border-color)] pt-8 justify-between items-center w-full">
          <div className="text-sm text-[var(--muted-fg)] text-center sm:text-left font-bold">
            {t("profilePage.loggedInAs")} <strong className="text-[var(--foreground)]">{role}</strong>.
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            <a
              id="dashboard-redirect-btn"
              href="/dashboard"
              className="btn-3d-secondary flex-1 sm:flex-none text-center px-6 py-3 font-black text-sm"
            >
              {t("profilePage.toDashboard")}
            </a>
            
            <form action={logoutAction} className="flex-1 sm:flex-none">
              <button
                id="logout-submit-btn"
                type="submit"
                className="w-full text-center px-6 py-3 rounded-2xl font-black bg-rose-100 text-rose-600 border-2 border-rose-200 border-b-4 active:translate-y-1 active:border-b-2 active:mb-[2px] transition-all text-sm"
              >
                {t("profilePage.logout")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
