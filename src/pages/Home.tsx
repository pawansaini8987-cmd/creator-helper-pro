import React from 'react';
import { motion } from 'motion/react';
import { 
  Type, 
  Image as ImageIcon, 
  Hash, 
  FileText, 
  Lightbulb, 
  Clock, 
  CheckCircle2, 
  DollarSign, 
  Youtube, 
  Instagram,
  ArrowRight,
  Zap
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface HomeProps {
  onSelectTab: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ onSelectTab }) => {
  const { language } = useStore();

  const quickLinks = [
    { title: language === 'hi' ? 'YouTube टाइटल्स' : 'YouTube Titles', icon: Type, color: 'bg-orange-500' },
    { title: language === 'hi' ? 'वीडियो आइडियाज़' : 'Video Ideas', icon: Lightbulb, color: 'bg-purple-600' },
    { title: language === 'hi' ? 'हैशटैग्स' : 'Hashtags', icon: Hash, color: 'bg-blue-500' },
    { title: language === 'hi' ? 'चेकलिस्ट' : 'Checklist', icon: CheckCircle2, color: 'bg-emerald-500' },
  ];

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="px-4 pt-6 pb-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#8A2BE2] to-[#4B0082] p-6 shadow-xl shadow-purple-900/20"
        >
          <div className="relative z-10">
            <p className="text-[10px] uppercase font-bold tracking-widest text-white/70 mb-1">
              {language === 'hi' ? 'Creators का असली साथी' : 'The ultimate partner for creators'}
            </p>
            <h2 className="text-3xl font-extrabold text-white leading-tight">
              {language === 'hi' ? 'आज का' : 'Today\'s'} <br/>
              <span className="text-[#FF6B00]">{language === 'hi' ? 'बेस्ट टाइम' : 'Best Time'}</span>
            </h2>
            <div className="text-4xl font-black text-white mt-2 tracking-tighter">6:00 PM</div>
            <p className="text-[10px] text-white/50 mt-4 leading-relaxed uppercase font-semibold italic">
              {language === 'hi' 
                ? 'Indian Audience for YouTube & Reels' 
                : 'Indian Audience for YouTube & Reels'}
            </p>
            <button 
              onClick={() => onSelectTab('tools')}
              className="mt-6 bg-[#FF6B00] hover:bg-[#ff8c00] text-white px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-[#FF6B00]/20"
            >
              {language === 'hi' ? 'टूल्स देखें' : 'Try Tools'}
              <ArrowRight size={16} />
            </button>
          </div>
          
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 h-full w-24 bg-white/5 skew-x-[-20deg] translate-x-12 translate-y-[-10%]" />
          <div className="absolute top-4 right-[-15px] bg-[#FF6B00] text-white text-[8px] font-black py-1 px-8 rotate-45 select-none">
            PRO
          </div>
        </motion.div>
      </section>

      {/* Quick Access */}
      <section className="px-4 mt-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 px-2">
            {language === 'hi' ? 'Trending Tools' : 'Trending Tools'}
          </h3>
          <button onClick={() => onSelectTab('tools')} className="text-[11px] font-bold text-[#FF6B00] uppercase tracking-wider">{language === 'hi' ? 'सब देखें' : 'See All'}</button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {quickLinks.map((link, i) => (
            <motion.button
              key={link.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onSelectTab('tools')}
              className="group glass-card rounded-2xl p-4 flex flex-col items-start gap-4 hover:border-white/20 transition-all text-left"
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-black/20",
                i === 0 || i === 3 ? "bg-[#FF6B00]/20 text-[#FF6B00]" : "bg-[#8A2BE2]/20 text-[#8A2BE2]"
              )}>
                <link.icon size={20} />
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-white leading-none mb-1">{link.title}</h4>
                <p className="text-[10px] text-white/50">{i === 0 ? '20 Viral Ideas' : i === 1 ? '50+ Daily Topics' : i === 2 ? 'Top Trending' : 'Intro to CTA'}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Daily Trending Section mimicking the Design HTML */}
      <section className="px-4 mt-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 px-2 mb-4">
          {language === 'hi' ? 'Today\'s Trend' : 'Today\'s Trend'}
        </h3>
        <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
          <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-2xl shadow-inner">
            🎬
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">"Day in Life" Vlogs</h4>
            <p className="text-[10px] text-[#FF6B00] font-bold mt-0.5">Trending in India +240%</p>
          </div>
        </div>
      </section>

      {/* Daily Growth Tip */}
      <section className="px-4 mt-8">
        <div className="bg-purple-600/10 border border-purple-500/20 rounded-3xl p-6 relative overflow-hidden">
          <h3 className="font-bold text-purple-400 flex items-center gap-2 mb-2 italic">
            <Zap size={18} />
            {language === 'hi' ? 'आज की ग्रोथ टिप' : 'Daily Growth Tip'}
          </h3>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {language === 'hi' 
              ? 'वीडियो के पहले 3 सेकंड सबसे जरूरी हैं। एक "Hook" जरूर डालें जो सस्पेंस बनाए रखे।' 
              : 'The first 3 seconds of your video are crucial. Always include a "Hook" that maintains suspense.'}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
