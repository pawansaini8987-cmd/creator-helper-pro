import React from 'react';
import { Home, Zap, TrendingUp, BookOpen, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: 'hi' | 'en';
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, language }) => {
  const tabs = [
    { id: 'home', icon: Home, label: language === 'hi' ? 'होम' : 'Home' },
    { id: 'tools', icon: Zap, label: language === 'hi' ? 'टूल्स' : 'Tools' },
    { id: 'trends', icon: TrendingUp, label: language === 'hi' ? 'ट्रेंड्स' : 'Trends' },
    { id: 'learn', icon: BookOpen, label: language === 'hi' ? 'सीखें' : 'Learn' },
    { id: 'profile', icon: User, label: language === 'hi' ? 'प्रोफ़ाइल' : 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0f0f15]/95 backdrop-blur-xl border-t border-white/5 px-2 py-3 pb-6 z-50">
      <div className="max-w-md mx-auto flex justify-around items-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 transition-all duration-300",
              activeTab === tab.id 
                ? "text-[#FF6B00] scale-110" 
                : "text-white/40 hover:text-white/60"
            )}
          >
            <tab.icon size={20} />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
