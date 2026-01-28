'use client';

import { useMemo } from 'react';
import { Flame } from 'lucide-react';
import { isSameDay, startOfDay, subDays } from 'date-fns';
import { useHabitStore } from '@/lib/store';

interface StreakDisplayProps {
  habitId: string;
}

export function StreakDisplay({ habitId }: StreakDisplayProps) {
  const { habits } = useHabitStore();
  
  const habit = habits.find((h) => h.id === habitId);

  const streak = useMemo(() => {
    if (!habit) return 0;

    const completionDates = habit.completions.map((c) => startOfDay(new Date(c)));
    const today = startOfDay(new Date());
    let currentStreak = 0;

    // Check if today is completed
    const completedToday = completionDates.some((date) => isSameDay(date, today));
    
    // Start from today if completed, otherwise from yesterday
    let checkDate = completedToday ? today : startOfDay(subDays(today, 1));

    // Count consecutive days backwards
    while (completionDates.some((date) => isSameDay(date, checkDate))) {
      currentStreak++;
      checkDate = startOfDay(subDays(checkDate, 1));
    }

    return currentStreak;
  }, [habit]);

  const last7Days = useMemo(() => {
    if (!habit) return [];

    const days = [];
    const today = startOfDay(new Date());
    const completionDates = habit.completions.map((c) => startOfDay(new Date(c)));

    for (let i = 6; i >= 0; i--) {
      const date = startOfDay(subDays(today, i));
      const isCompleted = completionDates.some((d) => isSameDay(d, date));
      days.push({ date, isCompleted, isToday: i === 0 });
    }

    return days;
  }, [habit]);

  if (!habit) {
    return null;
  }

  return (
    <div className="flex items-center gap-4">
      {/* Streak with fire icon */}
      <div className="flex items-center gap-2">
        {streak > 0 ? (
          <Flame
            className="w-6 h-6 text-orange-500 animate-pulse"
            fill="currentColor"
          />
        ) : (
          <Flame className="w-6 h-6 text-gray-300 dark:text-gray-600" />
        )}
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {streak}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {streak === 1 ? 'day' : 'days'}
          </span>
        </div>
      </div>

      {/* Mini heatmap of last 7 days */}
      <div className="flex gap-1">
        {last7Days.map((day, index) => (
          <div
            key={index}
            className={`
              w-6 h-6 rounded transition-all
              ${day.isCompleted 
                ? 'bg-green-500' 
                : 'bg-gray-200 dark:bg-gray-700'
              }
              ${day.isToday && 'ring-2 ring-blue-500 ring-offset-1'}
            `}
            title={day.date.toLocaleDateString()}
          />
        ))}
      </div>
    </div>
  );
}
