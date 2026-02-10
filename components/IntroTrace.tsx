import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface IntroTraceProps {
  onComplete: () => void;
}

interface Bubble {
  id: number;
  text: string;
  x: number;
  y: number;
  size: number;
  speed: number;
  popped: boolean;
  color: string;
}

export const IntroTrace: React.FC<IntroTraceProps> = ({ onComplete }) => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [completed, setCompleted] = useState(false);
  const [poppedCount, setPoppedCount] = useState(0);

  const STRESS_WORDS = ["News", "Panic", "Rush", "Doom", "Noise", "Alert", "Fear", "Stress"];
  const TOTAL_BUBBLES = 8;
  const COLORS = ['bg-red-100', 'bg-orange-100', 'bg-slate-200', 'bg-rose-100'];

  // Initialize Bubbles
  useEffect(() => {
    const initialBubbles: Bubble[] = Array.from({ length: TOTAL_BUBBLES }).map((_, i) => ({
      id: i,
      text: STRESS_WORDS[i % STRESS_WORDS.length],
      x: Math.random() * 80 + 10, // 10% to 90%
      y: Math.random() * 60 + 20, // 20% to 80%
      size: Math.random() * 30 + 70, // 70px to 100px
      speed: Math.random() * 3 + 2, // 2s to 5s duration for full loop
      popped: false,
      color: COLORS[i % COLORS.length]
    }));
    setBubbles(initialBubbles);
  }, []);

  const playPopSound = () => {
    try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return;
        
        const audioCtx = new AudioContext();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.15);

        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.15);
    } catch (e) {
        console.error("Audio playback failed", e);
    }
  };

  const handlePop = useCallback((id: number) => {
    playPopSound();
    setBubbles(prev => prev.map(b => b.id === id ? { ...b, popped: true } : b));
    setPoppedCount(prev => prev + 1);
  }, []);

  // Completion Check
  useEffect(() => {
    if (poppedCount > 0 && poppedCount === TOTAL_BUBBLES) {
      setTimeout(() => setCompleted(true), 500);
      setTimeout(onComplete, 2000);
    }
  }, [poppedCount, onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] bg-[#fbf7ff] transition-opacity duration-1000 ${completed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 overflow-hidden">
        
        <div className={`text-center mb-12 transition-all duration-700 pointer-events-none relative z-10 ${completed ? 'scale-110 opacity-0 translate-y-10' : 'opacity-100'}`}>
            <h1 className="text-3xl font-bold text-slate-700 mb-2 tracking-tight">Clear Your Mind</h1>
            <p className="text-slate-500 font-medium">Tap the noise quickly to find your peace.</p>
        </div>

        {completed && (
            <div className="absolute inset-0 flex items-center justify-center animate-[scaleIn_0.5s_ease-out] z-50">
                <div className="flex flex-col items-center">
                    <CheckCircle2 size={64} className="text-emerald-400 mb-4 animate-bounce" />
                    <h2 className="text-3xl font-bold text-slate-700">Welcome</h2>
                </div>
            </div>
        )}

        {/* Bubbles Container */}
        <div className="absolute inset-0 pointer-events-none">
            {bubbles.map((bubble) => (
                <div
                    key={bubble.id}
                    className={`absolute flex items-center justify-center transition-all duration-300
                        ${bubble.popped ? 'pointer-events-none z-0' : 'pointer-events-auto z-50 cursor-pointer'}
                    `}
                    style={{
                        left: `${bubble.x}%`,
                        top: `${bubble.y}%`,
                        width: bubble.size + 80, // Larger hit area for fast moving bubbles
                        height: bubble.size + 80,
                        transform: 'translate(-50%, -50%)',
                    }}
                    onClick={() => !bubble.popped && handlePop(bubble.id)}
                >
                    {/* Applying the new floatAround animation directly here */}
                    <div 
                        className={`flex items-center justify-center transition-all duration-300 ease-out
                             ${bubble.popped ? 'scale-150 opacity-0' : 'scale-100 opacity-90'}
                        `}
                        style={{
                            width: bubble.size,
                            height: bubble.size,
                            animation: bubble.popped ? 'none' : `floatAround ${bubble.speed}s ease-in-out infinite alternate`,
                            animationDelay: `${bubble.id * 0.2}s`,
                        }}
                    >
                        <div className={`w-full h-full rounded-full flex items-center justify-center shadow-sm border border-white/50 ${bubble.color}`}>
                            <span className="text-slate-600 font-bold text-sm pointer-events-none select-none">{bubble.text}</span>
                            
                            {bubble.popped && (
                                <span className="absolute inset-0 flex items-center justify-center text-slate-400">
                                    <X size={24} />
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {!completed && (
             <div className="absolute bottom-10 text-slate-300 font-bold text-sm tracking-widest uppercase pointer-events-none z-10">
                 {poppedCount} / {TOTAL_BUBBLES} Cleared
             </div>
        )}

      </div>
    </div>
  );
};