'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useHabitStore } from '@/lib/store';

const EMOJIS = ['💪', '📚', '🏃', '🧘', '💧', '🥗', '😴', '🎯', '✍️', '🎨', '🧠', '🎵', '🌱', '☕', '🚴', '🏋️', '📝', '🌟', '⚡', '🔥'];
const COLORS = ['#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#ef4444', '#14b8a6', '#a855f7'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function EditHabitPage() {
  const router = useRouter();
  const params = useParams();
  const habitId = params.id as string;

  const {
    habits,
    updateHabit,
    deleteHabit,
    archiveHabit,
    toggleCompletion,
    getStreak,
    getLongestStreak,
    getCompletionsForHabit,
  } = useHabitStore();

  const habit = habits.find((h) => h.id === habitId);

  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('💪');
  const [color, setColor] = useState('#22c55e');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'custom'>('daily');
  const [targetDays, setTargetDays] = useState<number[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (habit) {
      setName(habit.name);
      setEmoji(habit.emoji);
      setColor(habit.color);
      setFrequency(habit.frequency);
      setTargetDays(habit.targetDays || []);
    }
  }, [habit]);

  if (!habit) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="neo-card p-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Habit not found</h2>
          <Link href="/habits" className="neo-btn-primary inline-block">
            Back to Habits
          </Link>
        </div>
      </div>
    );
  }

  const currentStreak = getStreak(habitId);
  const longestStreak = getLongestStreak(habitId);
  const completions = getCompletionsForHabit(habitId);
  const totalCompletions = completions.filter((c) => c.completed).length;

  // Calculate this week's completions
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const thisWeekCompletions = completions.filter((c) => {
    const compDate = new Date(c.date);
    return c.completed && compDate >= startOfWeek;
  }).length;

  // Generate last 30 days for heatmap
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const dateStr = date.toISOString().split('T')[0];
    const completion = completions.find((c) => c.date === dateStr);
    return {
      date: dateStr,
      day: date.getDate(),
      completed: completion?.completed || false,
    };
  });

  // Check if today is completed
  const todayStr = new Date().toISOString().split('T')[0];
  const todayCompletion = completions.find((c) => c.date === todayStr);
  const isTodayCompleted = todayCompletion?.completed || false;

  const handleCheckIn = () => {
    toggleCompletion(habitId, todayStr);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter a habit name');
      return;
    }

    updateHabit(habitId, {
      name: name.trim(),
      emoji,
      color,
      frequency,
      targetDays: frequency === 'custom' ? targetDays : undefined,
    });

    router.push('/habits');
  };

  const toggleDay = (day: number) => {
    setTargetDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort()
    );
  };

  const handleDelete = () => {
    if (showDeleteConfirm) {
      deleteHabit(habitId);
      router.push('/habits');
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  const handleArchive = () => {
    archiveHabit(habitId);
    router.push('/habits');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header with Habit Info */}
      <div className="neo-card p-6 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl border-2"
            style={{
              backgroundColor: color + '20',
              borderColor: color,
            }}
          >
            {emoji}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-1">{name}</h1>
            <div className="flex items-center gap-2">
              <span className="habit-chip">
                {frequency === 'daily' ? 'Daily' : frequency === 'weekly' ? 'Weekly' : 'Custom'}
              </span>
              <span className="text-2xl font-bold text-green-400">
                {currentStreak > 0 && '🔥'} {currentStreak} day streak
              </span>
            </div>
          </div>
        </div>

        {/* Check In Button */}
        <button
          onClick={handleCheckIn}
          className={`w-full py-4 rounded-xl border-2 font-bold text-lg transition-all ${
            isTodayCompleted
              ? 'bg-green-500/20 border-green-400 text-green-400'
              : 'neo-btn-primary'
          }`}
        >
          {isTodayCompleted ? '✅ Completed Today!' : '✓ Check In Today'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Stats */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Stats</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="stat-card">
              <div className="text-neutral-400 text-sm mb-1">Total</div>
              <div className="text-3xl font-bold">{totalCompletions}</div>
              <div className="text-neutral-500 text-sm">completions</div>
            </div>
            <div className="stat-card">
              <div className="text-neutral-400 text-sm mb-1">Best Streak</div>
              <div className="text-3xl font-bold">🔥 {longestStreak}</div>
              <div className="text-neutral-500 text-sm">days</div>
            </div>
            <div className="stat-card col-span-2">
              <div className="text-neutral-400 text-sm mb-1">This Week</div>
              <div className="text-3xl font-bold">{thisWeekCompletions}</div>
              <div className="text-neutral-500 text-sm">check-ins</div>
            </div>
          </div>

          {/* Recent Check-ins */}
          <h3 className="text-lg font-bold mb-3">Recent Check-ins</h3>
          <div className="neo-card p-4 space-y-2">
            {completions
              .filter((c) => c.completed)
              .slice(-5)
              .reverse()
              .map((completion) => (
                <div
                  key={completion.date}
                  className="flex items-center justify-between py-2 border-b border-neutral-800 last:border-0"
                >
                  <span className="text-neutral-300">
                    {new Date(completion.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="text-green-400">✓</span>
                </div>
              ))}
            {completions.filter((c) => c.completed).length === 0 && (
              <div className="text-center text-neutral-500 py-4">No check-ins yet</div>
            )}
          </div>
        </div>

        {/* Calendar Heatmap */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Last 30 Days</h2>
          <div className="neo-card p-4">
            <div className="grid grid-cols-7 gap-2">
              {last30Days.map((day) => (
                <div
                  key={day.date}
                  className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                    day.completed
                      ? 'bg-green-500 text-neutral-900'
                      : 'bg-neutral-800 text-neutral-600'
                  }`}
                  title={day.date}
                >
                  {day.day}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Edit Habit</h2>
        <form onSubmit={handleSubmit} className="neo-card p-6 space-y-6">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-neutral-300">
              Habit Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Morning workout"
              className="neo-input"
              required
            />
          </div>

          {/* Emoji Picker */}
          <div>
            <label className="block text-sm font-semibold mb-3 text-neutral-300">
              Choose an Emoji
            </label>
            <div className="grid grid-cols-10 gap-2">
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={`w-12 h-12 text-2xl rounded-xl border-2 transition-all ${
                    emoji === e
                      ? 'border-green-500 bg-green-500/20 scale-110'
                      : 'border-neutral-700 bg-neutral-800 hover:border-neutral-600'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Color Picker */}
          <div>
            <label className="block text-sm font-semibold mb-3 text-neutral-300">
              Choose a Color
            </label>
            <div className="flex gap-3">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-12 h-12 rounded-xl border-2 transition-all ${
                    color === c ? 'border-white scale-110' : 'border-neutral-700 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Schedule Frequency */}
          <div>
            <label className="block text-sm font-semibold mb-3 text-neutral-300">
              Schedule
            </label>
            <div className="flex gap-3 mb-4">
              {(['daily', 'weekly', 'custom'] as const).map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequency(freq)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium capitalize transition-all ${
                    frequency === freq
                      ? 'bg-green-500 border-green-400 text-neutral-900'
                      : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-neutral-600'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>

            {/* Custom Days Selector */}
            {frequency === 'custom' && (
              <div className="mt-4">
                <label className="block text-sm font-medium mb-2 text-neutral-400">
                  Select Days
                </label>
                <div className="flex gap-2">
                  {DAYS.map((day, index) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(index)}
                      className={`flex-1 py-3 rounded-lg border-2 font-medium transition-all ${
                        targetDays.includes(index)
                          ? 'bg-green-500 border-green-400 text-neutral-900'
                          : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-neutral-600'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button type="submit" className="neo-btn-primary flex-1">
              Save Changes
            </button>
            <Link href="/habits" className="neo-btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="neo-card p-6 border-red-500/30">
        <h3 className="text-xl font-bold mb-4 text-red-400">Danger Zone</h3>
        <div className="space-y-3">
          {!habit.archived && (
            <button
              onClick={handleArchive}
              className="w-full px-6 py-3 bg-yellow-600 hover:bg-yellow-500 border-2 border-yellow-500 text-neutral-900 font-semibold rounded-xl transition-all"
            >
              📦 Archive Habit
            </button>
          )}
          <button
            onClick={handleDelete}
            className="w-full px-6 py-3 bg-red-600 hover:bg-red-500 border-2 border-red-500 text-white font-semibold rounded-xl transition-all"
          >
            {showDeleteConfirm ? '⚠️ Click again to confirm deletion' : '🗑️ Delete Habit'}
          </button>
        </div>
      </div>
    </div>
  );
}
