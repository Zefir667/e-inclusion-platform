"use client";

import { useGame } from "./GameContext";
import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';

const STUDENTS_DATA = [
  {
    id: 1,
    name: "Алихан М.",
    role: "Ученик",
    xp: 340,
    streak: 5,
    radar: [
      { subject: 'Внимание', A: 120, fullMark: 150 },
      { subject: 'Речь', A: 98, fullMark: 150 },
      { subject: 'Логика', A: 130, fullMark: 150 },
      { subject: 'Моторика', A: 85, fullMark: 150 },
      { subject: 'Чтение', A: 110, fullMark: 150 },
    ],
    history: [
      { date: '25 мая', score: 60 },
      { date: '27 мая', score: 75 },
      { date: '29 мая', score: 85 },
      { date: '31 мая', score: 95 },
    ],
    recommendation: "Алихан значительно улучшил логику за эту неделю, но стоит уделить больше внимания моторике.",
    avatar: "👦"
  },
  {
    id: 2,
    name: "Елена К.",
    role: "Ученик",
    xp: 820,
    streak: 12,
    radar: [
      { subject: 'Внимание', A: 140, fullMark: 150 },
      { subject: 'Речь', A: 135, fullMark: 150 },
      { subject: 'Логика', A: 110, fullMark: 150 },
      { subject: 'Моторика', A: 120, fullMark: 150 },
      { subject: 'Чтение', A: 145, fullMark: 150 },
    ],
    history: [
      { date: '25 мая', score: 90 },
      { date: '27 мая', score: 88 },
      { date: '29 мая', score: 95 },
      { date: '31 мая', score: 100 },
    ],
    recommendation: "Отличный прогресс по чтению! Можно переходить к более сложным материалам.",
    avatar: "👧"
  },
  {
    id: 3,
    name: "Тимур С.",
    role: "Ученик",
    xp: 150,
    streak: 2,
    radar: [
      { subject: 'Внимание', A: 70, fullMark: 150 },
      { subject: 'Речь', A: 60, fullMark: 150 },
      { subject: 'Логика', A: 80, fullMark: 150 },
      { subject: 'Моторика', A: 95, fullMark: 150 },
      { subject: 'Чтение', A: 50, fullMark: 150 },
    ],
    history: [
      { date: '25 мая', score: 40 },
      { date: '27 мая', score: 45 },
      { date: '29 мая', score: 55 },
      { date: '31 мая', score: 65 },
    ],
    recommendation: "Необходимы дополнительные занятия с логопедом. Наблюдается быстрая утомляемость.",
    avatar: "🧒"
  }
];

