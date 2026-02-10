export enum AppView {
  HOME = 'HOME',
  BREATHE = 'BREATHE',
  REALITY_CHECK = 'REALITY_CHECK',
  UPLIFT = 'UPLIFT',
  JOURNAL = 'JOURNAL',
  ACHIEVEMENTS = 'ACHIEVEMENTS',
  DASHBOARD = 'DASHBOARD',
}

export interface MoodEntry {
  date: string;
  score: number; // 1-10
}

export interface JournalEntry {
  id: string;
  text: string;
  timestamp: number;
}