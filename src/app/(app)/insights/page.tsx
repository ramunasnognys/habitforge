'use client';

import { useState, useMemo } from 'react';
import { useHabitStore } from '@/lib/store';
import { subDays, format, startOfDay, eachDayOfInterval, getDay } from 'date-fns';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { TrendingUp, Award, Calendar, Target } from 'lucide-react';

type TimeRange = '7d' | '30d' | '90d';

export default function InsightsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');

  const habits = useHabitStore((state) => state.habits.filter(h => !h.archived));
  const completions = useHabitStore((state) => state.completions);

  // Calculate date range
  const daysCount = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
  const endDate = startOfDay(new Date());
  const startDate = subDays(endDate, daysCount - 1);
  const dateRange = eachDayOfInterval({ start: startDate, end: endDate });

  // 1. Completion Trend Data
  const trendData = useMemo(() => {
    return dateRange.map(date => {
      const dateStr = format(date, 'yyyy-MM-dd');
      const dayCompletions = completions.filter(c => 
        c.date === dateStr && c.completed
      ).length;
      const percentage = habits.length > 0 
        ? Math.round((dayCompletions / habits.length) * 100)
        : 0;

      return {
        date: format(date, 'MMM d'),
        percentage,
      };
    });
  }, [dateRange, completions, habits.length]);

  // 2. Habit Consistency Ranking
  const habitRankings = useMemo(() => {
    return habits.map(habit => {
      const habitCompletions = completions.filter(c =>
        c.habitId === habit.id &&
        c.completed &&
        dateRange.some(d => format(d, 'yyyy-MM-dd') === c.date)
      ).length;

      const rate = Math.round((habitCompletions / daysCount) * 100);

      return {
        ...habit,
        completionRate: rate,
        completions: habitCompletions,
      };
    }).sort((a, b) => b.completionRate - a.completionRate);
  }, [habits, completions, dateRange, daysCount]);

  // 3. Best Day Analysis
  const dayOfWeekData = useMemo(() => {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayCounts: Record<number, { total: number; completed: number }> = {};

    // Initialize
    for (let i = 0; i < 7; i++) {
      dayCounts[i] = { total: 0, completed: 0 };
    }

    // Count completions by day of week
    dateRange.forEach(date => {
      const dayOfWeek = getDay(date);
      const dateStr = format(date, 'yyyy-MM-dd');
      const dayCompletions = completions.filter(c =>
        c.date === dateStr && c.completed
      ).length;

      dayCounts[dayOfWeek].total += habits.length;
      dayCounts[dayOfWeek].completed += dayCompletions;
    });

    // Calculate percentages
    const data = dayNames.map((name, index) => {
      const { total, completed } = dayCounts[index];
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { day: name, percentage };
    });

    return data;
  }, [dateRange, completions, habits.length]);

  const bestDay = useMemo(() => {
    return dayOfWeekData.reduce((best, current) =>
      current.percentage > best.percentage ? current : best
    , dayOfWeekData[0]);
  }, [dayOfWeekData]);

  // 4. Weekly Goals Progress
  const weeklyGoals = useMemo(() => {
    const last7Days = dateRange.slice(-7);
    
    return habits.map(habit => {
      const weekCompletions = completions.filter(c =>
        c.habitId === habit.id &&
        c.completed &&
        last7Days.some(d => format(d, 'yyyy-MM-dd') === c.date)
      ).length;

      const target = 7; // Daily habits should complete 7 times per week
      const progress = Math.round((weekCompletions / target) * 100);

      return {
        ...habit,
        completed: weekCompletions,
        target,
        progress: Math.min(progress, 100),
      };
    });
  }, [habits, completions, dateRange]);

  // Calculate overall stats
  const totalCompletions = completions.filter(c => 
    c.completed &&
    dateRange.some(d => format(d, 'yyyy-MM-dd') === c.date)
  ).length;

  const avgCompletionRate = useMemo(() => {
    const totalPossible = habits.length * daysCount;
    return totalPossible > 0 ? Math.round((totalCompletions / totalPossible) * 100) : 0;
  }, [totalCompletions, habits.length, daysCount]);

  return (
    <div className="min-h-screen bg-neutral-950 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-50 mb-6">Insights</h1>

          {/* Time Range Selector */}
          <div className="flex gap-2 p-1 bg-neutral-900 rounded-xl border-2 border-neutral-700 inline-flex">
            {(['7d', '30d', '90d'] as TimeRange[]).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`
                  px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-200
                  ${timeRange === range
                    ? 'bg-green-500 text-neutral-900 shadow-[2px_2px_0px_0px_rgba(34,197,94,0.5)]'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
                  }
                `}
              >
                {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1: Completion Trend */}
          <div className="neo-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-50">Completion Trend</h3>
                <p className="text-sm text-neutral-400">Daily completion rate over time</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="text-3xl font-bold text-green-400">{avgCompletionRate}%</div>
              <div className="text-sm text-neutral-400">Average completion rate</div>
            </div>

            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis 
                  dataKey="date" 
                  stroke="#737373"
                  style={{ fontSize: '12px' }}
                  tickMargin={10}
                />
                <YAxis 
                  stroke="#737373"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#171717',
                    border: '2px solid #404040',
                    borderRadius: '8px',
                    color: '#fafafa'
                  }}
                  formatter={(value: number) => [`${value}%`, 'Completion']}
                />
                <Line 
                  type="monotone" 
                  dataKey="percentage" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Card 2: Habit Consistency Ranking */}
          <div className="neo-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Award className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-50">Habit Consistency</h3>
                <p className="text-sm text-neutral-400">Ranked by completion rate</p>
              </div>
            </div>

            <div className="space-y-4 max-h-[280px] overflow-y-auto scrollbar-hide">
              {habitRankings.length > 0 ? (
                habitRankings.map((habit, index) => (
                  <div key={habit.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{habit.emoji}</span>
                        <span className="font-medium text-neutral-200">{habit.name}</span>
                        {index === 0 && habit.completionRate > 0 && (
                          <span className="text-yellow-400">👑</span>
                        )}
                      </div>
                      <span className="text-sm font-semibold text-green-400">
                        {habit.completionRate}%
                      </span>
                    </div>
                    <div className="relative h-2 bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${habit.completionRate}%`,
                          backgroundColor: habit.color,
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-neutral-500">
                  No habits yet. Add some to see insights!
                </div>
              )}
            </div>
          </div>

          {/* Card 3: Best Day Analysis */}
          <div className="neo-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Calendar className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-50">Best Day Analysis</h3>
                <p className="text-sm text-neutral-400">Completion by day of week</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="text-2xl font-bold text-purple-400">{bestDay.day}</div>
              <div className="text-sm text-neutral-400">
                Your most productive day ({bestDay.percentage}% completion)
              </div>
            </div>

            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={dayOfWeekData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis 
                  dataKey="day" 
                  stroke="#737373"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#737373"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#171717',
                    border: '2px solid #404040',
                    borderRadius: '8px',
                    color: '#fafafa'
                  }}
                  formatter={(value: number) => [`${value}%`, 'Completion']}
                />
                <Bar dataKey="percentage" radius={[8, 8, 0, 0]}>
                  {dayOfWeekData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.day === bestDay.day ? '#22c55e' : '#a855f7'}
                      opacity={entry.day === bestDay.day ? 1 : 0.6}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Card 4: Weekly Goals Progress */}
          <div className="neo-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Target className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-50">Weekly Goals</h3>
                <p className="text-sm text-neutral-400">Progress toward weekly targets</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {weeklyGoals.length > 0 ? (
                weeklyGoals.map(goal => (
                  <div key={goal.id} className="flex flex-col items-center p-4 bg-neutral-800/50 rounded-xl">
                    <div className="relative w-20 h-20 mb-3">
                      {/* Background circle */}
                      <svg className="w-20 h-20 transform -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke="#262626"
                          strokeWidth="6"
                          fill="none"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke={goal.color}
                          strokeWidth="6"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 34}`}
                          strokeDashoffset={`${2 * Math.PI * 34 * (1 - goal.progress / 100)}`}
                          strokeLinecap="round"
                          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xl">{goal.emoji}</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-neutral-300 mb-1">
                        {goal.name}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {goal.completed}/{goal.target} days
                      </div>
                      <div className="text-sm font-semibold mt-1" style={{ color: goal.color }}>
                        {goal.progress}%
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-8 text-neutral-500">
                  No habits to track yet
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="neo-card p-4">
            <div className="text-sm text-neutral-400 mb-1">Total Completions</div>
            <div className="text-2xl font-bold text-neutral-50">{totalCompletions}</div>
          </div>
          <div className="neo-card p-4">
            <div className="text-sm text-neutral-400 mb-1">Active Habits</div>
            <div className="text-2xl font-bold text-neutral-50">{habits.length}</div>
          </div>
          <div className="neo-card p-4">
            <div className="text-sm text-neutral-400 mb-1">Time Period</div>
            <div className="text-2xl font-bold text-neutral-50">{daysCount} days</div>
          </div>
        </div>
      </div>
    </div>
  );
}
