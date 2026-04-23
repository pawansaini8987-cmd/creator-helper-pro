import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Play, 
  Settings, 
  DollarSign, 
  Lightbulb, 
  ExternalLink, 
  FileEdit,
  GraduationCap
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

const Learn: React.FC = () => {
  const { language } = useStore();
  const [activeCategory, setActiveCategory] = useState<'beginner' | 'monetization' | 'ai-tools'>('beginner');

  const categories = [
    { id: 'beginner', label: language === 'hi' ? 'शुरुआत' : 'Beginner', icon: GraduationCap },
    { id: 'monetization', label: language === 'hi' ? 'कमाई' : 'Earning', icon: DollarSign },
    { id: 'ai-tools', label: language === 'hi' ? 'AI टूल्स' : 'AI Tools', icon: Settings },
  ];

  const content = {
    beginner: [
      { title: language === 'hi' ? 'वीडियो एडिट कैसे करें?' : 'How to edit videos?', desc: language === 'hi' ? 'CapCut और VN के बेस्ट ट्यूटोरियल्स।' : 'Best tutorials for CapCut & VN.' },
      { title: language === 'hi' ? 'जीरो से कैसे बढ़ें?' : 'Grow from Zero?', desc: language === 'hi' ? 'सब्सक्राइबर्स पाने के गुप्त तरीके।' : 'Secret ways to get initial subscribers.' },
      { title: language === 'hi' ? '5 बड़ी गलतियां' : '5 Big Mistakes', desc: language === 'hi' ? 'जो नए क्रिएटर अक्सर करते हैं।' : 'That new creators often make.' },
    ],
    monetization: [
      { title: 'YouTube Ads', desc: language === 'hi' ? 'पार्टनर प्रोग्राम से कमाई शुरू करें।' : 'Start earning with the partner program.' },
      { title: language === 'hi' ? 'स्पॉन्सरशिप' : 'Sponsorships', desc: language === 'hi' ? 'ब्रांड्स के साथ काम कैसे करें।' : 'How to work with brands effectively.' },
      { title: 'Affiliate Marketing', desc: language === 'hi' ? 'प्रोडक्ट्स प्रमोट करके पैसे कमाएं।' : 'Earn by promoting products.' },
    ],
    'ai-tools': [
      { title: 'ElevenLabs', desc: language === 'hi' ? 'बेस्ट AI वॉइसओवर के लिए।' : 'Best for AI voiceovers.' },
      { title: 'Canva', desc: language === 'hi' ? 'थंबनेल और ग्राफिक्स के लिए।' : 'For thumbnails and graphics.' },
      { title: 'ChatGPT/Gemini', desc: language === 'hi' ? 'स्क्रिप्ट और रिसर्च के लिए।' : 'For scripts and research.' },
    ]
  };

  return (
    <div className="pb-24 px-4 pt-4">
      <h2 className="text-2xl font-bold text-zinc-100 mb-6 px-2">
        {language === 'hi' ? 'क्रिएटर एकेडमी' : 'Creator Academy'}
      </h2>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-1 px-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all",
              activeCategory === cat.id 
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" 
                : "bg-zinc-900 text-zinc-500 border border-zinc-800"
            )}
          >
            <cat.icon size={18} />
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-4"
      >
        {content[activeCategory].map((item, i) => (
          <div 
            key={i}
            className="p-5 bg-zinc-900 border border-zinc-800 rounded-3xl hover:border-zinc-700 transition-all flex justify-between items-center group shadow-sm"
          >
            <div>
              <h4 className="font-bold text-zinc-100 mb-1 group-hover:text-orange-500 transition-colors">{item.title}</h4>
              <p className="text-xs text-zinc-500">{item.desc}</p>
            </div>
            <div className="p-2 bg-zinc-800 rounded-xl text-zinc-400 group-hover:bg-orange-500 group-hover:text-white transition-all">
                {activeCategory === 'ai-tools' ? <ExternalLink size={20} /> : <Play size={20} />}
            </div>
          </div>
        ))}
      </motion.div>

      <div className="mt-10 p-6 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl">
          <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="text-orange-500" />
              <h3 className="font-extrabold text-zinc-100">{language === 'hi' ? 'आज का नया टास्क' : 'Task of the Day'}</h3>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              {language === 'hi' 
                ? 'आज 3 शॉर्ट्स वीडियो रिकॉर्ड करें और "Remix" फीचर का इस्तेमाल करें।' 
                : 'Record 3 Shorts videos today and try using the "Remix" feature.'}
          </p>
          <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="w-1/3 h-full bg-orange-500" />
          </div>
      </div>
    </div>
  );
};

export default Learn;
