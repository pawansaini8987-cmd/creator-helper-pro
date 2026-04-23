import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Type, 
  Image as ImageIcon, 
  Hash, 
  FileText, 
  Lightbulb, 
  CheckCircle2, 
  MessageSquare,
  Copy,
  Save,
  RotateCcw,
  Loader2,
  X,
  Zap,
  RefreshCw
} from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { useStore } from '../store/useStore';
import { GeneratorResult, Niche } from '../types';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';
import Toast, { ToastType } from '../components/Toast';

const Tools: React.FC = () => {
  const { language, addFavorite, checklist, toggleChecklistItem, resetChecklist } = useStore();
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [topic, setTopic] = useState('');
  const [niche, setNiche] = useState<Niche>('tech');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: ToastType }>({
    visible: false,
    message: '',
    type: 'success'
  });

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ visible: true, message, type });
  };

  const tools = [
    { id: 'titles', title: language === 'hi' ? 'टाइटल जनरेटर' : 'Title Generator', icon: Type, description: language === 'hi' ? '20 वायरल टाइटल्स' : '20 Viral Titles' },
    { id: 'thumbText', title: language === 'hi' ? 'थंबनेल टेक्स्ट' : 'Thumbnail Text', icon: ImageIcon, description: language === 'hi' ? '15 धमाकेदार आइडियाज़' : '15 Bold Ideas' },
    { id: 'hashtags', title: language === 'hi' ? 'हैशटैग्स' : 'Hashtags', icon: Hash, description: language === 'hi' ? 'ट्रेंडिंग टैग्स' : 'Trending Tags' },
    { id: 'script', title: language === 'hi' ? 'स्क्रिप्ट' : 'Script Generator', icon: FileText, description: language === 'hi' ? 'हुक + बॉडी + CTA' : 'Hook + Body + CTA' },
    { id: 'ideas', title: language === 'hi' ? 'वीडियो आइडियाज़' : 'Video Ideas', icon: Lightbulb, description: language === 'hi' ? '50+ निचे आइडियाज़' : '50+ Niche Ideas' },
    { id: 'caption', title: language === 'hi' ? 'कैप्शन' : 'Caption Generator', icon: MessageSquare, description: language === 'hi' ? 'इंस्टाग्राम/रील्स' : 'Insta/Reels' },
  ];

  const niches: Niche[] = ['tech', 'gaming', 'motivation', 'facts', 'vlogs', 'education', 'finance', 'entertainment'];

  const [showChecklist, setShowChecklist] = useState(false);

  const handleGenerate = async () => {
    if (!topic && activeTool !== 'ideas') return;
    setLoading(true);
    setResult(null);
    try {
      let data = '';
      switch (activeTool) {
        case 'titles': data = await geminiService.generateTitles(topic, language); break;
        case 'thumbText': data = await geminiService.generateThumbnailText(topic); break;
        case 'hashtags': data = await geminiService.generateHashtags(topic); break;
        case 'script': data = await geminiService.generateScript(topic, language); break;
        case 'ideas': data = await geminiService.findVideoIdeas(niche); break;
        case 'caption': data = await geminiService.generateCaption(topic); break;
      }
      setResult(data);
    } catch (error) {
      showToast(language === 'hi' ? 'कुछ गलत हुआ!' : 'Something went wrong!', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      showToast(language === 'hi' ? 'कॉपी कर लिया गया!' : 'Copied successfully!');
    }
  };

  const handleSave = () => {
    if (result && activeTool) {
      const fav: GeneratorResult = {
        id: Date.now().toString(),
        type: activeTool as any,
        content: result,
        language,
        timestamp: Date.now()
      };
      addFavorite(fav);
      showToast(language === 'hi' ? 'फेवरेट्स में सेव हुआ!' : 'Saved to favorites!');
    }
  };

  const checkedCount = checklist.filter(item => item.checked).length;

  return (
    <div className="pb-24 px-4 pt-4">
      <h2 className="text-2xl font-bold text-zinc-100 mb-4 px-2">
        {language === 'hi' ? 'क्रिएटर टूल्स' : 'Creator Tools'}
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {activeTool === null ? (
          <div className="grid grid-cols-2 gap-3">
            {tools.map((tool, i) => (
              <motion.button
                key={tool.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTool(tool.id)}
                className="flex flex-col items-start p-5 glass-card rounded-3xl hover:border-white/20 transition-all text-left"
              >
                <div className={cn(
                  "p-3 rounded-2xl mb-4",
                  i % 3 === 0 ? "bg-[#FF6B00]/20 text-[#FF6B00]" : "bg-[#8A2BE2]/20 text-[#8A2BE2]"
                )}>
                  <tool.icon size={22} />
                </div>
                <div className="font-bold text-white text-[13px] leading-tight">{tool.title}</div>
                <div className="text-[10px] text-white/40 mt-1 uppercase tracking-wider font-semibold">{tool.description}</div>
              </motion.button>
            ))}
            
            {/* Checklist Card */}
            <motion.div
               whileTap={{ scale: 0.95 }}
               onClick={() => setShowChecklist(true)}
               className="col-span-2 p-6 bg-gradient-to-br from-[#8A2BE2] to-[#4B0082] rounded-[32px] text-white relative overflow-hidden cursor-pointer shadow-xl shadow-purple-950/20"
            >
              <div className="flex justify-between items-center relative z-10">
                <div>
                  <h3 className="font-bold text-lg">{language === 'hi' ? 'अपलोड चेकलिस्ट' : 'Upload Checklist'}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-20 h-1 bg-white/20 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#FF6B00] transition-all duration-500" 
                        style={{ width: `${(checkedCount / checklist.length) * 100}%` }} 
                      />
                    </div>
                    <span className="text-[10px] font-bold opacity-70 uppercase tracking-tighter">
                      {checkedCount}/{checklist.length} DONE
                    </span>
                  </div>
                  <button className="mt-5 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-[11px] font-bold hover:bg-white/30 transition-colors uppercase tracking-widest">
                    {language === 'hi' ? 'लिस्ट खोलें' : 'Open List'}
                  </button>
                </div>
                <CheckCircle2 size={48} className={cn("transition-all duration-500", checkedCount === checklist.length ? "text-emerald-400 opacity-100" : "opacity-20")} />
              </div>
              {/* Decoration */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
            </motion.div>

            <AnimatePresence>
              {showChecklist && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-6"
                >
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-[#0f0f15] border border-white/10 w-full max-w-xs rounded-3xl p-6 shadow-2xl relative"
                  >
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-zinc-100 tracking-tight">{language === 'hi' ? 'अपलोड चेकलिस्ट' : 'Review Checklist'}</h3>
                      <button onClick={() => setShowChecklist(false)} className="text-zinc-500 hover:text-white transition-colors">
                        <X size={20} />
                      </button>
                    </div>
                    <div className="space-y-3">
                      {checklist.map(item => (
                        <button 
                          key={item.id} 
                          onClick={() => toggleChecklistItem(item.id)}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-2xl border transition-all text-left",
                            item.checked ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-100" : "bg-white/5 border-white/5 text-zinc-400"
                          )}
                        >
                          <div className={cn(
                            "w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all",
                            item.checked ? "bg-emerald-500 border-emerald-500" : "border-zinc-700"
                          )}>
                            {item.checked && <CheckCircle2 size={12} className="text-white" />}
                          </div>
                          <span className="text-xs font-medium">{item.label}</span>
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-8">
                       <button 
                        onClick={() => setShowChecklist(false)}
                        className="flex-[2] bg-[#FF6B00] text-white font-bold py-3 rounded-2xl shadow-lg shadow-[#FF6B00]/20 transition-transform active:scale-95 text-sm"
                      >
                         {language === 'hi' ? 'हो गया' : 'Done'}
                      </button>
                      <button 
                        onClick={() => { if(confirm('Reset all?')) resetChecklist(); }}
                        className="flex-1 bg-white/5 text-zinc-500 hover:text-zinc-300 font-bold py-3 rounded-2xl transition-transform active:scale-95 text-sm flex items-center justify-center"
                        title="Reset"
                      >
                        <RotateCcw size={18} />
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <button 
                onClick={() => { setActiveTool(null); setTopic(''); setResult(null); }}
                className="p-2 bg-zinc-800 rounded-xl text-zinc-400 hover:text-zinc-100"
              >
                <X size={20} />
              </button>
              <h3 className="font-bold text-zinc-200">
                {tools.find(t => t.id === activeTool)?.title}
              </h3>
              <div className="w-10"></div>
            </div>

            <div className="space-y-4">
              {activeTool === 'ideas' ? (
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block tracking-wider">
                    {language === 'hi' ? 'अपका निश चुनें' : 'Choose Niche'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {niches.map(n => (
                      <button
                        key={n}
                        onClick={() => setNiche(n)}
                        className={cn(
                          "py-2 rounded-xl text-xs font-bold capitalize transition-all",
                          niche === n ? "bg-orange-500 text-white" : "bg-zinc-800 text-zinc-400"
                        )}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block tracking-wider">
                    {language === 'hi' ? 'टॉपिक / विषय लिखें' : 'Enter Topic'}
                  </label>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder={language === 'hi' ? 'जैसे: Best AI tools, Vlog idea...' : 'e.g. Best AI tools, Vlog idea...'}
                    className="w-full bg-zinc-800 border-none rounded-2xl p-4 text-zinc-200 text-sm focus:ring-2 focus:ring-orange-500/50 min-h-[100px]"
                  />
                </div>
              )}

              <button
                id="generate-btn"
                onClick={handleGenerate}
                disabled={loading || (!topic && activeTool !== 'ideas')}
                className="w-full h-14 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Zap size={20} />}
                {language === 'hi' ? 'जेनरेट करें' : 'Generate'}
              </button>
            </div>

            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">{language === 'hi' ? 'रिजल्ट' : 'Result'}</span>
                    <div className="flex gap-2">
                      <button onClick={handleCopy} className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors" title="Copy">
                        <Copy size={16} />
                      </button>
                      <button onClick={handleSave} className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors" title="Save">
                        <Save size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="bg-zinc-800/50 rounded-2xl p-4 text-sm text-zinc-300 prose prose-invert max-w-none overflow-y-auto max-h-[300px] border border-zinc-700/50">
                    <Markdown>{result}</Markdown>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <Toast 
        isVisible={toast.visible} 
        message={toast.message} 
        type={toast.type} 
        onClose={() => setToast({ ...toast, visible: false })} 
      />
    </div>
  );
};

export default Tools;
