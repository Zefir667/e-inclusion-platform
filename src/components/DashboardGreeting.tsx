"use client";

import { useLanguage } from "../contexts/LanguageContext";

export default function DashboardGreeting({ firstName }: { firstName: string | null }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl md:text-4xl font-black text-[var(--foreground)]">
        {firstName ? (
          <>{t("dashboard.welcomeBack")}, <span className="text-[var(--primary)]">{firstName}</span>! 👋</>
        ) : (
          <>{t("dashboard.welcome")} 👋</>
        )}
      </h1>
      <p className="text-[var(--muted-fg)] font-bold">
        {t("dashboard.readyToLearn")}
      </p>
    </div>
  );
}
