/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GeneratorResult {
  id: string;
  type: 'title' | 'thumbnail' | 'hashtag' | 'script' | 'caption' | 'idea';
  content: string;
  language: 'hi' | 'en';
  timestamp: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  timestamp: number;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface AppState {
  favorites: GeneratorResult[];
  notes: Note[];
  language: 'hi' | 'en';
  checklist: ChecklistItem[];
}

export type Niche = 'gaming' | 'motivation' | 'tech' | 'facts' | 'vlogs' | 'education' | 'finance' | 'entertainment';
