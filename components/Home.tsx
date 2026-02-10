import React, { useEffect, useState, useRef } from 'react';
import { AppView } from '../types';
import { Sun, Shield, Award, Calendar, Smile, CheckCircle, X, ArrowLeft, Trophy, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { updateStats, getUserStats, getLevel } from '../services/gamification';

const AVATAR_URL = "https://i.imgur.com/vliQRwg.png";

interface HomeProps {
  onChangeView: (view: AppView) => void;
}

export const Home: React.FC<HomeProps> = ({ onChangeView }) => {
  const [streak, setStreak] = useState(0);
  const [points, setPoints] = useState(0);
  const [moodValue, setMoodValue] = useState(5);
  const [moodSaved, setMoodSaved] = useState(false);
  const [showAvatar, setShowAvatar] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  
  // Use refs for gesture tracking to avoid re-renders during swipe
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  
  // Mock data for "Anxiety Level"
  const data = [
    { name: 'M', level: 8 },
    { name: 'T', level: 7 },
    { name: 'W', level: 5 },
    { name: 'T', level: 6 },
    { name: 'F', level: 4 },
    { name: 'S', level: 3 },
    { name: 'S', level: 2 },
  ];

  useEffect(() => {
    const stats = getUserStats();
    setStreak(stats.streak);
    setPoints(stats.points);

    // Avatar entrance sequence
    const avatarTimer = setTimeout(() => setShowAvatar(true), 600);
    const bubbleTimer = setTimeout(() => setShowBubble(true), 1400);

    return () => {
        clearTimeout(avatarTimer);
        clearTimeout(bubbleTimer);
    };
  }, []);

  const handleSaveMood = () => {
    updateStats({ points: 10, sessions: 1 });
    const newStats = getUserStats();
    setPoints(newStats.points);
    setMoodSaved(true);
    setTimeout(() => setMoodSaved(false), 3000);
  };

  // --- Gesture Handlers ---

  const handleSwipeEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    
    const distance = touchStartX.current - touchEndX.current;
    // Positive distance = Left Swipe (Start > End)
    const isLeftSwipe = distance > 50;
    
    if (isLeftSwipe) {
      setIsDismissed(true);
      setShowBubble(false);
    }

    // Reset
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onMouseDown = (e: React.MouseEvent) => {
    touchStartX.current = e.clientX;
    touchEndX.current = null;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (touchStartX.current !== null) {
      touchEndX.current = e.clientX;
    }
  };

  const onMouseUp = () => {
    handleSwipeEnd();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="relative h-full w-full bg-[#fbf7ff]">
      {/* Scrollable Content Container */}
      <div className="absolute inset-0 overflow-y-auto p-6 pb-80 scroll-smooth">
        <header className="mb-8 animate-[fadeIn_0.8s_ease-out]">
            <h1 className="text-3xl font-bold text-slate-800">Welcome Back</h1>
            <p className="text-slate-500">Take a deep breath. You are safe.</p>
        </header>

        {/* Hero Card - Lavender Gradient */}
        <div 
            onClick={() => onChangeView(AppView.REALITY_CHECK)}
            className="bg-gradient-to-br from-violet-400 to-fuchsia-400 rounded-3xl p-6 text-white shadow-lg shadow-violet-200 cursor-pointer transition-transform hover:scale-[1.02] active:scale-95 mb-6 animate-[slideUp_0.6s_ease-out_0.1s_both]"
        >
            <div className="flex items-start justify-between">
            <div>
                <h2 className="text-xl font-bold mb-1">Anxiety Spiking?</h2>
                <p className="text-violet-100 text-sm">Tap here for a Reality Anchor instead of checking news.</p>
            </div>
            <div className="bg-white/20 p-2 rounded-lg animate-float">
                <Shield size={24} />
            </div>
            </div>
        </div>

        {/* Uplift Card - Emerald Gradient */}
        <div 
            onClick={() => onChangeView(AppView.UPLIFT)}
            className="bg-gradient-to-br from-emerald-400 to-teal-400 rounded-3xl p-6 text-white shadow-lg shadow-emerald-200 cursor-pointer transition-transform hover:scale-[1.02] active:scale-95 mb-8 animate-[slideUp_0.6s_ease-out_0.15s_both]"
        >
            <div className="flex items-start justify-between">
            <div>
                <h2 className="text-xl font-bold mb-1">Need Good News?</h2>
                <p className="text-emerald-100 text-sm">Find a spark of positivity in the world.</p>
            </div>
            <div className="bg-white/20 p-2 rounded-lg">
                <Sparkles size={24} />
            </div>
            </div>
        </div>

        {/* Stats Section - Clickable to Dashboard */}
        <div className="grid grid-cols-2 gap-4 mb-8 animate-[slideUp_0.6s_ease-out_0.2s_both]">
            <div 
                onClick={() => onChangeView(AppView.DASHBOARD)}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors"
            >
                <div className="text-emerald-400 mb-2">
                    <Award size={28} />
                </div>
                <span className="text-3xl font-bold text-slate-800">{streak}</span>
                <span className="text-xs text-slate-400 uppercase tracking-wide">Days Streak</span>
            </div>
            <div 
                onClick={() => onChangeView(AppView.DASHBOARD)}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors"
            >
                <div className="text-indigo-400 mb-2">
                    <Trophy size={28} />
                </div>
                <span className="text-3xl font-bold text-slate-800">{getLevel(points)}</span>
                <span className="text-xs text-slate-400 uppercase tracking-wide">Current Level</span>
            </div>
        </div>

        {/* Mood Logger */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8 animate-[slideUp_0.6s_ease-out_0.3s_both]">
            <div className="flex items-center gap-2 mb-4">
                <Smile size={18} className="text-violet-500" />
                <h3 className="font-bold text-slate-700">How are you feeling?</h3>
            </div>
            
            {moodSaved ? (
            <div className="flex flex-col items-center justify-center py-6 text-emerald-500 animate-[fadeIn_0.5s_ease-in]">
                <CheckCircle size={40} className="mb-2" />
                <p className="font-medium">Logged! (+10 pts)</p>
            </div>
            ) : (
            <>
                <div className="flex justify-between text-xs text-slate-400 font-bold px-1 mb-6">
                    <span>Anxious</span>
                    <span>Calm</span>
                </div>
                
                <div className="relative mb-8 px-2">
                    <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={moodValue} 
                    onChange={(e) => setMoodValue(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-500"
                    />
                    <div 
                        className="absolute -top-8 transform -translate-x-1/2 bg-violet-500 text-white text-xs font-bold py-1 px-2 rounded-lg pointer-events-none transition-all shadow-sm"
                        style={{ left: `${((moodValue - 1) / 9) * 100}%` }}
                    >
                        {moodValue}
                    </div>
                </div>

                <button
                    onClick={handleSaveMood}
                    className="w-full bg-violet-500 hover:bg-violet-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md active:scale-95 flex justify-center items-center gap-2"
                >
                    Log Mood
                </button>
            </>
            )}
        </div>

        {/* Progress Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-20 animate-[slideUp_0.6s_ease-out_0.4s_both]">
            <div className="flex items-center gap-2 mb-4">
                <Calendar size={18} className="text-emerald-400" />
                <h3 className="font-bold text-slate-700">Weekly Progress</h3>
            </div>
            <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    dy={10}
                />
                <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                />
                <Line 
                    type="monotone" 
                    dataKey="level" 
                    stroke="#8b5cf6" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} 
                    activeDot={{ r: 6 }} 
                />
                </LineChart>
            </ResponsiveContainer>
            </div>
            <p className="text-center text-xs text-slate-400 mt-2">Lower levels indicate less anxiety</p>
        </div>
      </div>

      {/* Floating Therapist Avatar */}
      <div 
        className={`absolute bottom-0 left-0 z-40 transition-transform duration-700 cubic-bezier(0.175, 0.885, 0.32, 1.275) ${isDismissed ? '-translate-x-[120%]' : (showAvatar ? 'translate-y-6' : 'translate-y-full')}`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={handleSwipeEnd}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        style={{ cursor: 'grab' }}
      >
        <div className="relative w-80 h-80">
            {/* Swipe Indicator */}
            {!isDismissed && showAvatar && (
                <div className="absolute -top-12 left-1/4 transform z-50 flex flex-col items-center animate-bounce opacity-90 pointer-events-none">
                    <div className="flex items-center gap-2 text-white text-sm font-bold tracking-widest uppercase mb-1 bg-slate-800/90 px-4 py-2 rounded-full shadow-lg border border-slate-700 backdrop-blur-md">
                        <ArrowLeft size={16} className="text-violet-300" />
                        <span>Swipe to hide</span>
                    </div>
                </div>
            )}

            <img 
                src={AVATAR_URL}
                alt="Your Therapist Friend"
                draggable={false}
                className="w-full h-full object-contain drop-shadow-2xl relative z-10 animate-sway origin-bottom transform transition-transform select-none"
                onClick={() => setShowBubble(prev => !prev)}
            />

            {/* Speech Bubble */}
            <div 
                className={`absolute bottom-[65%] left-[65%] z-50 bg-white px-5 py-4 rounded-3xl rounded-bl-none shadow-xl border border-purple-100 w-52 transition-all duration-500 origin-bottom-left ${showBubble && !isDismissed ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}
            >
                <div className="absolute -top-2 -right-2">
                    <button 
                        onClick={(e) => { e.stopPropagation(); setShowBubble(false); }} 
                        className="bg-slate-100 hover:bg-slate-200 rounded-full p-1 text-slate-400"
                    >
                        <X size={12} />
                    </button>
                </div>
                <p className="text-slate-800 text-lg font-quicksand font-medium leading-snug">
                    "Hi love! You are safe here. Let's take a moment just for you."
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};