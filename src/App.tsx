/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Tools from './pages/Tools';
import Trends from './pages/Trends';
import Learn from './pages/Learn';
import Profile from './pages/Profile';
import { useStore } from './store/useStore';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const { language } = useStore();

  const renderPage = () => {
    switch (activeTab) {
      case 'home': return <Home onSelectTab={setActiveTab} />;
      case 'tools': return <Tools />;
      case 'trends': return <Trends />;
      case 'learn': return <Learn />;
      case 'profile': return <Profile />;
      default: return <Home onSelectTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans selection:bg-[#FF6B00]/30 relative overflow-x-hidden">
      {/* Background decoration matching Design HTML */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,rgba(138,43,226,0.15)_0%,transparent_40%),radial-gradient(circle_at_90%_80%,rgba(255,107,0,0.15)_0%,transparent_40%)]" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-center items-start md:items-center min-h-screen md:p-8">
        
        {/* Desktop Sidebars matching Design HTML */}
        <div className="hidden lg:block fixed left-10 top-1/4 w-[280px] space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-[32px] p-8 shadow-2xl"
          >
            <div className="text-[10px] text-white/40 font-bold tracking-[0.2em] mb-4 uppercase">Latest Output</div>
            <div className="space-y-4">
              <div>
                <div className="text-[10px] text-[#FF6B00] font-bold uppercase mb-1">Hindi Title</div>
                <div className="text-sm font-medium leading-relaxed">"सिर्फ 5 मिनट में वायरल वीडियो कैसे बनाएं!"</div>
              </div>
              <div>
                <div className="text-[10px] text-[#FF6B00] font-bold uppercase mb-1">English Title</div>
                <div className="text-sm font-medium leading-relaxed">"How to go viral in 5 min! (2025 Strategy)"</div>
              </div>
            </div>
            <hr className="my-6 border-white/5" />
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">Copy All</span>
              <div className="w-8 h-8 bg-[#FF6B00] rounded-full shadow-lg shadow-[#FF6B00]/40 flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white/40 rounded-sm" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile Frame Container */}
        <div className="w-full max-w-md mx-auto md:border-[8px] md:border-zinc-800 md:rounded-[48px] md:h-[800px] md:overflow-hidden relative shadow-2xl bg-[#0f0f15] md:shadow-black/50">
          <div className="md:h-full md:overflow-y-auto no-scrollbar">
            <Header />
            <main className="relative min-h-[calc(100vh-140px)] md:min-h-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderPage()}
                </motion.div>
              </AnimatePresence>
            </main>
            <div className="h-24 md:hidden" /> {/* Spacer for bottom nav */}
          </div>
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} language={language} />
        </div>

        {/* Right Desktop Sidebar matching Design HTML */}
        <div className="hidden lg:block fixed right-10 top-1/3 w-[280px]">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-[32px] p-8 shadow-2xl"
          >
            <div className="text-sm font-bold text-white mb-6">Upload Checklist</div>
            <div className="space-y-4">
              {[
                { text: 'Thumbnail text clear?', done: true },
                { text: 'Title has SEO Keyword?', done: true },
                { text: 'First 3 lines of Desc?', done: true },
                { text: 'Comments Pinned?', done: false },
                { text: 'Tags Added (10-15)?', done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={cn("w-2 h-2 rounded-full", item.done ? "bg-[#FF6B00]" : "bg-white/10")} />
                  <span className={cn("text-[13px]", item.done ? "text-white/80" : "text-white/30")}>{item.text}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/5">
              <div className="text-[10px] text-white/30 font-bold tracking-[0.2em] mb-4 uppercase">Monetization</div>
              <div className="flex flex-wrap gap-2">
                {['Sponsorships', 'Affiliate', 'Ad Revenue', 'Merch'].map(tag => (
                  <span key={tag} className="px-2 py-1 bg-[#FF6B00]/10 text-[#FF6B00] text-[10px] font-bold rounded-lg border border-[#FF6B00]/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
