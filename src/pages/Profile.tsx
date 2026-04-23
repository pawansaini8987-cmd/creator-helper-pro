import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  StickyNote, 
  Settings, 
  LogOut, 
  Trash2, 
  Copy, 
  Plus, 
  ChevronRight,
  FileText,
  DollarSign
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatDate } from '../lib/utils';
import Markdown from 'react-markdown';

const Profile: React.FC = () => {
  const { language, favorites, removeFavorite, notes, addNote, removeNote } = useStore();
  const [activeTab, setActiveTab] = useState<'favorites' | 'notes' | 'settings'>('favorites');
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '' });

  const handleAddNote = () => {
    if (!newNote.title || !newNote.content) return;
    addNote({
      id: Date.now().toString(),
      title: newNote.title,
      content: newNote.content,
      timestamp: Date.now()
    });
    setNewNote({ title: '', content: '' });
    setShowNoteForm(false);
  };

  return (
    <div className="pb-24 px-4 pt-4">
      {/* Header Profile Section */}
      <div className="flex items-center gap-4 mb-8 p-6 bg-zinc-900 border border-zinc-800 rounded-3xl relative overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-orange-500/20 z-10">
          U
        </div>
        <div className="z-10">
          <h2 className="text-xl font-extrabold text-zinc-100">User Creator</h2>
          <p className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-semibold">
            {language === 'hi' ? 'प्रीमियम मेंबर' : 'Premium Member'}
          </p>
        </div>
        <div className="absolute right-0 top-0 w-32 h-32 bg-orange-500/10 blur-[80px] rounded-full" />
      </div>

      {/* Tabs */}
      <div className="flex bg-zinc-900 p-1 rounded-2xl mb-6">
        <button 
          onClick={() => setActiveTab('favorites')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'favorites' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'text-zinc-500'}`}
        >
          <Heart size={16} />
          {language === 'hi' ? 'पसंद' : 'Favs'}
        </button>
        <button 
          onClick={() => setActiveTab('notes')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'notes' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'text-zinc-500'}`}
        >
          <StickyNote size={16} />
          {language === 'hi' ? 'नोट्स' : 'Notes'}
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'settings' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'text-zinc-500'}`}
        >
          <Settings size={16} />
          {language === 'hi' ? 'सेटिंग' : 'Options'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'favorites' && (
          <motion.div 
            key="favs"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {favorites.length === 0 ? (
              <div className="text-center py-20 text-zinc-600 font-medium">
                {language === 'hi' ? 'कुछ भी सेव नहीं किया गया है।' : 'Nothing saved yet.'}
              </div>
            ) : (
              favorites.map((fav) => (
                <div key={fav.id} className="p-5 bg-zinc-900 border border-zinc-800 rounded-3xl relative">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest px-2 py-1 bg-orange-500/10 rounded-lg border border-orange-500/20">
                      {fav.type}
                    </span>
                    <button 
                      onClick={() => removeFavorite(fav.id)}
                      className="p-1.5 text-zinc-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="text-xs text-zinc-400 line-clamp-3 overflow-y-auto max-h-[100px] bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                    <Markdown>{fav.content}</Markdown>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[10px] text-zinc-600 italic">{formatDate(fav.timestamp)}</span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(fav.content);
                        alert('Copied!');
                      }}
                      className="text-[10px] flex items-center gap-1 font-bold text-zinc-400 hover:text-orange-500 transition-colors"
                    >
                      <Copy size={12} />
                      {language === 'hi' ? 'कॉपी' : 'COPY'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </motion.div>
        )}

        {activeTab === 'notes' && (
          <motion.div 
            key="notes"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <button 
              onClick={() => setShowNoteForm(true)}
              className="w-full p-4 bg-zinc-900 border-2 border-dashed border-zinc-800 rounded-3xl flex items-center justify-center gap-2 text-zinc-500 hover:text-orange-500 hover:border-orange-500/50 transition-all font-bold text-sm"
            >
              <Plus size={20} />
              {language === 'hi' ? 'नया नोट लिखें' : 'Write New Note'}
            </button>

            {showNoteForm && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl space-y-4 shadow-2xl">
                <input 
                  value={newNote.title}
                  onChange={e => setNewNote({ ...newNote, title: e.target.value })}
                  placeholder="Title..." 
                  className="w-full bg-zinc-800 border-none rounded-xl p-3 text-sm text-zinc-100 font-bold focus:ring-1 focus:ring-orange-500"
                />
                <textarea 
                  value={newNote.content}
                  onChange={e => setNewNote({ ...newNote, content: e.target.value })}
                  placeholder="Content..." 
                  className="w-full bg-zinc-800 border-none rounded-xl p-3 text-sm text-zinc-300 min-h-[100px] focus:ring-1 focus:ring-orange-500"
                />
                <div className="flex gap-2">
                  <button onClick={handleAddNote} className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-all active:scale-95">
                    Save
                  </button>
                  <button onClick={() => setShowNoteForm(false)} className="px-6 bg-zinc-800 text-zinc-400 font-bold py-3 rounded-xl hover:bg-zinc-700 transition-all">
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            {notes.map((note) => (
              <div key={note.id} className="p-5 bg-zinc-900 border border-zinc-800 rounded-3xl">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-zinc-100">{note.title}</h4>
                  <button onClick={() => removeNote(note.id)} className="p-1 text-zinc-600 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{note.content}</p>
                <div className="mt-4 pt-4 border-t border-zinc-800 text-[10px] text-zinc-600 italic">
                  {formatDate(note.timestamp)}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div 
            key="settings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {[
              { label: language === 'hi' ? 'सब्सक्रिप्शन' : 'Subscription', icon: DollarSign },
              { label: language === 'hi' ? 'नोटिफिकेशन' : 'Notifications', icon: StickyNote },
              { label: language === 'hi' ? 'मदद और सपोर्ट' : 'Help & Support', icon: MessageSquare },
              { label: language === 'hi' ? 'प्राइवेसी पालिसी' : 'Privacy Policy', icon: FileText },
            ].map((item, i) => (
              <button key={i} className="w-full flex items-center justify-between p-5 bg-zinc-900 border border-zinc-800 rounded-3xl hover:bg-zinc-800 transition-all text-zinc-200">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-zinc-800 rounded-xl text-zinc-400">
                    <item.icon size={20} />
                  </div>
                  <span className="font-bold text-sm tracking-wide">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-zinc-600" />
              </button>
            ))}
            
            <button className="w-full flex items-center justify-center gap-2 p-5 text-red-500 font-bold border border-red-500/20 bg-red-500/5 rounded-3xl mt-8 hover:bg-red-500/10 transition-all">
              <LogOut size={20} />
              {language === 'hi' ? 'लॉगआउट' : 'Logout'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MessageSquare = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);

export default Profile;
