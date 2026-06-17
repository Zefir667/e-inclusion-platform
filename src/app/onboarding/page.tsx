"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OnboardingPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedAccess, setSelectedAccess] = useState<number | null>(null);

  const roles = [
    { id: "student", title: t("onboardingPage.roles.student.title"), icon: "🎒", desc: t("onboardingPage.roles.student.desc") },
    { id: "parent", title: t("onboardingPage.roles.parent.title"), icon: "👨‍👩‍👧", desc: t("onboardingPage.roles.parent.desc") },
    { id: "specialist", title: t("onboardingPage.roles.specialist.title"), icon: "👩‍🏫", desc: t("onboardingPage.roles.specialist.desc") },
  ];

  const accessOptions = [
    {
      id: 1,
      title: t("onboardingPage.accessOptions.0.title"),
      desc: t("onboardingPage.accessOptions.0.desc"),
      icon: "👓",
      theme: "blue",
      fontIdx: 2, // Large
    },
    {
      id: 2,
      title: t("onboardingPage.accessOptions.1.title"),
      desc: t("onboardingPage.accessOptions.1.desc"),
      icon: "🧩",
      theme: "green",
      fontIdx: 1, // Normal
    },
    {
      id: 3,
      title: t("onboardingPage.accessOptions.2.title"),
      desc: t("onboardingPage.accessOptions.2.desc"),
      icon: "🧏‍♂️",
      theme: "light",
      fontIdx: 1,
    },
    {
      id: 4,
      title: t("onboardingPage.accessOptions.3.title"),
      desc: t("onboardingPage.accessOptions.3.desc"),
      icon: "✅",
      theme: "light",
      fontIdx: 1,
    },
  ];

  const handleContinueRole = () => {
    if (selectedRole) setStep(2);
  };

  const handleFinish = () => {
    if (selectedAccess === null || !selectedRole) return;
    const opt = accessOptions[selectedAccess];

    // Set accessibility theme and fonts
    localStorage.setItem("e-incl-theme", opt.theme);
    localStorage.setItem("e-incl-font-idx", opt.fontIdx.toString());
    
    // Set onboarding complete & role
    localStorage.setItem("einclusion_onboarded", "true");
    localStorage.setItem("einclusion_role", selectedRole);

    // Give a little starting bonus for onboarding completion
    const currentXp = localStorage.getItem("einclusion_xp");
    if (!currentXp) {
        localStorage.setItem("einclusion_xp", "50"); // 50 bonus XP
    }

    // Force reload dashboard to apply theme globally
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center p-4 py-12 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--primary)]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--accent)]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl w-full bg-[var(--card)] border-4 border-[var(--border-color)] rounded-[3rem] p-8 md:p-16 shadow-2xl relative z-10 flex flex-col items-center text-center animate-fade-in-up">
        
        {step === 1 && (
          <>
            <div className="w-20 h-20 bg-[var(--primary)]/10 rounded-3xl flex items-center justify-center text-5xl mb-6 shadow-sm border-2 border-[var(--primary)]/20">
              👋
            </div>
            <h1 
              className="text-4xl md:text-5xl font-black text-[var(--foreground)] tracking-tight mb-4 leading-tight"
              dangerouslySetInnerHTML={{ __html: t("onboardingPage.step1Title") as string }}
            />
            <p className="text-xl font-bold text-[var(--muted-fg)] mb-12 max-w-2xl">
              {t("onboardingPage.step1Desc")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`flex flex-col items-center text-center p-8 rounded-[2rem] border-4 transition-all duration-300 ${
                    selectedRole === role.id
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 scale-[1.05] shadow-xl"
                      : "border-[var(--border-color)] bg-[var(--background)] hover:border-[var(--primary)]/50 hover:-translate-y-2 hover:shadow-md"
                  }`}
                >
                  <div className="text-6xl mb-4">{role.icon}</div>
                  <h3 className={`text-2xl font-black mb-2 ${selectedRole === role.id ? "text-[var(--primary)]" : "text-[var(--foreground)]"}`}>
                    {role.title}
                  </h3>
                  <p className="text-[var(--muted-fg)] font-bold text-sm">{role.desc}</p>
                </button>
              ))}
            </div>

            <button
              onClick={handleContinueRole}
              disabled={!selectedRole}
              className={`btn-3d-primary px-16 py-5 text-xl font-black rounded-full transition-all w-full md:w-auto ${
                !selectedRole ? "opacity-50 grayscale cursor-not-allowed" : ""
              }`}
            >
              {t("onboardingPage.continueBtn")}
            </button>
          </>
        )}

        {step === 2 && (
          <div className="animate-fade-in-right w-full flex flex-col items-center">
            <div className="w-20 h-20 bg-[var(--primary)]/10 rounded-3xl flex items-center justify-center text-5xl mb-6 shadow-sm border-2 border-[var(--primary)]/20">
              ✨
            </div>
            <h1 
              className="text-4xl md:text-5xl font-black text-[var(--foreground)] tracking-tight mb-4 leading-tight"
              dangerouslySetInnerHTML={{ __html: t("onboardingPage.step2Title") as string }}
            />
            <p className="text-xl font-bold text-[var(--muted-fg)] mb-12 max-w-2xl">
              {t("onboardingPage.step2Desc")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-12">
              {accessOptions.map((opt, idx) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedAccess(idx)}
                  className={`flex flex-col text-left p-8 rounded-[2rem] border-4 transition-all duration-300 ${
                    selectedAccess === idx
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 scale-[1.02] shadow-xl"
                      : "border-[var(--border-color)] bg-[var(--background)] hover:border-[var(--primary)]/50 hover:-translate-y-1 hover:shadow-md"
                  }`}
                >
                  <div className="text-5xl mb-4">{opt.icon}</div>
                  <h3 className={`text-2xl font-black mb-2 ${selectedAccess === idx ? "text-[var(--primary)]" : "text-[var(--foreground)]"}`}>
                    {opt.title}
                  </h3>
                  <p className="text-[var(--muted-fg)] font-bold">{opt.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex gap-4 w-full md:w-auto">
              <button
                onClick={() => setStep(1)}
                className="btn-3d-secondary px-8 py-5 text-xl font-black rounded-full"
              >
                {t("onboardingPage.backBtn")}
              </button>
              <button
                onClick={handleFinish}
                disabled={selectedAccess === null}
                className={`btn-3d-primary flex-1 md:flex-none px-16 py-5 text-xl font-black rounded-full transition-all ${
                  selectedAccess === null ? "opacity-50 grayscale cursor-not-allowed" : ""
                }`}
              >
                {t("onboardingPage.finishBtn")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
