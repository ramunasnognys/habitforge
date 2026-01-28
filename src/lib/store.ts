import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Habit, HabitCompletion } from '@/types/habit';

interface HabitStore {
  habits: Habit[];
  completions: HabitCompletion[];
  
  // Habit actions
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'archived'>) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  archiveHabit: (id: string) => void;
  
  // Completion actions
  toggleCompletion: (habitId: string, date: string) => void;
  getCompletionsForDate: (date: string) => HabitCompletion[];
  getCompletionsForHabit: (habitId: string) => HabitCompletion[];
  
  // Stats
  getStreak: (habitId: string) => number;
  getLongestStreak: (habitId: string) => number;
}

export const useHabitStore = create<HabitStore>()(
  persist(
    (set, get) => ({
      habits: [],
      completions: [],

      addHabit: (habitData) => {
        const habit: Habit = {
          ...habitData,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          archived: false,
        };
        set((state) => ({ habits: [...state.habits, habit] }));
      },

      updateHabit: (id, updates) => {
        set((state) => ({
          habits: state.habits.map((h) =>
            h.id === id ? { ...h, ...updates } : h
          ),
        }));
      },

      deleteHabit: (id) => {
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== id),
          completions: state.completions.filter((c) => c.habitId !== id),
        }));
      },

      archiveHabit: (id) => {
        set((state) => ({
          habits: state.habits.map((h) =>
            h.id === id ? { ...h, archived: true } : h
          ),
        }));
      },

      toggleCompletion: (habitId, date) => {
        set((state) => {
          const existing = state.completions.find(
            (c) => c.habitId === habitId && c.date === date
          );
          if (existing) {
            return {
              completions: state.completions.map((c) =>
                c.habitId === habitId && c.date === date
                  ? { ...c, completed: !c.completed }
                  : c
              ),
            };
          }
          return {
            completions: [
              ...state.completions,
              { habitId, date, completed: true },
            ],
          };
        });
      },

      getCompletionsForDate: (date) => {
        return get().completions.filter((c) => c.date === date);
      },

      getCompletionsForHabit: (habitId) => {
        return get().completions.filter((c) => c.habitId === habitId);
      },

      getStreak: (habitId) => {
        const completions = get()
          .completions.filter((c) => c.habitId === habitId && c.completed)
          .map((c) => c.date)
          .sort()
          .reverse();

        if (completions.length === 0) return 0;

        let streak = 0;
        const today = new Date();
        let checkDate = new Date(today);

        // Check if today or yesterday is completed (allow for not yet completing today)
        const todayStr = checkDate.toISOString().split('T')[0];
        const yesterdayStr = new Date(checkDate.setDate(checkDate.getDate() - 1))
          .toISOString()
          .split('T')[0];

        if (!completions.includes(todayStr) && !completions.includes(yesterdayStr)) {
          return 0;
        }

        checkDate = completions.includes(todayStr) ? new Date(today) : new Date(today.setDate(today.getDate() - 1));

        while (true) {
          const dateStr = checkDate.toISOString().split('T')[0];
          if (completions.includes(dateStr)) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }

        return streak;
      },

      getLongestStreak: (habitId) => {
        const completions = get()
          .completions.filter((c) => c.habitId === habitId && c.completed)
          .map((c) => c.date)
          .sort();

        if (completions.length === 0) return 0;

        let longest = 1;
        let current = 1;

        for (let i = 1; i < completions.length; i++) {
          const prev = new Date(completions[i - 1]);
          const curr = new Date(completions[i]);
          const diffDays = Math.floor(
            (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
          );

          if (diffDays === 1) {
            current++;
            longest = Math.max(longest, current);
          } else {
            current = 1;
          }
        }

        return longest;
      },
    }),
    {
      name: 'habitforge-storage',
    }
  )
);
