"use client";

import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";

type Message = {
  id: number;
  text: string;
  sender: "bot" | "user";
};

export default function AIAssistant() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: t("aiAssistant.greeting"), sender: "bot" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Default to muted for better UX
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const predefinedQuestions = t("aiAssistant.predefined") as string[];

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const speakText = (text: string, forcePlay: boolean = false) => {
    if ("speechSynthesis" in window) {
      if (isMuted && !forcePlay) return; // Don't speak if muted, unless forced by clicking play

      window.speechSynthesis.cancel(); // Stop current speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "kk" ? "kk-KZ" : "ru-RU";
      utterance.rate = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const newMsgId = Date.now();
    setMessages(prev => [...prev, { id: newMsgId, text, sender: "user" }]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      let botReply = t("aiAssistant.fallbackReply");
      
      const lowerText = text.toLowerCase();
      // Matching rules - could be adapted to both languages if needed, 
      // but simplistic matching logic here
      if (lowerText.includes("курс") || lowerText.includes("урок") || lowerText.includes("сабақ")) {
        botReply = t("aiAssistant.replies.course");
      } else if (lowerText.includes("шрифт") || lowerText.includes("зрен") || lowerText.includes("слеп") || lowerText.includes("қаріп") || lowerText.includes("көру")) {
        botReply = t("aiAssistant.replies.font");
      } else if (lowerText.includes("опыт") || lowerText.includes("xp") || lowerText.includes("балл") || lowerText.includes("ұпай") || lowerText.includes("тәжірибе")) {
        botReply = t("aiAssistant.replies.xp");
      } else if (lowerText.includes("привет") || lowerText.includes("здрав") || lowerText.includes("сәлем")) {
        botReply = t("aiAssistant.replies.hello");
      } else if (lowerText.includes("пмпк")) {
        botReply = t("aiAssistant.replies.pmpk");
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botReply, sender: "bot" }]);
      speakText(botReply); // Will only speak if !isMuted
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4 pointer-events-none">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[350px] max-w-[calc(100vw-32px)] bg-[var(--card)] border-4 border-[var(--border-color)] rounded-[2rem] rounded-br-lg shadow-2xl overflow-hidden flex flex-col animate-fade-in-up pointer-events-auto origin-bottom-right">
          
          {/* Header */}
          <div className="bg-[var(--primary)] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-2xl">🐱</div>
              <div>
                <h3 className="font-black leading-tight">{t("aiAssistant.botTitle")}</h3>
                <p className="text-[10px] uppercase tracking-wider opacity-80 font-bold">{t("aiAssistant.botStatus")}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${!isMuted ? 'bg-white/20' : 'hover:bg-white/10'}`}
                title={isMuted ? t("aiAssistant.muteTitle") : t("aiAssistant.unmuteTitle")}
              >
                {isMuted ? "🔇" : "🔊"}
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto max-h-[300px] flex flex-col gap-3 bg-[var(--background)]">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`relative group max-w-[85%] p-3 rounded-2xl text-sm font-bold shadow-sm ${
                  msg.sender === "user" 
                    ? "bg-[var(--accent)] text-white rounded-br-none" 
                    : "bg-[var(--card)] border-2 border-[var(--border-color)] text-[var(--foreground)] rounded-bl-none"
                }`}>
                  {msg.text}
                  {/* Play button for individual bot messages */}
                  {msg.sender === "bot" && (
                    <button 
                      onClick={() => speakText(msg.text, true)}
                      className="absolute -right-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--muted)] border border-[var(--border-color)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[10px] hover:bg-[var(--primary)] hover:text-white"
                      title={t("aiAssistant.listenBtn")}
                    >
                      ▶
                    </button>
                  )}
                </div>
              </div>
            ))}
            {isSpeaking && (
              <div className="flex justify-start">
                 <div className="bg-[var(--card)] border-2 border-[var(--border-color)] p-3 rounded-2xl rounded-bl-none flex items-center gap-1 w-16 h-10">
                    <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-bounce" style={{animationDelay: "0.2s"}}></span>
                    <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-bounce" style={{animationDelay: "0.4s"}}></span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Predefined Questions */}
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto bg-[var(--background)] scrollbar-hide">
            {predefinedQuestions.map((q, idx) => (
              <button 
                key={idx}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap px-3 py-1.5 bg-[var(--card)] border-2 border-[var(--border-color)] rounded-xl text-xs font-bold text-[var(--primary)] hover:border-[var(--primary)] transition-colors flex-shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 bg-[var(--card)] border-t-2 border-[var(--border-color)] flex gap-2">
            <button
              onClick={() => {
                const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                if (!SpeechRecognition) {
                  alert(t("aiAssistant.micUnsupported"));
                  return;
                }
                const recognition = new SpeechRecognition();
                recognition.lang = language === "kk" ? "kk-KZ" : "ru-RU";
                recognition.interimResults = false;
                recognition.maxAlternatives = 1;
                
                recognition.onstart = () => {
                  setInputValue(t("aiAssistant.listening"));
                };
                
                recognition.onresult = (event: any) => {
                  const speechResult = event.results[0][0].transcript;
                  setInputValue(speechResult);
                  // Optional: Automatically send after 1s
                  setTimeout(() => handleSend(speechResult), 1000);
                };
                
                recognition.onerror = () => {
                  setInputValue("");
                };
                
                recognition.start();
              }}
              className="w-10 h-10 bg-[var(--muted)] text-[var(--foreground)] border-2 border-[var(--border-color)] rounded-xl flex items-center justify-center text-lg hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] transition-all shrink-0"
              title={t("aiAssistant.voiceBtn")}
            >
              🎤
            </button>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend(inputValue)}
              placeholder={t("aiAssistant.inputPlaceholder")}
              className="flex-1 min-w-0 bg-[var(--background)] border-2 border-[var(--border-color)] rounded-xl px-3 py-2 text-sm font-bold outline-none focus:border-[var(--primary)]"
            />
            <button 
              onClick={() => handleSend(inputValue)}
              className="w-10 h-10 bg-[var(--primary)] text-white rounded-xl flex items-center justify-center font-black hover:bg-opacity-90 transition-colors shrink-0"
            >
              ↑
            </button>
          </div>
        </div>
      )}

      {/* Floating Mascot Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen && messages.length === 1) {
            speakText(t("aiAssistant.greetingVoice"));
          }
        }}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl shadow-2xl transition-all duration-300 pointer-events-auto border-4 hover:-translate-y-2 hover:scale-110 ${
          isOpen 
            ? "bg-[var(--card)] border-[var(--border-color)]" 
            : "bg-[var(--accent)] border-[var(--accent-shadow)] animate-bounce"
        }`}
        style={!isOpen ? { animationDuration: "2s" } : {}}
      >
        {isOpen ? "✕" : "🐱"}
      </button>

    </div>
  );
}
