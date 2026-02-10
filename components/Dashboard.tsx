import React, { useEffect, useState } from 'react';
import { Trophy, Flame, Target, Star, TrendingUp, Calendar, Lock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BADGES, getUserStats, getLevel, getProgressToNextLevel } from '../services/gamification';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState(getUserStats());

  useEffect(() => {
    setStats(getUserStats());
  }, []);

  const level = getLevel(stats.points);
  const progress = getProgressToNextLevel(stats.points);

  // Mock data for the mood trend chart
  const moodData = [
    { day: 'Mon', score: 8 },
    { day: 'Tue', score: 7 },
    { day: 'Wed', score: 5 },
    { day: 'Thu', score: 6 },
    { day: 'Fri', score: 4 },
    { day: 'Sat', score: 3 },
    { day: 'Sun', score: 2 },
  ];

  return (
    <div className="flex flex-col h-full bg-[#fbf7ff] relative overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-8 pb-4 z-10">
            <h1 className="text-3xl font-bold text-slate-800 mb-1 flex items-center gap-2">
                <TrendingUp className="text-purple-600" size={32} />
                My Progress
            </h1>
            <p className="text-slate-500">Your journey to a calmer mind.</p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-24 scroll-smooth z-10 space-y-6">
            
            {/* Top Stats Row */}
            <div className="grid grid-cols-3 gap-3 animate-[slideUp_0.4s_ease-out_both]">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                    <Flame className="text-orange-500 mb-1" size={24} />
                    <span className="text-2xl font-bold text-slate-800">{stats.streak}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Day Streak</span>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                    <Star className="text-yellow-500 mb-1" size={24} />
                    <span className="text-2xl font-bold text-slate-800">{stats.points}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Total Points</span>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                    <Target className="text-emerald-500 mb-1" size={24} />
                    <span className="text-2xl font-bold text-slate-800">{stats.sessions}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Sessions</span>
                </div>
            </div>

            {/* Level Progress Card */}
            <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-purple-200 animate-[slideUp_0.5s_ease-out_0.1s_both]">
                <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-lg">
                            <Trophy size={20} className="text-yellow-300" />
                        </div>
                        <div>
                            <p className="text-purple-100 text-xs font-bold uppercase tracking-wider">Current Level</p>
                            <h2 className="text-2xl font-bold">Level {level}</h2>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-3xl font-bold opacity-20">#{level}</span>
                    </div>
                </div>
                
                {/* Progress Bar */}
                <div className="relative pt-2">
                    <div className="overflow-hidden h-3 mb-2 text-xs flex rounded-full bg-black/20">
                        <div 
                            style={{ width: `${progress}%` }} 
                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-white/90 transition-all duration-1000"
                        ></div>
                    </div>
                    <div className="flex justify-between text-xs text-purple-100 font-medium opacity-80">
                        <span>{stats.points} pts</span>
                        <span>Next Level: {Math.ceil(stats.points / 200) * 200} pts</span>
                    </div>
                </div>
            </div>

            {/* Mood Trends Chart */}
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 animate-[slideUp_0.5s_ease-out_0.2s_both]">
                <div className="flex items-center gap-2 mb-6">
                    <Calendar size={20} className="text-indigo-500" />
                    <h3 className="font-bold text-slate-700">Anxiety Trends</h3>
                </div>
                <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={moodData}>
                            <defs>
                                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis 
                                dataKey="day" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                                dy={10}
                            />
                            <YAxis 
                                hide 
                                domain={[0, 10]}
                            />
                            <Tooltip 
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                                cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                            />
                            <Area 
                                type="monotone" 
                                dataKey="score" 
                                stroke="#8b5cf6" 
                                strokeWidth={3} 
                                fillOpacity={1} 
                                fill="url(#colorScore)" 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-center text-xs text-slate-400 mt-4">Lower score = Less Anxiety</p>
            </div>

            {/* Badges Section */}
            <div>
                <h3 className="font-bold text-slate-700 mb-4 px-1">Badges Earned</h3>
                <div className="grid grid-cols-4 gap-3">
                    {BADGES.map((badge, index) => {
                        let isUnlocked = false;
                        if (badge.type === 'points') isUnlocked = stats.points >= badge.threshold;
                        if (badge.type === 'streak') isUnlocked = stats.streak >= badge.threshold;
                        if (badge.type === 'sessions') isUnlocked = stats.sessions >= badge.threshold;

                        const Icon = badge.icon;

                        return (
                            <div 
                                key={badge.id}
                                className={`aspect-square rounded-2xl flex items-center justify-center relative group transition-all duration-300
                                    ${isUnlocked 
                                        ? `bg-white shadow-sm border border-slate-100 ${badge.color.replace('text-', 'text-opacity-100 ')}` 
                                        : 'bg-slate-100 opacity-60'
                                    }
                                `}
                            >
                                {isUnlocked ? (
                                    <div className={`${badge.bg} p-2 rounded-full`}>
                                        <Icon size={20} className={badge.color} />
                                    </div>
                                ) : (
                                    <Lock size={18} className="text-slate-400" />
                                )}
                            </div>
                        );
                    })}
                </div>
                <button className="w-full mt-4 py-3 text-sm font-bold text-purple-600 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
                    View All Achievements
                </button>
            </div>
        </div>
    </div>
  );
};