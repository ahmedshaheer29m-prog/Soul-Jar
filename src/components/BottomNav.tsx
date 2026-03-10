import React from 'react';
import { Home, Heart, Sparkles, Settings, MessageSquare, Book } from 'lucide-react';

export type TabType = 'home' | 'jar' | 'journal' | 'favorites' | 'ai_sheikh' | 'settings';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: TabType; icon: React.FC<any>; label: string }[] = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'jar', icon: Sparkles, label: 'Jar' },
    { id: 'journal', icon: Book, label: 'Journal' },
    { id: 'favorites', icon: Heart, label: 'Saved' },
    { id: 'ai_sheikh', icon: MessageSquare, label: 'Sheikh' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-card border-t px-1 py-3 pb-8 md:pb-4 flex justify-around items-center z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all duration-300 min-w-[50px] ${
              isActive ? 'text-soul-ink scale-105' : 'text-soul-ink/30 hover:text-soul-ink/50'
            }`}
            style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
          >
            <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-pastel-blue/20' : ''}`}>
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[8px] font-bold uppercase tracking-tighter transition-opacity ${isActive ? 'opacity-100' : 'opacity-60'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
