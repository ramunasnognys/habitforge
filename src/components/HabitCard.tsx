'use client';

import { Habit } from '@/types/habit';
import { Check } from 'lucide-react';

interface HabitCardProps {
  habit: Habit;
  isCompletedToday: boolean;
  onToggle: () => void;
  streak?: number;
}

export default function HabitCard({
  habit,
  isCompletedToday,
  onToggle,
  streak = 0,
}: HabitCardProps) {
  return (
    <div
      className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border-2 transition-all hover:shadow-md"
      style={{
        borderColor: isCompletedToday ? habit.color : 'transparent',
      }}
    >
      {/* Checkbox */}
      <button
        onClick={onToggle}
        className="flex-shrink-0 w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
        style={{
          borderColor: habit.color,
          backgroundColor: isCompletedToday ? habit.color : 'transparent',
        }}
        aria-label={`Toggle ${habit.name}`}
      >
        {isCompletedToday && <Check className="w-7 h-7 text-white" strokeWidth={3} />}
      </button>

      {/* Habit Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{habit.emoji}</span>
          <h3
            className={`text-lg font-semibold ${
              isCompletedToday ? 'line-through text-gray-400' : 'text-gray-800'
            }`}
          >
            {habit.name}
          </h3>
        </div>
        {habit.description && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-1">
            {habit.description}
          </p>
        )}
      </div>

      {/* Streak */}
      {streak > 0 && (
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-orange-50 border border-orange-200">
          <span className="text-lg">🔥</span>
          <span className="text-sm font-bold text-orange-600">{streak}</span>
        </div>
      )}
    </div>
  );
}
