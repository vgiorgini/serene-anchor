import React, { useState, useEffect } from 'react';
import { getPositiveStory } from '../services/geminiService';
import { Sparkles, RefreshCw, Loader2 } from 'lucide-react';
import { updateStats } from '../services/gamification';

export const Uplift: React.FC = () => {
  const [story, setStory] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [hasLoadedFirst, setHasLoadedFirst] = useState(false);
  const [showPoints, setShowPoints] = useState(false);

  const fetchStory = async () => {
    setLoading(true);
    setShowPoints(false);
    const result = await getPositiveStory();
    setStory(result);
    setLoading(false);
    setHasLoadedFirst(true);
    
    // Award points
    updateStats({ points: 15, sessions: 1 });
    setShowPoints(true);
    setTimeout(() => setShowPoints(false), 3000);
  };

  useEffect(() => {
    fetchStory();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
      <h2 className="text-2xl font-bold text-emerald-600 mb-6 flex items-center gap-2 animate-[fadeIn_0.5s_ease-out]">
        <Sparkles className="text-emerald-400" />
        Good Things Are Happening
      </h2>

      <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-emerald-100 max-w-md w-full relative overflow-hidden min-h-[250px] flex flex-col justify-center transition-all duration-300">
        {/* Decorative background blob */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-100 rounded-full opacity-50 blur-xl animate-pulse"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-teal-100 rounded-full opacity-50 blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {loading ? (
          <div className="flex flex-col items-center justify-center z-10 animate-[fadeIn_0.3s_ease-out]">
            <Loader2 size={40} className="text-emerald-400 animate-spin mb-4" />
            <p className="text-emerald-600 font-medium text-lg animate-pulse">Finding a spark of joy...</p>
            <p className="text-emerald-400/80 text-sm mt-2">Scanning the world for positivity</p>
          </div>
        ) : (
          <div className="relative z-10 animate-[slideUp_0.5s_ease-out] flex flex-col items-center">
            <p className="text-lg text-slate-700 leading-relaxed font-medium">
              {story}
            </p>
            {showPoints && (
                <div className="mt-4 bg-emerald-100 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full animate-bounce">
                    +15 Points
                </div>
            )}
          </div>
        )}
      </div>

      {/* Only show button after first load to prevent impatient clicking during initial fetch */}
      <div className={`mt-8 transition-opacity duration-500 ${hasLoadedFirst && !loading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <button
          onClick={fetchStory}
          disabled={loading}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold px-6 py-3 bg-emerald-50 hover:bg-emerald-100 rounded-full transition-colors shadow-sm hover:shadow-md active:scale-95"
        >
          <RefreshCw size={18} />
          Tell me another
        </button>
      </div>
    </div>
  );
};