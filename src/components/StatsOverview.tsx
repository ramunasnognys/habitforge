'use client';

import { useHabitStore } from '@/lib/store';
import { Flame, Target, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function StatsOverview() {
  const { habits, completions } = useHabitStore();
  const getStreak = useHabitStore((state) => state.getStreak);
  const [animatedStats, setAnimatedStats] = useState({ count: 0, percentage: 0, streak: 0 });

  // Calculate stats
  const activeHabits = habits.filter(h => !h.archived).length;
  
  const today = new Date().toISOString().split('T')[0];
  const todayCompletions = completions.filter(c => c.date === today && c.completed);
  const completionPercentage = activeHabits > 0 
    ? Math.round((todayCompletions.length / activeHabits) * 100) 
    : 0;

  const bestStreak = habits.reduce((max, habit) => 
    Math.max(max, getStreak(habit.id)), 0
  );

  // Animate numbers on mount
  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAnimatedStats({
        count: Math.round(activeHabits * progress),
        percentage: Math.round(completionPercentage * progress),
        streak: Math.round(bestStreak * progress)
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [activeHabits, completionPercentage, bestStreak]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Active Habits */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Habits</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {animatedStats.count}
            </p>
          </div>
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </div>

      {/* Today's Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Today's Progress</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {animatedStats.percentage}%
            </p>
          </div>
          <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
            <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
        </div>
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${animatedStats.percentage}%` }}
          />
        </div>
      </div>

      {/* Best Streak */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Best Streak</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              {animatedStats.streak}
              <span className="text-2xl">🔥</span>
            </p>
          </div>
          <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
            <Flame className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
