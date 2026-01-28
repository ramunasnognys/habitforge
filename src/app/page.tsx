'use client';

import { useHabitStore } from '@/lib/store';
import Header from '@/components/Header';
import HabitList from '@/components/HabitList';
import StatsOverview from '@/components/StatsOverview';
import AddHabitButton from '@/components/AddHabitButton';
import { Calendar } from 'lucide-react';

export default function Home() {
  const habits = useHabitStore((state) => state.habits);

  // Get today's date
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Calculate stats
  const totalHabits = habits.length;
  
  const todayString = today.toISOString().split('T')[0];
  const completedToday = habits.filter(
    (habit) => habit.completedDates?.includes(todayString)
  ).length;
  const todayProgress = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  // Calculate best current streak
  const bestStreak = habits.reduce((max, habit) => {
    const streak = habit.currentStreak || 0;
    return streak > max ? streak : max;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Today's Date */}
        <div className="mb-8">
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <Calendar className="w-5 h-5" />
            <h2 className="text-2xl font-semibold">{formattedDate}</h2>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <StatsOverview
            totalHabits={totalHabits}
            todayProgress={todayProgress}
            bestStreak={bestStreak}
          />
        </div>

        {/* Today's Habits */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Today's Habits
          </h3>
          <HabitList />
        </div>

        {/* Empty State */}
        {totalHabits === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              No habits yet. Start building better habits today!
            </p>
          </div>
        )}
      </main>

      {/* Floating Add Habit Button */}
      <AddHabitButton />
    </div>
  );
}
