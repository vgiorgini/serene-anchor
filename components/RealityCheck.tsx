import React, { useState } from 'react';
import { getRealityCheck } from '../services/geminiService';
import { Loader2, ShieldCheck, Check } from 'lucide-react';
import { updateStats } from '../services/gamification';

export const RealityCheck: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    const result = await getRealityCheck();
    setMessage(result);
    setLoading(false);
    
    if (!pointsAwarded) {
        updateStats({ points: 20, sessions: 1 });
        setPointsAwarded(true);
    }
  };

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className="flex flex-col items-center justify-center min-h-full p-6 text-center animate-fade-in pb-10">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-purple-100 max-w-md w-full animate-[slideUp_0.4s_ease-out_both]">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-purple-100 rounded-full text-purple-600 animate-pulse">
              <ShieldCheck size={48} />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Is everything okay?</h2>
          
          {!message && !loading && (
            <p className="text-slate-600 mb-8">
              You're feeling the urge to check the news. That's anxiety trying to find control. 
              Instead of doomscrolling, let's just verify that the world is stable right now.
            </p>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="animate-spin text-purple-500 mb-4" size={32} />
              <p className="text-slate-400">Connecting to the calm...</p>
            </div>
          )}

          {message && (
            <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 mb-8 animate-[fadeIn_0.5s_ease-in]">
              <p className="text-lg text-slate-700 leading-relaxed italic">
                "{message}"
              </p>
              {pointsAwarded && (
                  <div className="mt-4 flex items-center justify-center text-emerald-500 font-bold text-sm gap-1 animate-bounce">
                      <Check size={16} /> +20 Points
                  </div>
              )}
            </div>
          )}

          {!message && !loading ? (
            <button
              onClick={handleCheck}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Check Reality Status
            </button>
          ) : (
            !loading && (
              <button
                onClick={() => setMessage(null)}
                className="text-purple-500 hover:text-purple-700 font-medium py-2"
              >
                Okay, I feel better
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};