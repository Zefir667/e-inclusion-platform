"use client";

import { useState, useRef, useEffect } from "react";

interface InclusiveVideoPlayerProps {
  src: string;
  poster?: string;
  checkpoints: { time: number; question: string; options: string[]; correctAnswer: number }[];
}

export default function InclusiveVideoPlayer({ src, poster, checkpoints }: InclusiveVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [activeCheckpoint, setActiveCheckpoint] = useState<number | null>(null);
  const [passedCheckpoints, setPassedCheckpoints] = useState<number[]>([]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeSpeed = (newSpeed: number) => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = newSpeed;
    setSpeed(newSpeed);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const currentTime = videoRef.current.currentTime;

    // Check if we hit any checkpoint
    checkpoints.forEach((cp, index) => {
      // If we cross the checkpoint time and haven't passed it yet
      if (currentTime >= cp.time && !passedCheckpoints.includes(index) && activeCheckpoint !== index) {
        videoRef.current?.pause();
        setIsPlaying(false);
        setActiveCheckpoint(index);
      }
    });
  };

  const handleAnswer = (optionIdx: number, correctIdx: number, checkpointIdx: number) => {
    if (optionIdx === correctIdx) {
      // Correct! Resume video
      setPassedCheckpoints([...passedCheckpoints, checkpointIdx]);
      setActiveCheckpoint(null);
      if (videoRef.current) {
        videoRef.current.play();
        setIsPlaying(true);
      }
    } else {
      // Wrong! Give feedback (simple alert for MVP, or visual cue)
      alert("Не совсем так! Попробуй еще раз.");
    }
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-3xl overflow-hidden bg-black shadow-2xl border-4 border-[var(--border-color)] group">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="w-full h-auto aspect-video object-cover"
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        playsInline
      />

      {/* Custom Controls (Always visible for accessibility, or visible on hover) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex flex-col gap-2 opacity-90 transition-opacity">
        <div className="flex items-center justify-between">
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 bg-[var(--primary)] text-white rounded-full flex items-center justify-center text-2xl font-black shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-4 focus:ring-white"
            aria-label={isPlaying ? "Пауза" : "Воспроизведение"}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>

          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl">
            <span className="text-white font-bold text-sm hidden sm:block mr-2">Скорость:</span>
            {[0.5, 1, 1.5].map(s => (
              <button
                key={s}
                onClick={() => changeSpeed(s)}
                className={`px-3 py-1 font-black rounded-lg transition-all ${speed === s ? 'bg-[var(--accent)] text-white' : 'bg-transparent text-white/70 hover:bg-white/20'}`}
              >
                {s}x
              </button>
            ))}
          </div>
          
        </div>
      </div>

      {/* Interactive Checkpoint Overlay */}
      {activeCheckpoint !== null && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[var(--card)] p-8 rounded-[2rem] max-w-lg w-full text-center shadow-2xl border-4 border-[var(--primary)] flex flex-col gap-6">
            <div className="text-5xl">🤔</div>
            <h3 className="text-2xl font-black text-[var(--foreground)]">Проверка внимания!</h3>
            <p className="text-lg font-bold text-[var(--muted-fg)]">
              {checkpoints[activeCheckpoint].question}
            </p>
            <div className="flex flex-col gap-3">
              {checkpoints[activeCheckpoint].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i, checkpoints[activeCheckpoint].correctAnswer, activeCheckpoint)}
                  className="bg-[var(--background)] border-2 border-[var(--border-color)] hover:border-[var(--primary)] hover:bg-[var(--primary)]/10 text-[var(--foreground)] font-bold text-lg p-4 rounded-xl transition-all"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
