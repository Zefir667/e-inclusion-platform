"use client"

import { useState, useEffect } from "react"
import ReadingMask from "./ReadingMask"
import { useLanguage } from "../contexts/LanguageContext"

// Types
type Theme = "light" | "dark" | "blue" | "brown" | "green"
type FontSize = "font-sm" | "" | "font-lg" | "font-xl"

const FONT_SIZES: FontSize[] = ["font-sm", "", "font-lg", "font-xl"]

// The Trigger Button (goes in Header)
export function AccessibilityTrigger() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const handleSync = (e: Event) => {
      const customEvent = e as CustomEvent
      if (customEvent.detail && customEvent.detail.isOpen !== undefined) {
        setIsOpen(customEvent.detail.isOpen)
      }
    }
    window.addEventListener('accessibility-state-changed', handleSync)
    return () => window.removeEventListener('accessibility-state-changed', handleSync)
  }, [])

  const toggle = () => {
    const newState = !isOpen
    setIsOpen(newState)
    window.dispatchEvent(new CustomEvent('toggle-accessibility', { detail: { isOpen: newState } }))
  }

  return (
    <button
      id="accessibility-toggle-btn"
      onClick={toggle}
      aria-label={t("accessibility.trigger")}
      aria-expanded={isOpen}
      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold 
                 bg-[var(--card)] text-[var(--foreground)] border border-[var(--border-color)]
                 hover:bg-[var(--muted)] transition-all active:scale-95 shadow-sm whitespace-nowrap"
    >
      <span className="text-base" aria-hidden="true">👁️</span>
      <span className="hidden sm:inline">{t("accessibility.trigger")}</span>
    </button>
  )
}