function StudentDashboard() {
  const { xp, completedMaterials } = useGame();
  const { t } = useLanguage();

  // Dynamic quest checking
  const completedCount = completedMaterials.length;
  const quest1Completed = completedCount >= 1;
  const quest2Completed = completedCount >= 3;
  const quest3Completed = xp >= 150;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column (Main Content) */}
      <div className="lg:col-span-2 flex flex-col gap-8">
        
        {/* Continue Learning */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-black text-[var(--foreground)]">{t("dashboard.continueLearning")}</h2>
          <div className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-[2rem] p-6 shadow-sm flex flex-col sm:flex-row gap-6 items-center">
            <div className="w-24 h-24 shrink-0 rounded-2xl bg-[var(--accent)]/10 border-2 border-[var(--accent)]/30 flex items-center justify-center text-4xl">
              🧏‍♂️
            </div>
            <div className="flex flex-col gap-2 flex-grow">
              <span className="text-xs font-black uppercase tracking-wider text-[var(--accent)]">{t("dashboard.videoCourse")}</span>
              <h3 className="text-xl font-extrabold text-[var(--foreground)] leading-tight">{t("dashboard.signLanguageBasics")}</h3>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex-grow h-3 bg-[var(--muted)] rounded-full overflow-hidden border border-[var(--border-color)]">
                  <div className="h-full bg-[var(--accent)] transition-all duration-1000" style={{ width: `${Math.min(100, completedCount * 25)}%` }}></div>
                </div>
                <span className="text-xs font-bold text-[var(--muted-fg)]">{Math.min(100, completedCount * 25)}%</span>
              </div>
            </div>
            <a href="/materials/video-lesson" className="btn-3d-primary whitespace-nowrap w-full sm:w-auto mt-4 sm:mt-0 px-8 text-center block leading-loose text-sm">
              {t("dashboard.continueBtn")}
            </a>
          </div>
        </section>

        {/* Recommended */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-black text-[var(--foreground)]">{t("dashboard.recommended")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="/materials/2" className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:-translate-y-1 hover:border-[var(--primary)] transition-all flex flex-col gap-4 cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-purple-100 border-2 border-purple-200 flex items-center justify-center text-2xl">
                💻
              </div>
              <div>
                <h4 className="font-extrabold text-[var(--foreground)]">{t("dashboard.webDesign")}</h4>
                <p className="text-xs text-[var(--muted-fg)] font-semibold mt-1">{t("dashboard.usefulForProfile")}</p>
              </div>
            </a>
            <a href="/materials/5" className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:-translate-y-1 hover:border-[var(--primary)] transition-all flex flex-col gap-4 cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-orange-100 border-2 border-orange-200 flex items-center justify-center text-2xl">
                🎧
              </div>
              <div>
                <h4 className="font-extrabold text-[var(--foreground)]">{t("dashboard.audioTales")}</h4>
                <p className="text-xs text-[var(--muted-fg)] font-semibold mt-1">{t("dashboard.newInCatalog")}</p>
              </div>
            </a>
          </div>
        </section>
      </div>

      {/* Right Column (Sidebar) */}
      <div className="flex flex-col gap-8">
        
        {/* Daily Quests */}
        <section className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-black text-[var(--foreground)] flex items-center gap-2">
            <span>🎯</span> {t("dashboard.dailyQuests")}
          </h2>
          <div className="flex flex-col gap-3">
            <div className={`flex items-center gap-3 transition-opacity ${quest1Completed ? 'opacity-50' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${quest1Completed ? 'bg-[var(--accent)] border-b-2 border-[var(--accent-shadow)] text-white' : 'bg-[var(--muted)] border-2 border-[var(--border-color)] text-transparent'}`}>
                ✓
              </div>
              <span className={`text-sm font-bold flex-grow ${quest1Completed ? 'text-[var(--muted-fg)] line-through' : 'text-[var(--foreground)]'}`}>{t("dashboard.quest1")}</span>
              <span className="text-xs font-black text-[var(--primary)]">+50 XP</span>
            </div>
            
            <div className={`flex items-center gap-3 transition-opacity ${quest2Completed ? 'opacity-50' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${quest2Completed ? 'bg-[var(--accent)] border-b-2 border-[var(--accent-shadow)] text-white' : 'bg-[var(--muted)] border-2 border-[var(--border-color)] text-transparent'}`}>
                ✓
              </div>
              <span className={`text-sm font-bold flex-grow ${quest2Completed ? 'text-[var(--muted-fg)] line-through' : 'text-[var(--foreground)]'}`}>{t("dashboard.quest2")}</span>
              <span className="text-xs font-black text-[var(--primary)]">+100 XP</span>
            </div>
            
            <div className={`flex items-center gap-3 transition-opacity ${quest3Completed ? 'opacity-50' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${quest3Completed ? 'bg-[var(--accent)] border-b-2 border-[var(--accent-shadow)] text-white' : 'bg-[var(--muted)] border-2 border-[var(--border-color)] text-transparent'}`}>
                ✓
              </div>
              <span className={`text-sm font-bold flex-grow ${quest3Completed ? 'text-[var(--muted-fg)] line-through' : 'text-[var(--foreground)]'}`}>{t("dashboard.quest3")}</span>
              <span className="text-xs font-black text-[var(--primary)]">+50 XP</span>
            </div>
          </div>
        </section>

        {/* Activity Calendar Mock */}
        <section className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-black text-[var(--foreground)]">{t("dashboard.activity")}</h2>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({length: 28}).map((_, i) => (
              <div key={i} className={`aspect-square rounded-md transition-colors ${
                i % 7 === 2 || i % 7 === 5 ? 'bg-[var(--accent)]/80' : 
                i % 7 === 4 ? 'bg-[var(--primary)]/80' : 
                i === 27 && completedCount > 0 ? 'bg-[var(--accent)]' :
                'bg-[var(--muted)]'
              }`}></div>
            ))}
          </div>
          <a href="/profile" className="text-center text-xs font-bold text-[var(--primary)] hover:underline mt-2">
            {t("dashboard.viewFullProfile")}
          </a>
        </section>
        
      </div>
    </div>
  );
}

