import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GeneratorResult, Note, AppState } from '../types';

interface StoreState extends AppState {
  addFavorite: (item: GeneratorResult) => void;
  removeFavorite: (id: string) => void;
  addNote: (note: Note) => void;
  updateNote: (note: Note) => void;
  removeNote: (id: string) => void;
  toggleLanguage: () => void;
  toggleChecklistItem: (id: string) => void;
  resetChecklist: () => void;
}

const INITIAL_CHECKLIST = [
  { id: '1', label: 'Thumbnail ready?', checked: false },
  { id: '2', label: 'Good title?', checked: false },
  { id: '3', label: 'Description added?', checked: false },
  { id: '4', label: 'Tags added?', checked: false },
  { id: '5', label: 'Pinned comment?', checked: false },
  { id: '6', label: 'CTA added?', checked: false },
];

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      favorites: [],
      notes: [],
      language: 'hi',
      checklist: INITIAL_CHECKLIST,
      addFavorite: (item) => set((state) => ({ favorites: [item, ...state.favorites] })),
      removeFavorite: (id) => set((state) => ({ favorites: state.favorites.filter((f) => f.id !== id) })),
      addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
      updateNote: (note) => set((state) => ({ notes: state.notes.map((n) => (n.id === note.id ? note : n)) })),
      removeNote: (id) => set((state) => ({ notes: state.notes.filter((n) => n.id !== id) })),
      toggleLanguage: () => set((state) => ({ language: state.language === 'en' ? 'hi' : 'en' })),
      toggleChecklistItem: (id) => set((state) => ({ 
        checklist: state.checklist.map(item => item.id === id ? { ...item, checked: !item.checked } : item) 
      })),
      resetChecklist: () => set({ checklist: INITIAL_CHECKLIST }),
    }),
    {
      name: 'creator-helper-storage',
    }
  )
);
