'use client';

import { useHabitStore } from '@/lib/store';
import HabitCard from './HabitCard';

export default function HabitList() {
  const habits = useHabitStore((state) => state.habits);
  const completions = useHabitStore((state) => state.completions);
  const toggleCompletion = useHabitStore((state) => state.toggleCompletion);
  const getStreak = useHabitStore((state) => state.getStreak);

  // Filter out archived habits
  const activeHabits = habits.filter((habit) => !habit.archived);

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Check if a habit is completed today
  const isCompletedToday = (habitId: string) => {
    const completion = completions.find(
      (c) => c.habitId === habitId && c.date === today
    );
    return completion?.completed || false;
  };

  // Handle toggle completion
  const handleToggle = (habitId: string) => {
    toggleCompletion(habitId, today);
  };

  // Empty state
  if (activeHabits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="text-6xl mb-4">🌱</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          No habits yet
        </h3>
        <p className="text-gray-500">
          Add your first habit to start building better routines!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activeHabits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          isCompletedToday={isCompletedToday(habit.id)}
          onToggle={() => handleToggle(habit.id)}
          streak={getStreak(habit.id)}
        />
      ))}
    </div>
  );
}
