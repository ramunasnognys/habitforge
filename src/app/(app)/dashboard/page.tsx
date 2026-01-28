'use client';

import { useHabitStore } from '@/lib/store';
import { useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Flame, 
  TrendingUp, 
  Target,
  Plus
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export default function DashboardPage() {
  const { habits, completions, toggleCompletion, getStreak } = useHabitStore();

  // Get today's date info
  const today = useMemo(() => {
    const now = new Date();
    return {
      dateStr: now.toISOString().split('T')[0],
      dayName: now.toLocaleDateString('en-US', { weekday: 'long' }),
      monthDay: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
      year: now.getFullYear(),
      hour: now.getHours()
    };
  }, []);

  // Greeting based on time of day
  const greeting = useMemo(() => {
    if (today.hour < 12) return 'Good morning';
    if (today.hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, [today.hour]);

  // Active (non-archived) habits
  const activeHabits = useMemo(() => 
    habits.filter(h => !h.archived), 
    [habits]
  );

  // Today's completions
  const todayCompletions = useMemo(() => 
    completions.filter(c => c.date === today.dateStr && c.completed),
    [completions, today.dateStr]
  );

  // Stats calculations
  const stats = useMemo(() => {
    const todayTotal = activeHabits.length;
    const todayCompleted = todayCompletions.length;
    const todayProgress = todayTotal > 0 ? (todayCompleted / todayTotal) * 100 : 0;

    // Calculate current streak (max across all habits)
    const currentStreak = activeHabits.reduce((max, habit) => {
      const streak = getStreak(habit.id);
      return Math.max(max, streak);
    }, 0);

    // Calculate weekly completion rate
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    });

    let weeklyTotal = 0;
    let weeklyCompleted = 0;

    last7Days.forEach(date => {
      const dayHabits = activeHabits.length;
      const dayCompletions = completions.filter(
        c => c.date === date && c.completed
      ).length;
      weeklyTotal += dayHabits;
      weeklyCompleted += dayCompletions;
    });

    const weeklyRate = weeklyTotal > 0 ? (weeklyCompleted / weeklyTotal) * 100 : 0;

    return {
      todayTotal,
      todayCompleted,
      todayProgress,
      currentStreak,
      weeklyRate,
      activeCount: activeHabits.length
    };
  }, [activeHabits, todayCompletions, completions, getStreak]);

  // Weekly activity data for bar chart
  const weeklyData = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      const dateStr = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      const completed = completions.filter(
        c => c.date === dateStr && c.completed
      ).length;
      
      return {
        day: dayName,
        completed,
        total: activeHabits.length
      };
    });
  }, [completions, activeHabits]);

  // Streak trend data for line chart
  const streakData = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      const dateStr = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      // Calculate streak for this day (simplified - counts completions)
      const completedCount = completions.filter(
        c => c.date === dateStr && c.completed
      ).length;
      
      return {
        day: dayName,
        streak: completedCount
      };
    });
  }, [completions]);

  // Today's habits with completion status
  const todayHabits = useMemo(() => {
    return activeHabits.map(habit => {
      const completion = completions.find(
        c => c.habitId === habit.id && c.date === today.dateStr
      );
      return {
        ...habit,
        completed: completion?.completed || false
      };
    });
  }, [activeHabits, completions, today.dateStr]);

  const handleToggleHabit = (habitId: string) => {
    toggleCompletion(habitId, today.dateStr);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-8">
      {/* Greeting Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-neutral-50">
          {greeting}, User 👋
        </h1>
        <p className="text-neutral-400 mt-1">
          {today.dayName}, {today.monthDay} {today.year}
        </p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Progress */}
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-400 text-sm font-medium">Today's Progress</p>
              <p className="text-3xl font-bold mt-2">
                {stats.todayCompleted}/{stats.todayTotal}
              </p>
              <p className="text-neutral-500 text-xs mt-1">
                {Math.round(stats.todayProgress)}% complete
              </p>
            </div>
            <div className="relative w-14 h-14">
              <svg className="w-14 h-14 transform -rotate-90">
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                  className="text-neutral-700"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 24}`}
                  strokeDashoffset={`${2 * Math.PI * 24 * (1 - stats.todayProgress / 100)}`}
                  className="text-green-500 transition-all duration-500"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Target className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Current Streak */}
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-400 text-sm font-medium">Current Streak</p>
              <p className="text-3xl font-bold mt-2">{stats.currentStreak}</p>
              <p className="text-neutral-500 text-xs mt-1">days in a row</p>
            </div>
            <div className="w-14 h-14 flex items-center justify-center bg-orange-500/10 rounded-xl">
              <Flame className="w-8 h-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Weekly Completion */}
        <div className="stat-card">
          <div>
            <p className="text-neutral-400 text-sm font-medium">Weekly Completion</p>
            <p className="text-3xl font-bold mt-2">{Math.round(stats.weeklyRate)}%</p>
            <p className="text-neutral-500 text-xs mt-1">last 7 days</p>
            <div className="mt-3 h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 transition-all duration-500 rounded-full"
                style={{ width: `${stats.weeklyRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Active Habits */}
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-400 text-sm font-medium">Active Habits</p>
              <p className="text-3xl font-bold mt-2">{stats.activeCount}</p>
              <p className="text-neutral-500 text-xs mt-1">tracking now</p>
            </div>
            <div className="w-14 h-14 flex items-center justify-center bg-green-500/10 rounded-xl">
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity Bar Chart */}
        <div className="neo-card p-6">
          <h3 className="text-xl font-bold mb-6">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis 
                dataKey="day" 
                stroke="#a3a3a3"
                tick={{ fill: '#a3a3a3' }}
                fontSize={12}
              />
              <YAxis 
                stroke="#a3a3a3"
                tick={{ fill: '#a3a3a3' }}
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  border: '2px solid #404040',
                  borderRadius: '12px',
                  color: '#fafafa'
                }}
              />
              <Bar 
                dataKey="completed" 
                fill="#22c55e" 
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Streak Trend Line Chart */}
        <div className="neo-card p-6">
          <h3 className="text-xl font-bold mb-6">Streak Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={streakData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis 
                dataKey="day" 
                stroke="#a3a3a3"
                tick={{ fill: '#a3a3a3' }}
                fontSize={12}
              />
              <YAxis 
                stroke="#a3a3a3"
                tick={{ fill: '#a3a3a3' }}
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  border: '2px solid #404040',
                  borderRadius: '12px',
                  color: '#fafafa'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="streak" 
                stroke="#22c55e" 
                strokeWidth={3}
                dot={{ fill: '#22c55e', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Today's Habits Card */}
      <div className="neo-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Today's Habits</h3>
          <button 
            className="neo-btn-primary flex items-center gap-2"
            onClick={() => window.location.href = '/habits/new'}
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Check In</span>
          </button>
        </div>

        {todayHabits.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-neutral-400 mb-4">No habits yet</p>
            <button 
              className="neo-btn-primary"
              onClick={() => window.location.href = '/habits/new'}
            >
              Create Your First Habit
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {todayHabits.map((habit) => (
              <button
                key={habit.id}
                onClick={() => handleToggleHabit(habit.id)}
                className="w-full flex items-center gap-4 p-4 bg-neutral-800 hover:bg-neutral-750 border-2 border-neutral-700 rounded-xl transition-all duration-150 group"
              >
                <div className="flex-shrink-0">
                  {habit.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-neutral-600 group-hover:text-neutral-500" />
                  )}
                </div>
                <div className="flex items-center gap-3 flex-1 text-left">
                  <span className="text-2xl">{habit.emoji}</span>
                  <div>
                    <p className={`font-medium ${habit.completed ? 'text-neutral-400 line-through' : 'text-neutral-100'}`}>
                      {habit.name}
                    </p>
                    {habit.description && (
                      <p className="text-sm text-neutral-500 mt-0.5">
                        {habit.description}
                      </p>
                    )}
                  </div>
                </div>
                {habit.completed && (
                  <div className="flex-shrink-0">
                    <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-lg">
                      <span className="text-sm font-medium text-green-400">✓ Done</span>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
