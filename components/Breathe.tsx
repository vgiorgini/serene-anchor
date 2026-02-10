import React, { useState, useEffect } from 'react';
import { updateStats } from '../services/gamification';
import { CheckCircle2 } from 'lucide-react';

export const Breathe: React.FC = () => {
  const [instruction, setInstruction] = useState('Inhale');
  const [completedCycles, setCompletedCycles] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const cycle = 8000; // 4s in, 4s out
    let timeout: ReturnType<typeof setTimeout>;

    const runCycle = () => {
      setInstruction('Inhale');
      timeout = setTimeout(() => {
        setInstruction('Exhale');
        setCompletedCycles(c => c + 1);
      }, 4000);
    };

    runCycle();
    const interval = setInterval(runCycle, cycle);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
      if (completedCycles >= 3 && !finished) {
          setShowComplete(true);
      }
  }, [completedCycles, finished]);

  const handleFinish = () => {
      updateStats({ points: 30, sessions: 1 });
      setFinished(true);
  };

  if (finished) {
      return (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center animate-fade-in">
              <CheckCircle2 size={64} className="text-purple-400 mb-4 animate-bounce" />
              <h2 className="text-2xl font-bold text-slate-700 mb-2">Session Complete</h2>
              <p className="text-slate-500 mb-6">You are grounded.</p>
              <div className="text-purple-600 font-bold text-lg mb-8">+30 Points</div>
          </div>
      );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
      <h2 className="text-2xl font-bold text-purple-800 mb-8">Ground Yourself</h2>
      
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Outer animated rings - Purple/Violet */}
        <div className={`absolute w-full h-full rounded-full bg-purple-200 opacity-50 ${instruction === 'Inhale' ? 'scale-125 transition-transform duration-[4000ms] ease-in-out' : 'scale-75 transition-transform duration-[4000ms] ease-in-out'}`} />
        <div className={`absolute w-48 h-48 rounded-full bg-violet-300 opacity-50 ${instruction === 'Inhale' ? 'scale-110 transition-transform duration-[4000ms] ease-in-out' : 'scale-90 transition-transform duration-[4000ms] ease-in-out'}`} />
        
        {/* Core circle */}
        <div className="z-10 bg-gradient-to-br from-purple-500 to-violet-600 w-32 h-32 rounded-full flex items-center justify-center shadow-xl text-white font-bold text-xl tracking-widest">
          {instruction}
        </div>
      </div>

      <p className="mt-12 text-slate-600 max-w-xs mb-8">
        Focus on the circle. Sync your breathing with its movement.
      </p>

      {showComplete && (
          <button 
            onClick={handleFinish}
            className="bg-white text-purple-600 border border-purple-200 hover:bg-purple-50 px-6 py-3 rounded-full font-bold shadow-sm transition-all animate-[slideUp_0.5s_ease-out]"
          >
              I feel grounded (+30 pts)
          </button>
      )}
    </div>
  );
};