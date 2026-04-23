import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Flame, Calendar, RefreshCw } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { useStore } from '../store/useStore';
import Markdown from 'react-markdown';

const Trends: React.FC = () => {
  const { language } = useStore();
  const [trends, setTrends] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchTrends = async () => {
    setLoading(true);
    try {
      const data = await geminiService.getTrendingTopics();
      setTrends(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrends();
  }, []);

  return (
    <div className="pb-24 px-4 pt-4">
      <div className="flex justify-between items-center mb-6 px-2">
        <h2 className="text-2xl font-bold text-zinc-100 flex items-center gap-2">
          <Flame className="text-orange-500 fill-orange-500" />
          {language === 'hi' ? 'ट्रेंडिंग टॉपिक्स' : 'Trending Now'}
        </h2>
        <button 
          onClick={fetchTrends} 
          disabled={loading}
          className="p-2 text-zinc-500 hover:text-orange-500 transition-colors"
        >
          <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="bg-zinc-900 h-40 rounded-3xl animate-pulse border border-zinc-800" />
            ))}
          </div>
        ) : trends ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="prose prose-invert max-w-none space-y-4"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 text-zinc-300 text-sm">
                <Markdown>{trends}</Markdown>
            </div>
            
            <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center gap-4">
                <div className="p-2 bg-orange-500 rounded-full text-white">
                    <TrendingUp size={20} />
                </div>
                <div>
                   <h4 className="font-bold text-white text-sm">{language === 'hi' ? 'ट्रेंड का फायदा उठाएं!' : 'Ride the trend!'}</h4>
                   <p className="text-[11px] text-zinc-400 mt-0.5">
                     {language === 'hi' ? 'जल्दी वीडियो बनाएं ताकि सर्च में ऊपर आए।' : 'Make videos early to rank higher in search results.'}
                   </p>
                </div>
            </div>
          </motion.div>
        ) : (
          <div className="text-center py-20 text-zinc-500">
            {language === 'hi' ? 'ट्रेंड्स लोड नहीं हो पाए' : 'Failed to load trends'}
          </div>
        )}

        <div className="mt-8">
            <h3 className="text-sm font-bold text-zinc-500 uppercase mb-4 px-2 tracking-widest flex items-center gap-2">
                <Calendar size={16} />
                {language === 'hi' ? 'पुराने रिकॉर्ड्स' : 'Historical Data'}
            </h3>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl text-zinc-400 text-xs italic text-center">
                {language === 'hi' ? 'पुराने ट्रेंड्स जल्द ही यहाँ दिखेंगे।' : 'Past trends will appear here soon.'}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Trends;
