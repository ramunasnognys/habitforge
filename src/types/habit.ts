export interface Habit {
  id: string;
  name: string;
  description?: string;
  emoji: string;
  color: string;
  frequency: 'daily' | 'weekly' | 'custom';
  targetDays?: number[]; // 0-6 for custom (Sunday = 0)
  createdAt: string;
  archived: boolean;
}

export interface HabitCompletion {
  habitId: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
}

export interface HabitStats {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate: number; // 0-100
}

export interface DayData {
  date: string;
  completions: HabitCompletion[];
  totalHabits: number;
  completedHabits: number;
}
