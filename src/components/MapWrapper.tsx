"use client";

import dynamic from "next/dynamic";
import { useLanguage } from "@/contexts/LanguageContext";

const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => {
    // We cannot easily use hooks inside loading unless we create a component
    return <MapLoadingFallback />;
  },
});

function MapLoadingFallback() {
  const { t } = useLanguage();
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--muted)]/50 rounded-2xl border border-[var(--border-color)] animate-pulse">
      <span className="text-4xl mb-4">🗺️</span>
      <p className="text-[var(--muted-fg)] font-medium text-lg">{t("mapPage.loading")}</p>
    </div>
  );
}

export default function MapWrapper() {
  return <MapComponent />;
}
