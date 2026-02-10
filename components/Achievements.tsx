import React, { useEffect, useState } from 'react';
import { ArrowLeft, Lock, Trophy } from 'lucide-react';
import { BADGES, getUserStats, getLevel, getProgressToNextLevel } from '../services/gamification.ts';
import { AppView } from '../types';

interface AchievementsProps {
  onBack: () => void;
}

export const Achievements: React.FC<AchievementsProps> = ({ onBack }) => {
  const [stats, setStats] = useState(getUserStats());

  useEffect(() => {
    setStats(getUserStats());
  }, []);

  const level = getLevel(stats.points);
  const progress = getProgressToNextLevel(stats.points);

  return (
    <div className="flex flex-col h-full bg-[#fbf7ff] relative overflow-hidden">
        {/* Header */}
        <div className="p-6 pb-2 z-10">
            <button 
                onClick={onBack}
                className="flex items-center gap-2 text-slate-500 hover:text-purple-600 transition-colors mb-6 font-medium"
            >
                <ArrowLeft size={20} />
                Back to Home
            </button>
            
            <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
                <Trophy className="text-yellow-500" size={32} />
                Achievements
            </h1>
            <p className="text-slate-500">Track your journey to serenity.</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 pt-2 pb-20 scroll-smooth z-10">
            
            {/* Level Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg shadow-purple-200 mb-8 animate-[slideUp_0.4s_ease-out_both]">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <span className="text-indigo-200 font-bold uppercase tracking-wider text-xs">Current Level</span>
                        <div className="text-4xl font-bold">{level}</div>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold">{stats.points}</div>
                        <span className="text-indigo-200 text-xs font-medium">Total Points</span>
                    </div>
                </div>
                
                {/* Progress Bar */}
                <div className="relative pt-2">
                    <div className="overflow-hidden h-2 mb-1 text-xs flex rounded-full bg-black/20">
                        <div 
                            style={{ width: `${progress}%` }} 
                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-white/90 transition-all duration-1000"
                        ></div>
                    </div>
                    <div className="flex justify-between text-xs text-indigo-100 font-medium">
                        <span>Lvl {level}</span>
                        <span>{Math.round(200 - (stats.points % 200))} pts to next</span>
                        <span>Lvl {level + 1}</span>
                    </div>
                </div>
            </div>

            {/* Badges Grid */}
            <h2 className="text-lg font-bold text-slate-700 mb-4">Badges</h2>
            <div className="grid grid-cols-2 gap-4">
                {BADGES.map((badge, index) => {
                    let isUnlocked = false;
                    if (badge.type === 'points') isUnlocked = stats.points >= badge.threshold;
                    if (badge.type === 'streak') isUnlocked = stats.streak >= badge.threshold;
                    if (badge.type === 'sessions') isUnlocked = stats.sessions >= badge.threshold;

                    const Icon = badge.icon;

                    return (
                        <div 
                            key={badge.id}
                            className={`p-4 rounded-2xl border transition-all duration-500 flex flex-col items-center text-center gap-3 relative overflow-hidden group
                                ${isUnlocked 
                                    ? 'bg-white border-slate-100 shadow-sm' 
                                    : 'bg-slate-50 border-slate-100 opacity-70'
                                }
                            `}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={`
                                w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110
                                ${isUnlocked ? badge.bg + ' ' + badge.color : 'bg-slate-200 text-slate-400'}
                            `}>
                                {isUnlocked ? <Icon size={28} /> : <Lock size={24} />}
                            </div>
                            
                            <div>
                                <h3 className={`font-bold text-sm ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}>
                                    {badge.name}
                                </h3>
                                <p className="text-xs text-slate-400 leading-tight mt-1">{badge.description}</p>
                            </div>

                            {isUnlocked && (
                                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    </div>
  );
};