// The Top Panel (goes at the very top of layout)
export function AccessibilityPanel() {
  const { t, language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>("light")
  const [fontIndex, setFontIndex] = useState(1) // default = normal
  const [imagesHidden, setImagesHidden] = useState(false)
  const [imagesGrayscale, setImagesGrayscale] = useState(false)
  
  // New features
  const [isReadingMaskActive, setIsReadingMaskActive] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  // Listen to trigger toggle
  useEffect(() => {
    const handleToggle = (e: Event) => {
      const customEvent = e as CustomEvent
      setIsOpen(customEvent.detail.isOpen)
    }
    window.addEventListener('toggle-accessibility', handleToggle)
    return () => window.removeEventListener('toggle-accessibility', handleToggle)
  }, [])

  // Sync state back to trigger
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('accessibility-state-changed', { detail: { isOpen } }))
  }, [isOpen])

  // Persist preferences
  useEffect(() => {
    const savedTheme = localStorage.getItem("e-incl-theme") as Theme | null
    const savedFont = localStorage.getItem("e-incl-font-idx")
    const savedImgHidden = localStorage.getItem("e-incl-img-hidden") === "true"
    const savedImgGray = localStorage.getItem("e-incl-img-gray") === "true"
    const savedMask = localStorage.getItem("e-incl-mask") === "true"
    
    if (savedTheme) setTheme(savedTheme)
    if (savedFont) setFontIndex(Number(savedFont))
    setImagesHidden(savedImgHidden)
    setImagesGrayscale(savedImgGray)
    setIsReadingMaskActive(savedMask)
  }, [])

  // Apply Theme
  useEffect(() => {
    const html = document.documentElement
    html.classList.remove("theme-light", "theme-dark", "theme-blue", "theme-brown", "theme-green", "theme-high-contrast")
    if (theme !== "light") {
      html.classList.add(`theme-${theme}`)
    }
    localStorage.setItem("e-incl-theme", theme)
  }, [theme])

  // Apply Font
  useEffect(() => {
    const html = document.documentElement
    html.classList.remove("font-sm", "font-lg", "font-xl")
    const cls = FONT_SIZES[fontIndex]
    if (cls) html.classList.add(cls)
    localStorage.setItem("e-incl-font-idx", String(fontIndex))
  }, [fontIndex])

  // Save Mask State
  useEffect(() => {
    localStorage.setItem("e-incl-mask", String(isReadingMaskActive))
  }, [isReadingMaskActive])

  // Apply Images state (injecting global styles via style tag for simplicity)
  useEffect(() => {
    localStorage.setItem("e-incl-img-hidden", String(imagesHidden))
    localStorage.setItem("e-incl-img-gray", String(imagesGrayscale))
    
    let styleEl = document.getElementById("a11y-img-styles")
    if (!styleEl) {
      styleEl = document.createElement("style")
      styleEl.id = "a11y-img-styles"
      document.head.appendChild(styleEl)
    }
    
    let css = ""
    if (imagesHidden) {
      css += "img, video, svg, [style*='background-image'] { display: none !important; }\n"
    } else if (imagesGrayscale) {
      css += "img, video, [style*='background-image'] { filter: grayscale(100%) !important; }\n"
    }
    styleEl.textContent = css
  }, [imagesHidden, imagesGrayscale])

  // TTS Logic
  const handleSpeak = () => {
    if (!("speechSynthesis" in window)) {
      alert(t("a11yPanel.browserNoSpeech"));
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const mainContent = document.querySelector("main")?.innerText || document.body.innerText;
    if (!mainContent) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(mainContent);
    utterance.lang = language === "kk" ? "kk-KZ" : "ru-RU";
    utterance.rate = 0.9; // Slightly slower for better comprehension

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  // Stop speaking when unmounted or panel closed
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, [])

  if (!isOpen) {
    return isReadingMaskActive ? <ReadingMask /> : null;
  }

  const decreaseFont = () => setFontIndex(i => Math.max(0, i - 1))
  const increaseFont = () => setFontIndex(i => Math.min(FONT_SIZES.length - 1, i + 1))

  const themeButtons: { id: Theme; label: string; bg: string; text: string }[] = [
    { id: "light", label: "Ц", bg: "bg-white", text: "text-black" },
    { id: "dark", label: "Ц", bg: "bg-black", text: "text-white" },
    { id: "blue", label: "Ц", bg: "bg-[#e0f2fe]", text: "text-[#0369a1]" },
    { id: "brown", label: "Ц", bg: "bg-[#fdf6e3]", text: "text-[#4e342e]" },
    { id: "green", label: "Ц", bg: "bg-[#3b5323]", text: "text-[#a9dfbf]" },
  ]

  // A helper component for sections
  const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="flex flex-col items-center gap-1.5 shrink-0">
      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#555]">{title}</span>
      <div className="flex items-center gap-1">{children}</div>
    </div>
  )

  // Blocky button
  const PanelBtn = ({ onClick, active, disabled, className, children, ariaLabel }: any) => (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`h-9 min-w-9 px-2 flex items-center justify-center font-bold text-sm border-2 transition-all 
                 ${active ? "border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-0.5" : "border-gray-300 hover:border-gray-400"}
                 ${disabled ? "opacity-30 cursor-not-allowed" : "active:scale-95"}
                 ${className}`}
    >
      {children}
    </button>
  )

  const fontSizesLabels = t("a11yPanel.fontSizes") as string[];

  return (
    <>
      {isReadingMaskActive && <ReadingMask />}
      <div className="w-full bg-[#f2f2f2] border-b-2 border-gray-300 text-black z-[100] relative px-4 py-3 shadow-md animate-fade-in-down">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          
          {/* Размер шрифта */}
          <Section title={t("a11yPanel.fontSize")}>
            <PanelBtn onClick={decreaseFont} disabled={fontIndex === 0} className="bg-white">А-</PanelBtn>
            <div className="h-9 px-3 flex items-center justify-center bg-gray-200 border-2 border-transparent font-extrabold text-sm">
              {fontSizesLabels ? fontSizesLabels[fontIndex] : ""}
            </div>
            <PanelBtn onClick={increaseFont} disabled={fontIndex === FONT_SIZES.length - 1} className="bg-white">А+</PanelBtn>
          </Section>

          {/* Цвета сайта */}
          <Section title={t("a11yPanel.colors")}>
            {themeButtons.map(tb => (
              <PanelBtn 
                key={tb.id} 
                onClick={() => setTheme(tb.id)} 
                active={theme === tb.id}
                className={`${tb.bg} ${tb.text} border-2 ${theme === tb.id ? 'border-black' : 'border-gray-300'}`}
                ariaLabel={`Тема ${tb.id}`}
              >
                {tb.label}
              </PanelBtn>
            ))}
          </Section>

          {/* Изображения и Чтение */}
          <Section title={t("a11yPanel.helpers")}>
            <PanelBtn 
              onClick={() => { setImagesGrayscale(!imagesGrayscale); setImagesHidden(false); }} 
              active={imagesGrayscale && !imagesHidden}
              className="bg-white"
              ariaLabel={t("a11yPanel.blackAndWhite")}
            >
              🌗
            </PanelBtn>
            <PanelBtn 
              onClick={() => setImagesHidden(!imagesHidden)} 
              active={imagesHidden}
              className="bg-white text-lg"
              ariaLabel={t("a11yPanel.hideImages")}
            >
              {imagesHidden ? "✕" : "🖼️"}
            </PanelBtn>
            <PanelBtn 
              onClick={() => setIsReadingMaskActive(!isReadingMaskActive)} 
              active={isReadingMaskActive}
              className="bg-white px-3 text-xs"
            >
              {t("a11yPanel.focusMode")}
            </PanelBtn>
            <PanelBtn 
              onClick={handleSpeak} 
              active={isSpeaking}
              className="bg-white px-3 text-xs flex gap-1 items-center"
            >
              {isSpeaking ? `⏹ ${t("a11yPanel.stopSpeak")}` : `🔊 ${t("a11yPanel.speak")}`}
            </PanelBtn>
          </Section>

          {/* Настройки (Reset) */}
          <Section title={t("a11yPanel.resetSection")}>
            <PanelBtn 
              onClick={() => { setTheme("light"); setFontIndex(1); setImagesHidden(false); setImagesGrayscale(false); setIsReadingMaskActive(false); if (isSpeaking) { window.speechSynthesis.cancel(); setIsSpeaking(false); } }} 
              className="bg-white text-xs px-3"
            >
              {t("a11yPanel.resetAll")}
            </PanelBtn>
          </Section>

          {/* Close Button */}
          <div className="flex items-center ml-auto">
            <PanelBtn 
              onClick={() => setIsOpen(false)} 
              className="bg-black text-white border-black hover:bg-gray-800 px-4"
            >
              {t("a11yPanel.closePanel")}
            </PanelBtn>
          </div>

        </div>
      </div>
    </>
  )
}
