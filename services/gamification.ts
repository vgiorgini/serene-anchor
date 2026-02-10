import { Trophy, Flame, Zap, Star, Crown, Footprints, Target, Shield, Heart } from 'lucide-react';

export const BADGES = [
  { id: 'first_step', name: 'First Step', description: 'Complete your first session', icon: Footprints, threshold: 1, type: 'sessions', color: 'text-emerald-500', bg: 'bg-emerald-100' },
  { id: 'points_100', name: 'Novice Anchor', description: 'Earn 100 Points', icon: Star, threshold: 100, type: 'points', color: 'text-yellow-500', bg: 'bg-yellow-100' },
  { id: 'streak_3', name: 'Momentum', description: '3 Day Streak', icon: Flame, threshold: 3, type: 'streak', color: 'text-orange-500', bg: 'bg-orange-100' },
  { id: 'sessions_10', name: 'Dedication', description: '10 Sessions Completed', icon: Target, threshold: 10, type: 'sessions', color: 'text-blue-500', bg: 'bg-blue-100' },
  { id: 'points_500', name: 'Serene Master', description: 'Earn 500 Points', icon: Crown, threshold: 500, type: 'points', color: 'text-indigo-500', bg: 'bg-indigo-100' },
  { id: 'streak_7', name: 'Unstoppable', description: '7 Day Streak', icon: Zap, threshold: 7, type: 'streak', color: 'text-purple-500', bg: 'bg-purple-100' },
  { id: 'reality_warrior', name: 'Reality Warrior', description: '20 Reality Checks', icon: Shield, threshold: 20, type: 'sessions', color: 'text-cyan-500', bg: 'bg-cyan-100' },
  { id: 'zen_mind', name: 'Zen Mind', description: 'Earn 1000 Points', icon: Heart, threshold: 1000, type: 'points', color: 'text-rose-500', bg: 'bg-rose-100' },
];

export const getUserStats = () => {
    const points = parseInt(localStorage.getItem('serene_points') || '0');
    const streak = parseInt(localStorage.getItem('serene_streak') || '1');
    const sessions = parseInt(localStorage.getItem('serene_sessions') || '0');
    return { points, streak, sessions };
};

export const updateStats = (updates: { points?: number; sessions?: number }) => {
    const current = getUserStats();
    let newPoints = current.points;
    let newSessions = current.sessions;

    if (updates.points) {
        newPoints += updates.points;
        localStorage.setItem('serene_points', newPoints.toString());
    }
    if (updates.sessions) {
        newSessions += updates.sessions;
        localStorage.setItem('serene_sessions', newSessions.toString());
    }
    return { points: newPoints, streak: current.streak, sessions: newSessions };
};

export const getLevel = (points: number) => {
    return Math.floor(points / 200) + 1;
};

export const getProgressToNextLevel = (points: number) => {
    const level = getLevel(points);
    const currentLevelBase = (level - 1) * 200;
    const nextLevelBase = level * 200;
    const progress = points - currentLevelBase;
    const percent = (progress / 200) * 100;
    return Math.min(100, Math.max(0, percent));
};