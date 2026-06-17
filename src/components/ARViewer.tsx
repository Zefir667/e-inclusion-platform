"use client";

import { useState, useEffect } from "react";
import Script from "next/script";
import { useLanguage } from "@/contexts/LanguageContext";

// Tells TypeScript to allow the custom model-viewer tag
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": any;
    }
  }
}

const MODELS_DATA = [
  {
    id: 1,
    icon: "👨‍🚀",
    src: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    iosSrc: "https://modelviewer.dev/shared-assets/models/Astronaut.usdz",
    poster: "https://modelviewer.dev/shared-assets/models/Astronaut.png"
  },
  {
    id: 2,
    icon: "🤖",
    src: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    iosSrc: "",
    poster: ""
  },
  {
    id: 3,
    icon: "🚗",
    src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/ToyCar/glTF-Binary/ToyCar.glb",
    iosSrc: "",
    poster: ""
  },
  {
    id: 4,
    icon: "🦊",
    src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Fox/glTF-Binary/Fox.glb",
    iosSrc: "",
    poster: ""
  },
  {
    id: 5,
    icon: "🦆",
    src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb",
    iosSrc: "",
    poster: ""
  }
];

export default function ARViewer() {
  const { t } = useLanguage();
  const [activeModelId, setActiveModelId] = useState(1);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  
  const MODELS = MODELS_DATA.map((m, idx) => ({
    ...m,
    name: t(`arPage.models.${idx}.name`)
  }));

  const activeModel = MODELS.find(m => m.id === activeModelId) || MODELS[0];

  useEffect(() => {
    setIsMounted(true);
    // Set the current URL for the QR code on mount, pointing to the special AR direct launch API
    setCurrentUrl(`${window.location.origin}/api/ar?id=${activeModel.id}`);

    // Dynamically load the model-viewer script to avoid React hydration issues
    if (!document.querySelector('script[src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"]')) {
      const script = document.createElement("script");
      script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
      script.type = "module";
      document.head.appendChild(script);
    }
  }, [activeModel.id]);

  if (!isMounted) {
    return <div className="w-full flex justify-center py-20"><div className="animate-pulse font-bold text-[var(--muted-fg)]">{t("arPage.loading")}</div></div>;
  }

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* QR Code Modal */}
      {isQrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--card)] max-w-sm w-full rounded-[2rem] border-4 border-[var(--border-color)] p-8 flex flex-col items-center text-center gap-4 relative">
            <button 
              onClick={() => setIsQrModalOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-[var(--muted)] rounded-full font-black text-[var(--muted-fg)] hover:text-[var(--foreground)] hover:bg-[var(--border-color)] transition-colors"
            >
              ✕
            </button>
            <div className="w-16 h-16 bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center rounded-2xl text-3xl mb-2">
              🚀
            </div>
            <h3 className="text-2xl font-black text-[var(--foreground)] leading-tight">{t("arPage.qrModalTitle")}</h3>
            <p className="text-sm font-bold text-[var(--muted-fg)]">
              {t("arPage.qrModalDesc").split("**").map((part, i) => i % 2 === 1 ? <strong key={i}>{part}</strong> : part)}
            </p>
            <div className="bg-white p-4 rounded-3xl shadow-inner my-2">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(currentUrl)}&margin=10`} 
                alt="QR Code" 
                className="w-48 h-48"
              />
            </div>
            <p className="text-xs font-bold text-[var(--muted-fg)]">
              {t("arPage.qrModalNote")}
            </p>
          </div>
        </div>
      )}

      {/* Model Selector */}
      <div className="flex flex-wrap justify-center gap-3 relative z-20">
        {MODELS.map(model => (
          <button
            key={model.id}
            onClick={() => setActiveModelId(model.id)}
            className={`cursor-pointer touch-manipulation flex items-center gap-2 px-4 py-2 rounded-2xl border-2 font-bold transition-all ${
              activeModelId === model.id
                ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-md scale-105'
                : 'bg-[var(--card)] text-[var(--foreground)] border-[var(--border-color)] hover:border-[var(--primary)]'
            }`}
          >
            <span className="text-xl">{model.icon}</span>
            <span className="text-sm">{model.name}</span>
          </button>
        ))}
      </div>

      <div className="w-full max-w-2xl bg-[var(--card)] border-4 border-[var(--border-color)] rounded-[3rem] overflow-hidden shadow-xl relative aspect-square md:aspect-video group">
        <model-viewer
          key={activeModel.src}
          src={activeModel.src}
          ios-src={activeModel.iosSrc || undefined}
          alt={`3D модель: ${activeModel.name}`}
          ar
          ar-modes="webxr scene-viewer quick-look"
          camera-controls
          tone-mapping="neutral"
          poster={activeModel.poster || undefined}
          shadow-intensity="1"
          auto-rotate
          autoplay
          className="w-full h-full"
          style={{ width: "100%", height: "100%", backgroundColor: "var(--background)" }}
        >
          {/* This button is only shown by model-viewer if AR is supported (e.g. on mobile) */}
          <button
            slot="ar-button"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[var(--accent)] text-white font-black px-6 py-3 rounded-full shadow-lg border-2 border-[var(--accent-shadow)] active:translate-y-1 transition-all whitespace-nowrap z-10"
          >
            {t("arPage.arButton")}
          </button>
        </model-viewer>

        {/* Custom button for Desktop to show QR Code - hidden on mobile (sm) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col md:flex-row gap-4 z-0">
          <button
            onClick={() => setIsQrModalOpen(true)}
            className="bg-[var(--primary)] text-white font-black px-6 py-3 rounded-full shadow-lg border-2 border-[var(--primary-shadow)] hover:scale-105 active:scale-95 transition-all whitespace-nowrap flex items-center gap-2"
          >
            {t("arPage.qrButton")}
          </button>
        </div>
      </div>

      <div className="mt-4 text-center max-w-xl">
        <h3 className="text-xl font-black text-[var(--foreground)] mb-2">{t("arPage.infoTitle")}</h3>
        <p className="text-sm font-bold text-[var(--muted-fg)]">
          {t("arPage.infoDesc")}
        </p>
      </div>
    </div>
  );
}
