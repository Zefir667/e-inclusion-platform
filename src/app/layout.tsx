import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { AccessibilityTrigger, AccessibilityPanel } from "@/components/AccessibilityToolbar";
import { GameProvider } from "@/components/GameContext";
import AIAssistant from "@/components/AIAssistant";
import ClientHeader from "@/components/ClientHeader";
import ClientFooter from "@/components/ClientFooter";
import "./globals.css";

import { LanguageProvider } from "@/contexts/LanguageContext";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "E-Inclusion | Доступное цифровое образование для всех",
  description:
    "Инклюзивная образовательная платформа E-Inclusion — равный доступ к учебным материалам, курсам и цифровым ресурсам для людей с особыми потребностями.",
  keywords: [
    "доступность",
    "инклюзия",
    "обучение",
    "образование",
    "люди с особыми потребностями",
    "digital accessibility",
    "inclusion",
    "assistive technology",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  const { data: { user } } = await supabase.auth.getUser();

  // Get user profile if logged in
  let firstName = "Вы";
  if (user) {
    const { data: profile } = await supabase
      .from("users")
      .select("full_name")
      .eq("id", user.id)
      .single();
    if (profile?.full_name) {
      firstName = profile.full_name.split(' ')[0];
    }
  }

  return (
    <html
      lang="ru"
      className={`${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] font-sans transition-colors duration-300">
        <LanguageProvider>
        <GameProvider>
          {/* Ambient glow backgrounds */}
          <div className="ambient-bg" />

          {/* ===== ACCESSIBILITY PANEL ===== */}
          <AccessibilityPanel />

        {/* ===== HEADER ===== */}
        <ClientHeader user={!!user} firstName={firstName} />

        {/* ===== MAIN ===== */}
        <main className="flex-grow">{children}</main>

        {/* ===== FOOTER ===== */}
        <ClientFooter />
        <AIAssistant />
        </GameProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