function AdultDashboard() {
  const [selectedStudentId, setSelectedStudentId] = useState(1);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const { t } = useLanguage();
  
  const student = STUDENTS_DATA.find(s => s.id === selectedStudentId) || STUDENTS_DATA[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
      {/* Modals */}
      {isReportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--card)] w-full max-w-2xl rounded-[2rem] border-2 border-[var(--border-color)] shadow-2xl overflow-hidden flex flex-col">
            <div className="p-6 border-b-2 border-[var(--border-color)] flex justify-between items-center bg-[var(--muted)]/50">
              <h3 className="text-2xl font-black text-[var(--foreground)]">{t("dashboard.detailedReport")}: {student.name}</h3>
              <button onClick={() => setIsReportOpen(false)} className="w-10 h-10 rounded-full bg-[var(--background)] border-2 border-[var(--border-color)] flex items-center justify-center font-bold text-[var(--muted-fg)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors">
                ✕
              </button>
            </div>
            <div className="p-6 flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[var(--primary)]/10 border-2 border-[var(--primary)]/20 flex flex-col items-center">
                  <span className="text-3xl font-black text-[var(--primary)]">{student.xp}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]/80">{t("dashboard.xpLabel")}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[var(--accent)]/10 border-2 border-[var(--accent)]/20 flex flex-col items-center">
                  <span className="text-3xl font-black text-[var(--accent)]">{student.streak} {t("dashboard.streakDays")}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]/80">{t("dashboard.streakLabel")}</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <h4 className="font-extrabold uppercase tracking-wider text-sm text-[var(--muted-fg)]">{t("dashboard.progressWeek")}</h4>
                <div className="h-48 w-full mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={student.history}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                      <XAxis dataKey="date" tick={{ fill: 'var(--muted-fg)', fontSize: 12, fontWeight: 'bold' }} stroke="var(--border-color)" />
                      <YAxis tick={{ fill: 'var(--muted-fg)', fontSize: 12, fontWeight: 'bold' }} stroke="var(--border-color)" />
                      <Tooltip contentStyle={{ borderRadius: '1rem', border: '2px solid var(--border-color)' }} />
                      <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={4} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-xl">
                <h4 className="text-blue-700 font-bold mb-1 text-sm uppercase tracking-wider">{t("dashboard.aiConclusion")}</h4>
                <p className="text-blue-900 font-semibold text-sm">{student.recommendation}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isAddStudentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--card)] w-full max-w-md rounded-[2rem] border-2 border-[var(--border-color)] shadow-2xl p-8 flex flex-col gap-6 text-center relative">
            <button onClick={() => setIsAddStudentOpen(false)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--muted)] flex items-center justify-center font-bold text-[var(--muted-fg)] hover:bg-[var(--border-color)] transition-colors">
              ✕
            </button>
            <div className="w-20 h-20 bg-[var(--primary)]/10 text-[var(--primary)] rounded-[2rem] flex items-center justify-center text-4xl mx-auto -mt-2">
              🔗
            </div>
            <div>
              <h3 className="text-2xl font-black text-[var(--foreground)]">{t("dashboard.linkStudent")}</h3>
              <p className="text-[var(--muted-fg)] font-bold text-sm mt-2">
                {t("dashboard.linkStudentDesc")}
              </p>
            </div>
            <input 
              type="text" 
              placeholder={t("dashboard.linkExample")}
              className="w-full px-4 py-4 rounded-2xl bg-[var(--background)] border-2 border-[var(--border-color)] text-center text-xl font-bold uppercase tracking-widest focus:border-[var(--primary)] focus:outline-none"
            />
            <button onClick={() => { setIsAddStudentOpen(false); alert(t("dashboard.requestSent")); }} className="btn-3d-primary py-4 mt-2">
              {t("dashboard.sendRequest")}
            </button>
          </div>
        </div>
      )}

      {/* Left Column (Main Content) */}
      <div className="lg:col-span-2 flex flex-col gap-8">
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b-2 border-[var(--border-color)] pb-4">
            <h2 className="text-xl font-black text-[var(--foreground)]">{t("dashboard.wardsStats")}</h2>
            <button 
              onClick={() => setIsAddStudentOpen(true)}
              className="px-4 py-2 bg-[var(--primary)] text-white font-bold rounded-xl text-sm border-b-4 border-[var(--primary-shadow)] hover:mt-1 hover:border-b-0 transition-all"
            >
              ➕ {t("dashboard.linkStudent")}
            </button>
          </div>
          
          <div className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
            
            {/* Student Selector */}
            <div className="flex overflow-x-auto gap-3 pb-2 snap-x hide-scrollbar">
              {STUDENTS_DATA.map(s => (
                <button
                  key={s.id}
                  onClick={() => setSelectedStudentId(s.id)}
                  className={`flex items-center gap-3 p-3 rounded-2xl min-w-[200px] snap-start transition-all border-2 ${
                    selectedStudentId === s.id 
                      ? 'bg-[var(--primary)]/10 border-[var(--primary)]' 
                      : 'bg-[var(--background)] border-[var(--border-color)] hover:border-[var(--muted-fg)]'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${
                    selectedStudentId === s.id ? 'bg-[var(--primary)] text-white' : 'bg-[var(--muted)]'
                  }`}>
                    {s.avatar}
                  </div>
                  <div className="text-left">
                    <h4 className="font-extrabold text-[var(--foreground)]">{s.name}</h4>
                    <p className="text-[10px] uppercase tracking-wider text-[var(--muted-fg)] font-black">{s.role}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center border-y-2 border-[var(--muted)] py-4 my-2">
              <div>
                <h4 className="font-extrabold text-[var(--foreground)] text-lg">{student.name}</h4>
                <p className="text-xs text-[var(--muted-fg)] font-bold">{student.recommendation.substring(0, 50)}...</p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-black text-[var(--accent)] text-xl">{student.xp} XP</span>
                <p className="text-xs text-[var(--muted-fg)] font-bold">{student.streak} {t("dashboard.streakDaysFull")}</p>
              </div>
            </div>
            
            <div className="mt-2 flex flex-col items-center">
              <span className="text-xs font-black uppercase tracking-wider text-[var(--foreground)] mb-2 self-start">{t("dashboard.skillDev")}</span>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={
                    student.radar.map(item => ({
                      ...item,
                      subject: item.subject === "Внимание" ? t("dashboard.radar.attention")
                             : item.subject === "Речь" ? t("dashboard.radar.speech")
                             : item.subject === "Логика" ? t("dashboard.radar.logic")
                             : item.subject === "Моторика" ? t("dashboard.radar.motor")
                             : item.subject === "Чтение" ? t("dashboard.radar.reading") : item.subject
                    }))
                  }>
                    <PolarGrid stroke="var(--border-color)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--muted-fg)', fontSize: 12, fontWeight: 'bold' }} />
                    <Radar name={student.name} dataKey="A" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.5} />
                    <Tooltip contentStyle={{ borderRadius: '1rem', border: '2px solid var(--border-color)' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <button 
              onClick={() => setIsReportOpen(true)}
              className="btn-3d-secondary mt-4 py-3 text-sm"
            >
              {t("dashboard.viewDetailedReport")}
            </button>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-black text-[var(--foreground)]">{t("dashboard.quickActions")}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <a href="/materials" className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:-translate-y-1 hover:border-[var(--primary)] transition-all flex flex-col gap-4 cursor-pointer text-center items-center">
              <div className="w-12 h-12 rounded-xl bg-blue-100 border-2 border-blue-200 flex items-center justify-center text-2xl">📚</div>
              <h4 className="font-extrabold text-[var(--foreground)] text-sm">{t("dashboard.assignMaterial")}</h4>
            </a>
            <a href="/map" className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:-translate-y-1 hover:border-[var(--primary)] transition-all flex flex-col gap-4 cursor-pointer text-center items-center">
              <div className="w-12 h-12 rounded-xl bg-green-100 border-2 border-green-200 flex items-center justify-center text-2xl">🗺️</div>
              <h4 className="font-extrabold text-[var(--foreground)] text-sm">{t("dashboard.findPmpk")}</h4>
            </a>
            <a href="/diagnostics" className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:-translate-y-1 hover:border-[var(--primary)] transition-all flex flex-col gap-4 cursor-pointer text-center items-center">
              <div className="w-12 h-12 rounded-xl bg-orange-100 border-2 border-orange-200 flex items-center justify-center text-2xl">📝</div>
              <h4 className="font-extrabold text-[var(--foreground)] text-sm">{t("dashboard.diagnostics")}</h4>
            </a>
            <a href="/profile" className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:-translate-y-1 hover:border-[var(--primary)] transition-all flex flex-col gap-4 cursor-pointer text-center items-center">
              <div className="w-12 h-12 rounded-xl bg-purple-100 border-2 border-purple-200 flex items-center justify-center text-2xl">⚙️</div>
              <h4 className="font-extrabold text-[var(--foreground)] text-sm">{t("dashboard.myProfile")}</h4>
            </a>
          </div>
        </section>
      </div>

      {/* Right Column (Sidebar) */}
      <div className="flex flex-col gap-8">
        <section className="bg-[var(--card)] border-2 border-[var(--border-color)] rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-black text-[var(--foreground)] flex items-center gap-2">
            <span>📅</span> {t("dashboard.upcomingEvents")}
          </h2>
          <div className="flex flex-col gap-3">
            <div className="p-3 bg-[var(--muted)] rounded-xl border border-[var(--border-color)]">
              <p className="text-xs text-[var(--primary)] font-black mb-1">{t("dashboard.tomorrow")}</p>
              <h4 className="font-bold text-[var(--foreground)] text-sm">{t("dashboard.speechTherapist")}</h4>
              <p className="text-xs text-[var(--muted-fg)] mt-1">{t("dashboard.onlineMeeting")}</p>
            </div>
            <div className="p-3 bg-[var(--muted)] rounded-xl border border-[var(--border-color)]">
              <p className="text-xs text-[var(--primary)] font-black mb-1">{t("dashboard.friday")}</p>
              <h4 className="font-bold text-[var(--foreground)] text-sm">{t("dashboard.attentionDiagnostics")}</h4>
              <p className="text-xs text-[var(--muted-fg)] mt-1">{t("dashboard.rehabCenter")}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function DashboardContent() {
  const [role, setRole] = useState<string>("student");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedRole = localStorage.getItem("einclusion_role");
    if (savedRole) {
      setRole(savedRole);
    }
    setMounted(true);
  }, []);

  if (!mounted) return <div className="animate-pulse h-96 bg-[var(--muted)] rounded-[2rem]"></div>;

  return role === "student" ? <StudentDashboard /> : <AdultDashboard />;
}
