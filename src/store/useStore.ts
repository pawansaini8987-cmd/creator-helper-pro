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
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      favorites: [],
      notes: [],
      language: 'hi',
      addFavorite: (item) => set((state) => ({ favorites: [item, ...state.favorites] })),
      removeFavorite: (id) => set((state) => ({ favorites: state.favorites.filter((f) => f.id !== id) })),
      addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
      updateNote: (note) => set((state) => ({ notes: state.notes.map((n) => (n.id === note.id ? note : n)) })),
      removeNote: (id) => set((state) => ({ notes: state.notes.filter((n) => n.id !== id) })),
      toggleLanguage: () => set((state) => ({ language: state.language === 'en' ? 'hi' : 'en' })),
    }),
    {
      name: 'creator-helper-storage',
    }
  )
);
