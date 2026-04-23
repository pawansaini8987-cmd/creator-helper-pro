import React from 'react';
import { Languages, Bell } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

const Header: React.FC = () => {
  const { language, toggleLanguage } = useStore();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050508]/80 backdrop-blur-xl border-b border-white/5 px-4 py-4">
      <div className="max-w-md mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="font-bold text-xl tracking-tight text-white">
            Creator<span className="text-[#FF6B00]">Pro</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            id="lang-toggle"
            onClick={toggleLanguage}
            className="px-3 py-1.5 rounded-full bg-white/10 text-white hover:text-orange-500 transition-colors flex items-center gap-2"
          >
            <span className={cn("text-[10px] font-bold", language === 'en' ? "text-[#FF6B00]" : "opacity-60")}>EN</span>
            <span className={cn("text-[10px] font-bold", language === 'hi' ? "text-[#FF6B00]" : "opacity-60")}>हिं</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
