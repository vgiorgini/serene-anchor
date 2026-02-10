import React from 'react';
import { Home, Wind, Anchor, BarChart2, PenTool } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { view: AppView.HOME, icon: Home, label: 'Home' },
    { view: AppView.BREATHE, icon: Wind, label: 'Breathe' },
    { view: AppView.REALITY_CHECK, icon: Anchor, label: 'Anchor' },
    { view: AppView.DASHBOARD, icon: BarChart2, label: 'Progress' },
    { view: AppView.JOURNAL, icon: PenTool, label: 'Vent' },
  ];

  return (
    <div className="bg-white/90 backdrop-blur-md border-t border-purple-100 px-4 py-3 flex justify-around items-center z-50 shrink-0 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.view;
        return (
          <button
            key={item.view}
            onClick={() => onChangeView(item.view)}
            className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${
              isActive ? 'text-purple-600 scale-110' : 'text-slate-400 hover:text-purple-400'
            }`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};